// Estado do app e regras puras (sem React, sem armazenamento), para testar.
import {
  CHECKLIST_M0,
  FINAL,
  FISICA_GERAL,
  modulo,
  MODULOS,
  PREPARATORIA,
  PROPORCOES_RUS,
  proximoModulo,
} from '@/content/curriculo';
import type { AulaModelo, Bloco, ModuloId } from '@/content/types';

export type Avaliacao = 'ok' | 'parcial' | 'nao';

export type AulaRegistrada = {
  id: string;
  /** data e hora do fim da aula (ISO) */
  data: string;
  modulo: ModuloId;
  modeloId: string;
  /** como a turma está em cada critério do módulo; critério sem marca fica fora */
  criterios: Record<string, Avaliacao>;
  erros: string[];
  nota: string;
};

export type Estado = {
  versao: 1;
  moduloAtual: ModuloId;
  checklistM0: Record<string, boolean>;
  aulas: AulaRegistrada[];
  /** quando cada módulo foi dado como concluído */
  concluidos: Partial<Record<ModuloId, string>>;
};

export const ESTADO_INICIAL: Estado = {
  versao: 1,
  moduloAtual: 'm0',
  checklistM0: {},
  aulas: [],
  concluidos: {},
};

// ---------- Aula ----------

export function segundosDoBloco(b: Bloco): number {
  if (b.rounds) return b.rounds.n * b.rounds.trabalho + (b.rounds.n - 1) * b.rounds.descanso;
  return (b.min ?? 0) * 60;
}

export function montarAula(modelo: AulaModelo): Bloco[] {
  return [...PREPARATORIA, ...modelo.principal, FISICA_GERAL, ...FINAL];
}

export function minutosDaAula(blocos: Bloco[]): number {
  return Math.round(blocos.reduce((s, b) => s + segundosDoBloco(b), 0) / 60);
}

// Quanto da aula vai para cada tipo de preparação, comparado ao alvo russo.
export function proporcoes(blocos: Bloco[]) {
  const total = blocos.reduce((s, b) => s + segundosDoBloco(b), 0);
  return PROPORCOES_RUS.map((p) => {
    const seg = blocos.filter((b) => p.tipos.includes(b.tipo)).reduce((s, b) => s + segundosDoBloco(b), 0);
    const pct = total ? (seg / total) * 100 : 0;
    return { ...p, minutos: seg / 60, pct, dentro: Math.round(pct) >= p.min && Math.round(pct) <= p.max };
  });
}

const doModulo = (estado: Estado, id: ModuloId) => estado.aulas.filter((a) => a.modulo === id);

// Próxima aula: a primeira do módulo que ainda não foi dada; com todas dadas,
// a que foi dada há mais tempo (a revisão empata com as outras).
export function sugerirProxima(estado: Estado): AulaModelo | null {
  const aulas = modulo(estado.moduloAtual).aulas;
  if (aulas.length === 0) return null;
  const ultimaVez = new Map<string, string>();
  for (const a of doModulo(estado, estado.moduloAtual)) {
    const prev = ultimaVez.get(a.modeloId);
    if (!prev || a.data > prev) ultimaVez.set(a.modeloId, a.data);
  }
  const nunca = aulas.find((a) => !ultimaVez.has(a.id));
  if (nunca) return nunca;
  return [...aulas].sort((x, y) => ultimaVez.get(x.id)!.localeCompare(ultimaVez.get(y.id)!))[0]!;
}

// ---------- Critérios e avanço ----------

// A marca mais recente de cada critério, nas aulas do módulo.
export function situacaoCriterios(estado: Estado, id: ModuloId): Record<string, Avaliacao | undefined> {
  const aulas = [...doModulo(estado, id)].sort((x, y) => x.data.localeCompare(y.data));
  const out: Record<string, Avaliacao | undefined> = {};
  for (const c of modulo(id).criterios) out[c.id] = undefined;
  for (const a of aulas) for (const [c, v] of Object.entries(a.criterios)) if (c in out) out[c] = v;
  return out;
}

