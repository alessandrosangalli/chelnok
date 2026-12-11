import { CHECKLIST_M0, MODULOS, modulo } from '@/content/curriculo';

import {
  avancarModulo,
  ESTADO_INICIAL,
  errosFrequentes,
  lerBackup,
  marcarChecklist,
  minutosDaAula,
  montarAula,
  moduloPronto,
  proporcoes,
  registrarAula,
  segundosDoBloco,
  situacaoCriterios,
  sugerirProxima,
  type AulaRegistrada,
  type Estado,
} from '../estado';
import { carregar, salvar } from '../store';

const m1: Estado = { ...ESTADO_INICIAL, moduloAtual: 'm1' };

function aula(p: Partial<AulaRegistrada> & { modeloId: string; data: string }): AulaRegistrada {
  return { id: p.modeloId + p.data, modulo: 'm1', criterios: {}, erros: [], nota: '', ...p };
}

describe('conteúdo', () => {
  it('ids de aula, bloco e critério são únicos', () => {
    const aulas = MODULOS.flatMap((m) => m.aulas.map((a) => a.id));
    expect(new Set(aulas).size).toBe(aulas.length);
    const crits = MODULOS.flatMap((m) => m.criterios.map((c) => c.id));
    expect(new Set(crits).size).toBe(crits.length);
    for (const m of MODULOS)
      for (const a of m.aulas) {
        const ids = montarAula(a).map((b) => b.id);
        expect(new Set(ids).size).toBe(ids.length);
      }
  });

  it('todo bloco tem fonte e duração', () => {
    for (const m of MODULOS)
      for (const a of m.aulas)
        for (const b of montarAula(a)) {
          expect(b.fonte.length).toBeGreaterThan(0);
          expect(segundosDoBloco(b)).toBeGreaterThan(0);
        }
  });

  it('aulas ficam perto dos ~67 min do 1º ano russo e abaixo do teto de 2 h', () => {
    for (const m of MODULOS)
      for (const a of m.aulas) {
        const min = minutosDaAula(montarAula(a));
        expect(min, a.id).toBeGreaterThanOrEqual(60);
        expect(min, a.id).toBeLessThanOrEqual(75);
      }
  });

  it('toda aula respeita as proporções russas do 1º ano', () => {
    for (const m of MODULOS)
      for (const a of m.aulas)
        for (const p of proporcoes(montarAula(a))) expect(p.dentro, `${a.id}: ${p.rotulo} ${p.pct.toFixed(1)}%`).toBe(true);
  });

  it('toda aula tem a semana russa de referência', () => {
    for (const m of MODULOS) for (const a of m.aulas) expect(a.semanaRus).toMatch(/sem\./);
  });
});

describe('segundosDoBloco', () => {
  it('rounds somam trabalho e intervalos entre eles', () => {
    expect(segundosDoBloco({ id: 'x', titulo: '', parte: 'principal', tipo: 'tecnica', como: '', fonte: 'x', rounds: { n: 3, trabalho: 120, descanso: 60 } })).toBe(480);
  });
});

describe('sugerirProxima', () => {
  it('sem aulas, sugere a primeira do módulo', () => {
    expect(sugerirProxima(m1)?.id).toBe('m1-guarda');
  });

  it('pula as já dadas', () => {
    const e = registrarAula(m1, aula({ modeloId: 'm1-guarda', data: '2026-12-01T10:00:00Z' }));
    expect(sugerirProxima(e)?.id).toBe('m1-passo');
  });

  it('segue a ordem das semanas russas no Módulo 2', () => {
    expect(modulo('m2').aulas.map((a) => a.semanaRus)).toEqual(['sem. 2', 'sem. 3', 'sem. 4', 'sem. 5', 'sem. 10', 'sem. 11', 'até a sem. 11']);
  });

  it('com todas dadas, sugere a dada há mais tempo', () => {
    let e = m1;
    const ids = modulo('m1').aulas.map((a) => a.id);
    ids.forEach((id, i) => (e = registrarAula(e, aula({ modeloId: id, data: `2026-12-0${i + 1}T10:00:00Z` }))));
    e = registrarAula(e, aula({ modeloId: 'm1-guarda', data: '2026-12-09T10:00:00Z' }));
    expect(sugerirProxima(e)?.id).toBe('m1-passo');
  });

  it('Módulo 0 não tem aulas', () => {
    expect(sugerirProxima(ESTADO_INICIAL)).toBeNull();
  });
});

