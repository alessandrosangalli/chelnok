// Estado do app e regras puras (sem React, sem armazenamento), para testar.
import { SEMANAS, ULTIMA_SEMANA_NO_APP } from '@/programa/semanas';
import {
  CRITERIOS_TECNICA,
  REGRAS_SEGURANCA,
  TABELA_12,
  TIMER_PADRAO,
  TREINOS_POR_SEMANA,
  type AjusteTimer,
  type CriterioId,
} from '@/programa/treino';
import type { Bloco } from '@/programa/types';

export type Avaliacao = 'ok' | 'parcial' | 'nao';

export type TreinoRegistrado = {
  id: string;
  /** data e hora do fim do treino (ISO) */
  data: string;
  semana: number;
  /** avaliação técnica da turma pelo treinador [RUS 125]; sem marca fica fora */
  tecnica: Partial<Record<CriterioId, Avaliacao>>;
  nota: string;
};

export type Estado = {
  versao: 2;
  semanaAtual: number;
  treinos: TreinoRegistrado[];
  seguranca: Record<string, boolean>;
  timer: AjusteTimer;
};

export const ESTADO_INICIAL: Estado = {
  versao: 2,
  semanaAtual: 1,
  treinos: [],
  seguranca: {},
  timer: TIMER_PADRAO,
};

// ---------- Treino ----------

export function segundosDoBloco(b: Bloco): number {
  if (b.rounds) return b.rounds.n * b.rounds.trabalho + (b.rounds.n - 1) * b.rounds.descanso;
  return b.min * 60;
}

export const minutosPlanejados = (blocos: Bloco[]) => blocos.reduce((s, b) => s + b.min, 0);

// Minutos do treino por linha da Tabela 12, comparados com o alvo por treino.
export function distribuicao(blocos: Bloco[]) {
  return TABELA_12.map((l) => {
    const min = blocos.filter((b) => b.categoria === l.categoria).reduce((s, b) => s + b.min, 0);
    return { ...l, min, alvo: l.minSemana / TREINOS_POR_SEMANA };
  });
}

export const treinosDaSemana = (estado: Estado, semana: number) => estado.treinos.filter((t) => t.semana === semana);

export function proximoTreino(estado: Estado): number {
  return Math.min(treinosDaSemana(estado, estado.semanaAtual).length + 1, TREINOS_POR_SEMANA);
}

// Depois de 4 treinos na semana, o app sugere passar para a próxima.
export function semanaCompleta(estado: Estado): boolean {
  return treinosDaSemana(estado, estado.semanaAtual).length >= TREINOS_POR_SEMANA;
}

export const segurancaCompleta = (estado: Estado) =>
  REGRAS_SEGURANCA.filter((r) => !r.complemento).every((r) => estado.seguranca[r.id]);

// ---------- Mudanças ----------

export function registrarTreino(estado: Estado, t: TreinoRegistrado): Estado {
  return { ...estado, treinos: [...estado.treinos.filter((x) => x.id !== t.id), t] };
}

export function apagarTreino(estado: Estado, id: string): Estado {
  return { ...estado, treinos: estado.treinos.filter((t) => t.id !== id) };
}

export function irParaSemana(estado: Estado, n: number): Estado {
  if (!SEMANAS.some((s) => s.numero === n)) return estado;
  return { ...estado, semanaAtual: n };
}

export function avancarSemana(estado: Estado): Estado {
  return estado.semanaAtual >= ULTIMA_SEMANA_NO_APP ? estado : irParaSemana(estado, estado.semanaAtual + 1);
}

export function marcarSeguranca(estado: Estado, id: string, valor: boolean): Estado {
  return { ...estado, seguranca: { ...estado.seguranca, [id]: valor } };
}

export function ajustarTimer(estado: Estado, timer: AjusteTimer): Estado {
  return { ...estado, timer };
}

// ---------- Backup ----------

const AVALIACOES = new Set(['ok', 'parcial', 'nao']);
const CRITERIOS = new Set<string>(CRITERIOS_TECNICA.map((c) => c.id));
const SEMANAS_VALIDAS = new Set(SEMANAS.map((s) => s.numero));
const segundos = (v: unknown) => typeof v === 'number' && Number.isFinite(v) && v >= 10 && v <= 900;

export function lerBackup(texto: string): Estado | null {
  let d: unknown;
  try {
    d = JSON.parse(texto);
  } catch {
    return null;
  }
  if (!d || typeof d !== 'object') return null;
  const e = d as Record<string, unknown>;
  if (e.versao !== 2 || !SEMANAS_VALIDAS.has(e.semanaAtual as number) || !Array.isArray(e.treinos)) return null;
  const treinos: TreinoRegistrado[] = [];
  for (const t of e.treinos as Record<string, unknown>[]) {
    if (!t || typeof t.id !== 'string' || typeof t.data !== 'string' || !SEMANAS_VALIDAS.has(t.semana as number)) return null;
    const tecnica: Partial<Record<CriterioId, Avaliacao>> = {};
    for (const [k, v] of Object.entries((t.tecnica as Record<string, unknown>) ?? {})) {
      if (!CRITERIOS.has(k) || !AVALIACOES.has(v as string)) return null;
      tecnica[k as CriterioId] = v as Avaliacao;
    }
    treinos.push({ id: t.id, data: t.data, semana: t.semana as number, tecnica, nota: typeof t.nota === 'string' ? t.nota : '' });
  }
  const seguranca: Record<string, boolean> = {};
  for (const [k, v] of Object.entries((e.seguranca as Record<string, unknown>) ?? {})) seguranca[k] = v === true;
  const tm = e.timer as Record<string, unknown> | undefined;
  const timer = tm && segundos(tm.trabalho) && segundos(tm.descanso) ? { trabalho: tm.trabalho as number, descanso: tm.descanso as number } : TIMER_PADRAO;
  return { versao: 2, semanaAtual: e.semanaAtual as number, treinos, seguranca, timer };
}