export function moduloPronto(estado: Estado, id: ModuloId): boolean {
  if (id === 'm0') return CHECKLIST_M0.every((i) => estado.checklistM0[i.id]);
  const s = situacaoCriterios(estado, id);
  return Object.values(s).every((v) => v === 'ok');
}

export function errosFrequentes(estado: Estado, id: ModuloId, ultimas = 5): { erro: string; vezes: number }[] {
  const aulas = [...doModulo(estado, id)].sort((x, y) => y.data.localeCompare(x.data)).slice(0, ultimas);
  const cont = new Map<string, number>();
  for (const a of aulas) for (const e of a.erros) cont.set(e, (cont.get(e) ?? 0) + 1);
  return [...cont.entries()].map(([erro, vezes]) => ({ erro, vezes })).sort((a, b) => b.vezes - a.vezes);
}

// ---------- Mudanças ----------

export function registrarAula(estado: Estado, aula: AulaRegistrada): Estado {
  return { ...estado, aulas: [...estado.aulas.filter((a) => a.id !== aula.id), aula] };
}

export function apagarAula(estado: Estado, id: string): Estado {
  return { ...estado, aulas: estado.aulas.filter((a) => a.id !== id) };
}

export function marcarChecklist(estado: Estado, item: string, valor: boolean): Estado {
  return { ...estado, checklistM0: { ...estado.checklistM0, [item]: valor } };
}

export function avancarModulo(estado: Estado, agora = new Date()): Estado {
  const prox = proximoModulo(estado.moduloAtual);
  if (!prox) return estado;
  return {
    ...estado,
    moduloAtual: prox,
    concluidos: { ...estado.concluidos, [estado.moduloAtual]: agora.toISOString() },
  };
}

// O professor pode voltar ou pular de módulo à mão.
export function escolherModulo(estado: Estado, id: ModuloId): Estado {
  return { ...estado, moduloAtual: id };
}

// ---------- Backup ----------

const IDS = new Set(MODULOS.map((m) => m.id));
const AVALIACOES = new Set(['ok', 'parcial', 'nao']);

export function lerBackup(texto: string): Estado | null {
  let d: unknown;
  try {
    d = JSON.parse(texto);
  } catch {
    return null;
  }
  if (!d || typeof d !== 'object') return null;
  const e = d as Record<string, unknown>;
  if (e.versao !== 1 || typeof e.moduloAtual !== 'string' || !IDS.has(e.moduloAtual as ModuloId)) return null;
  if (!Array.isArray(e.aulas) || !e.checklistM0 || typeof e.checklistM0 !== 'object') return null;
  const aulas: AulaRegistrada[] = [];
  for (const a of e.aulas as Record<string, unknown>[]) {
    if (!a || typeof a.id !== 'string' || typeof a.data !== 'string' || typeof a.modeloId !== 'string') return null;
    if (!IDS.has(a.modulo as ModuloId) || !a.criterios || typeof a.criterios !== 'object') return null;
    const criterios: Record<string, Avaliacao> = {};
    for (const [k, v] of Object.entries(a.criterios as Record<string, unknown>)) {
      if (!AVALIACOES.has(v as string)) return null;
      criterios[k] = v as Avaliacao;
    }
    aulas.push({
      id: a.id,
      data: a.data,
      modulo: a.modulo as ModuloId,
      modeloId: a.modeloId,
      criterios,
      erros: Array.isArray(a.erros) ? a.erros.filter((x): x is string => typeof x === 'string') : [],
      nota: typeof a.nota === 'string' ? a.nota : '',
    });
  }
  const checklistM0: Record<string, boolean> = {};
  for (const [k, v] of Object.entries(e.checklistM0 as Record<string, unknown>)) checklistM0[k] = v === true;
  const concluidos: Partial<Record<ModuloId, string>> = {};
  if (e.concluidos && typeof e.concluidos === 'object') {
    for (const [k, v] of Object.entries(e.concluidos as Record<string, unknown>)) {
      if (IDS.has(k as ModuloId) && typeof v === 'string') concluidos[k as ModuloId] = v;
    }
  }
  return { versao: 1, moduloAtual: e.moduloAtual as ModuloId, checklistM0, aulas, concluidos };
}