describe('critérios e avanço', () => {
  it('vale a marca mais recente de cada critério', () => {
    let e = registrarAula(m1, aula({ modeloId: 'm1-guarda', data: '2026-12-02T10:00:00Z', criterios: { 'm1-guarda': 'ok' } }));
    e = registrarAula(e, aula({ modeloId: 'm1-passo', data: '2026-12-01T10:00:00Z', criterios: { 'm1-guarda': 'nao' } }));
    expect(situacaoCriterios(e, 'm1')['m1-guarda']).toBe('ok');
    expect(situacaoCriterios(e, 'm1')['m1-pes']).toBeUndefined();
  });

  it('módulo fica pronto quando todos os critérios estão ok', () => {
    const todos = Object.fromEntries(modulo('m1').criterios.map((c) => [c.id, 'ok' as const]));
    const quase = { ...todos, 'm1-ficha': 'parcial' as const };
    expect(moduloPronto(registrarAula(m1, aula({ modeloId: 'm1-guarda', data: '2026-12-01T10:00:00Z', criterios: quase })), 'm1')).toBe(false);
    expect(moduloPronto(registrarAula(m1, aula({ modeloId: 'm1-guarda', data: '2026-12-01T10:00:00Z', criterios: todos })), 'm1')).toBe(true);
  });

  it('Módulo 0 fica pronto com a lista toda marcada', () => {
    let e = ESTADO_INICIAL;
    expect(moduloPronto(e, 'm0')).toBe(false);
    for (const i of CHECKLIST_M0) e = marcarChecklist(e, i.id, true);
    expect(moduloPronto(e, 'm0')).toBe(true);
  });

  it('avançar registra a conclusão e para no último módulo', () => {
    const agora = new Date('2026-12-11T12:00:00Z');
    const e = avancarModulo(ESTADO_INICIAL, agora);
    expect(e.moduloAtual).toBe('m1');
    expect(e.concluidos.m0).toBe(agora.toISOString());
    const fim = { ...ESTADO_INICIAL, moduloAtual: 'm2' as const };
    expect(avancarModulo(fim)).toBe(fim);
  });

  it('conta os erros das últimas aulas', () => {
    let e = registrarAula(m1, aula({ modeloId: 'm1-guarda', data: '2026-12-01T10:00:00Z', erros: ['Queixo alto'] }));
    e = registrarAula(e, aula({ modeloId: 'm1-passo', data: '2026-12-02T10:00:00Z', erros: ['Queixo alto', 'Tronco ereto'] }));
    expect(errosFrequentes(e, 'm1')).toEqual([
      { erro: 'Queixo alto', vezes: 2 },
      { erro: 'Tronco ereto', vezes: 1 },
    ]);
  });
});

describe('backup e armazenamento', () => {
  const cheio = registrarAula(
    marcarChecklist(m1, 'exame', true),
    aula({ modeloId: 'm1-guarda', data: '2026-12-01T10:00:00Z', criterios: { 'm1-guarda': 'parcial' }, erros: ['Queixo alto'], nota: 'ok' }),
  );

  it('ida e volta pelo JSON', () => {
    expect(lerBackup(JSON.stringify(cheio))).toEqual(cheio);
  });

  it('recusa arquivos que não são backup', () => {
    expect(lerBackup('não é json')).toBeNull();
    expect(lerBackup('{}')).toBeNull();
    expect(lerBackup(JSON.stringify({ ...cheio, moduloAtual: 'm9' }))).toBeNull();
    const ruim = { ...cheio, aulas: [{ ...cheio.aulas[0], criterios: { x: 'talvez' } }] };
    expect(lerBackup(JSON.stringify(ruim))).toBeNull();
  });

  it('carregar devolve o estado inicial sem dados ou com dados corrompidos', () => {
    const mem = new Map<string, string>();
    const kv = { getItem: (k: string) => mem.get(k) ?? null, setItem: (k: string, v: string) => void mem.set(k, v) };
    expect(carregar(kv)).toEqual(ESTADO_INICIAL);
    salvar(cheio, kv);
    expect(carregar(kv)).toEqual(cheio);
    mem.set('chelnok:estado', '{quebrado');
    expect(carregar(kv)).toEqual(ESTADO_INICIAL);
  });
});
