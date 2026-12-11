import { SEMANAS, semana } from '../semanas';
import { FICHAS, ficha, fichasDaSemana, semanasDaFicha } from '../tecnicas';

describe('fichas técnicas', () => {
  it('toda semana 1–18 tem fichas', () => {
    for (const s of SEMANAS) expect(fichasDaSemana(s.numero).length, `semana ${s.numero}`).toBeGreaterThan(0);
  });

  it('semanas repetidas usam as fichas da semana original', () => {
    for (const s of SEMANAS.filter((x) => x.igualA))
      expect(fichasDaSemana(s.numero).map((f) => f.id)).toEqual(fichasDaSemana(s.igualA!).map((f) => f.id));
  });

  it('toda ficha é usada em alguma semana', () => {
    for (const f of FICHAS) expect(semanasDaFicha(f.id).length, f.id).toBeGreaterThan(0);
  });

  it('todo trecho tem fonte com página', () => {
    const pag = /^(OST|AIBA|RUS) \d/;
    for (const f of FICHAS) {
      for (const e of f.execucao) expect(e.fonte, f.id).toMatch(pag);
      for (const e of [...f.erros, ...f.exercicios]) expect(e.fonte, f.id).toMatch(pag);
      if (f.tarefas) expect(f.tarefas.fonte).toMatch(pag);
      expect(f.execucao.length + (f.semFonte ? 1 : 0), `${f.id} precisa de execução ou de aviso de fonte`).toBeGreaterThan(0);
    }
  });

  it('não liga a semana 1 a golpes', () => {
    expect(fichasDaSemana(1).map((f) => f.id)).toEqual(['guarda', 'passo-normal', 'deslocamentos', 'distancia']);
  });

  it('não mostra técnica antes da semana em que o programa a introduz', () => {
    const primeira = (id: string) => Math.min(...semanasDaFicha(id));
    expect(primeira('reto-esquerda-cabeca')).toBe(2);
    expect(primeira('reto-esquerda-tronco')).toBe(4);
    expect(primeira('passo-saltado')).toBe(10);
    expect(primeira('reto-direita-cabeca')).toBe(10);
    expect(primeira('um-dois')).toBe(11);
    expect(primeira('combate-condicionado')).toBe(11);
    expect(semana(10).itens.tecnica.join(' ')).toMatch(/passo saltado/);
  });

  it('as divergências com o programa russo estão registradas', () => {
    expect(ficha('reto-esquerda-tronco')!.divergencias!.join(' ')).toMatch(/cotovelo DIREITO/);
    expect(ficha('defesa-cotovelo')!.divergencias!.length).toBeGreaterThan(0);
  });
});
