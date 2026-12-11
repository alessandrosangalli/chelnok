import type { Bloco } from '@/programa/types';

import { segundosDoBloco } from '@/data/estado';

export type Fase = 'trabalho' | 'descanso' | 'fim';

export type Momento = {
  fase: Fase;
  /** round atual, de 1 a n (blocos sem rounds têm 1) */
  round: number;
  total: number;
  /** segundos que faltam na fase atual */
  restante: number;
};

// Onde o bloco está depois de `decorrido` segundos.
export function momento(bloco: Bloco, decorrido: number): Momento {
  const t = Math.max(0, decorrido);
  if (!bloco.rounds) {
    const dur = segundosDoBloco(bloco);
    return t >= dur
      ? { fase: 'fim', round: 1, total: 1, restante: 0 }
      : { fase: 'trabalho', round: 1, total: 1, restante: Math.ceil(dur - t) };
  }
  const { n, trabalho, descanso } = bloco.rounds;
  if (t >= segundosDoBloco(bloco)) return { fase: 'fim', round: n, total: n, restante: 0 };
  const ciclo = trabalho + descanso;
  const i = Math.floor(t / ciclo);
  const dentro = t - i * ciclo;
  if (dentro < trabalho) return { fase: 'trabalho', round: i + 1, total: n, restante: Math.ceil(trabalho - dentro) };
  return { fase: 'descanso', round: i + 1, total: n, restante: Math.ceil(ciclo - dentro) };
}

export function formatar(seg: number): string {
  const s = Math.max(0, Math.ceil(seg));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
