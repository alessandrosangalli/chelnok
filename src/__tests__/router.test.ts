import { hashDe, lerHash } from '../router';

describe('rotas', () => {
  it('lê nome e parâmetro', () => {
    expect(lerHash('')).toEqual({ nome: 'inicio' });
    expect(lerHash('#/diario')).toEqual({ nome: 'diario' });
    expect(lerHash('#/aula/m1-guarda')).toEqual({ nome: 'aula', param: 'm1-guarda' });
  });

  it('rota desconhecida vai para o início', () => {
    expect(lerHash('#/xyz/1')).toEqual({ nome: 'inicio' });
  });

  it('ida e volta', () => {
    for (const r of [{ nome: 'modulo', param: 'm2' }, { nome: 'ajustes' }] as const) expect(lerHash(hashDe(r))).toEqual(r);
    expect(hashDe({ nome: 'inicio' })).toBe('');
  });
});
