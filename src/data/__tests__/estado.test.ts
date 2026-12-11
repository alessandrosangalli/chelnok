import { SEMANAS, semana, ULTIMA_SEMANA_NO_APP } from '@/programa/semanas';
import { REGRAS_SEGURANCA, TABELA_12, montarTreino, ehBase } from '@/programa/treino';

import {
  avancarSemana,
  distribuicao,
  ESTADO_INICIAL,
  irParaSemana,
  lerBackup,
  marcarSeguranca,
  minutosPlanejados,
  proximoTreino,
  registrarTreino,
  segurancaCompleta,
  semanaCompleta,
  type Estado,
  type TreinoRegistrado,
} from '../estado';
import { carregar, salvar } from '../store';

const treino = (semana: number, i: number, extra: Partial<TreinoRegistrado> = {}): TreinoRegistrado => ({
  id: `${semana}-${i}`,
  data: `2026-12-${String(i + 1).padStart(2, '0')}T10:00:00Z`,
  semana,
  tecnica: {},
  nota: '',
  ...extra,
});

describe('programa', () => {
  it('Seção I tem as semanas 1 a 18, em ordem', () => {
    expect(SEMANAS.map((s) => s.numero)).toEqual(Array.from({ length: 18 }, (_, i) => i + 1));
    expect(SEMANAS.every((s) => s.secao === 'I')).toBe(true);
  });

  it('semanas "= sem. N" trazem o conteúdo da semana N', () => {
    expect(semana(8).tarefa).toBe(semana(4).tarefa);
    expect(semana(8).repeteDe).toBe(4);
    expect(semana(15).exercicios).toBe(semana(13).exercicios);
    expect(semana(16).tarefa).toBe(semana(7).tarefa);
  });

  it('marcos do programa: defesas na sem. 2, passo saltado na 10, condicionado da 11, testes na 1 e na 17', () => {
    expect(semana(2).tarefa).toMatch(/palma direita e passo atrás/);
    expect(semana(10).exercicios).toMatch(/passo saltado/);
    expect(SEMANAS.filter((s) => s.combateCondicionado).map((s) => s.numero)).toEqual([11, 13, 18]);
    expect(semana(15).combateCondicionado).toBe(true);
    expect(SEMANAS.filter((s) => s.testes).map((s) => s.numero)).toEqual([1, 17]);
  });

  it('toda semana cita o programa russo', () => {
    for (const s of SEMANAS) expect(ehBase(s.fonte)).toBe(true);
  });
});

describe('treino', () => {
  it('cada linha da Tabela 12 recebe os minutos da semana divididos por 4', () => {
    for (const s of SEMANAS)
      for (const l of distribuicao(montarTreino(s.numero))) expect(l.min, `${s.numero} ${l.rotulo}`).toBeCloseTo(l.alvo, 5);
  });

  it('o treino tem cerca de 67 min e não passa de 2 h', () => {
    const total = TABELA_12.reduce((s, l) => s + l.minSemana, 0) / 4;
    const min = minutosPlanejados(montarTreino(1));
    expect(min).toBe(total);
    expect(min).toBeLessThanOrEqual(120);
  });

  it('todo bloco cita o programa russo', () => {
    for (const b of montarTreino(11)) expect(ehBase(b.fonte), b.id).toBe(true);
  });

  it('semana de combate condicionado avisa a regra de segurança', () => {
    expect(montarTreino(11).find((b) => b.id === 'duplas')?.como).toMatch(/capacete/);
    expect(montarTreino(2).find((b) => b.id === 'duplas')?.como).not.toMatch(/capacete/);
  });

  it('rounds cabem no bloco com o ajuste do professor', () => {
    const b = montarTreino(3, { trabalho: 180, descanso: 60 }).find((x) => x.id === 'aparelhos')!;
    expect(b.rounds).toEqual({ n: 3, trabalho: 180, descanso: 60 });
    const c = montarTreino(3, { trabalho: 120, descanso: 30 }).find((x) => x.id === 'aparelhos')!;
    expect(c.rounds?.n).toBe(5);
  });
});

describe('semanas e treinos', () => {
  it('conta o próximo treino da semana e sugere avançar depois de 4', () => {
    let e: Estado = ESTADO_INICIAL;
    expect(proximoTreino(e)).toBe(1);
    for (let i = 0; i < 3; i++) e = registrarTreino(e, treino(1, i));
    expect(proximoTreino(e)).toBe(4);
    expect(semanaCompleta(e)).toBe(false);
    e = registrarTreino(e, treino(1, 3));
    expect(semanaCompleta(e)).toBe(true);
    e = avancarSemana(e);
    expect(e.semanaAtual).toBe(2);
    expect(proximoTreino(e)).toBe(1);
  });

  it('não passa da última semana no app nem vai para semana inexistente', () => {
    const fim = irParaSemana(ESTADO_INICIAL, ULTIMA_SEMANA_NO_APP);
    expect(avancarSemana(fim)).toBe(fim);
    expect(irParaSemana(ESTADO_INICIAL, 30)).toBe(ESTADO_INICIAL);
  });

  it('segurança completa só com todas as regras do programa marcadas', () => {
    let e = ESTADO_INICIAL;
    for (const r of REGRAS_SEGURANCA.filter((x) => !x.complemento)) {
      expect(segurancaCompleta(e)).toBe(false);
      e = marcarSeguranca(e, r.id, true);
    }
    expect(segurancaCompleta(e)).toBe(true);
  });
});

describe('backup e armazenamento', () => {
  const cheio = registrarTreino(
    marcarSeguranca(irParaSemana(ESTADO_INICIAL, 5), 'exame', true),
    treino(5, 0, { tecnica: { clareza: 'ok', tensao: 'parcial' }, nota: 'boa' }),
  );

  it('ida e volta pelo JSON', () => {
    expect(lerBackup(JSON.stringify(cheio))).toEqual(cheio);
  });

  it('recusa arquivos que não são backup desta versão', () => {
    expect(lerBackup('não é json')).toBeNull();
    expect(lerBackup('{}')).toBeNull();
    expect(lerBackup(JSON.stringify({ ...cheio, versao: 1 }))).toBeNull();
    expect(lerBackup(JSON.stringify({ ...cheio, semanaAtual: 40 }))).toBeNull();
    const ruim = { ...cheio, treinos: [{ ...cheio.treinos[0], tecnica: { clareza: 'talvez' } }] };
    expect(lerBackup(JSON.stringify(ruim))).toBeNull();
  });

  it('timer inválido volta ao padrão', () => {
    expect(lerBackup(JSON.stringify({ ...cheio, timer: { trabalho: 0, descanso: 60 } }))?.timer).toEqual(ESTADO_INICIAL.timer);
  });

  it('carregar devolve o estado inicial sem dados, com dados antigos ou corrompidos', () => {
    const mem = new Map<string, string>();
    const kv = { getItem: (k: string) => mem.get(k) ?? null, setItem: (k: string, v: string) => void mem.set(k, v) };
    expect(carregar(kv)).toEqual(ESTADO_INICIAL);
    salvar(cheio, kv);
    expect(carregar(kv)).toEqual(cheio);
    mem.set('chelnok:estado', JSON.stringify({ versao: 1, moduloAtual: 'm1', aulas: [], checklistM0: {} }));
    expect(carregar(kv)).toEqual(ESTADO_INICIAL);
    mem.set('chelnok:estado', '{quebrado');
    expect(carregar(kv)).toEqual(ESTADO_INICIAL);
  });
});
