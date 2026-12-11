import { hashDe, lerHash } from '../router';

describe('rotas', () => {
  it('lê nome e parâmetro', () => {
    expect(lerHash('')).toEqual({ nome: 'inicio' });
    expect(lerHash('#/diario')).toEqual({ nome: 'diario' });
    expect(lerHash('#/treino/7')).toEqual({ nome: 'treino', param: '7' });
  });

  it('rota desconhecida vai para o início', () => {
    expect(lerHash('#/xyz/1')).toEqual({ nome: 'inicio' });
  });

  it('ida e volta', () => {
    for (const r of [{ nome: 'semana', param: '12' }, { nome: 'ajustes' }] as const) expect(lerHash(hashDe(r))).toEqual(r);
    expect(hashDe({ nome: 'inicio' })).toBe('');
  });
});
