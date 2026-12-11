import type { Bloco } from '@/programa/types';

import { formatar, momento } from '../timer';

const rounds: Bloco = {
  id: 'r',
  titulo: '',
  parte: 'principal',
  categoria: 'fe-aparelhos',
  min: 8,
  como: '',
  fonte: 'x',
  rounds: { n: 3, trabalho: 120, descanso: 60 },
};
const fixo: Bloco = { id: 'f', titulo: '', parte: 'principal', categoria: 'fg-gerais', como: '', fonte: 'x', min: 2 };

describe('momento', () => {
  it('bloco com rounds alterna trabalho e intervalo', () => {
    expect(momento(rounds, 0)).toEqual({ fase: 'trabalho', round: 1, total: 3, restante: 120 });
    expect(momento(rounds, 119.5)).toMatchObject({ fase: 'trabalho', round: 1, restante: 1 });
    expect(momento(rounds, 120)).toMatchObject({ fase: 'descanso', round: 1, restante: 60 });
    expect(momento(rounds, 180)).toMatchObject({ fase: 'trabalho', round: 2, restante: 120 });
  });

  it('o último round não tem intervalo depois', () => {
    expect(momento(rounds, 479)).toMatchObject({ fase: 'trabalho', round: 3, restante: 1 });
    expect(momento(rounds, 480)).toMatchObject({ fase: 'fim', round: 3, restante: 0 });
  });

  it('bloco fixo conta até o fim', () => {
    expect(momento(fixo, 30)).toEqual({ fase: 'trabalho', round: 1, total: 1, restante: 90 });
    expect(momento(fixo, 120).fase).toBe('fim');
  });
});

describe('formatar', () => {
  it('mostra m:ss', () => {
    expect(formatar(0)).toBe('0:00');
    expect(formatar(65)).toBe('1:05');
    expect(formatar(59.2)).toBe('1:00');
  });
});
