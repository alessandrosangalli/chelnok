import type { Avaliacao } from '@/data/estado';

const curta = new Intl.DateTimeFormat('pt-BR', { weekday: 'short', day: '2-digit', month: '2-digit' });
const longa = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'full', timeStyle: 'short' });

export const dataCurta = (iso: string) => curta.format(new Date(iso));
export const dataLonga = (iso: string) => longa.format(new Date(iso));

export const ROTULO: Record<Avaliacao, string> = { ok: 'Ok', parcial: 'Parcial', nao: 'Ainda não' };

export function minutos(seg: number): string {
  const m = seg / 60;
  return Number.isInteger(m) ? `${m} min` : `${m.toFixed(1).replace('.', ',')} min`;
}
