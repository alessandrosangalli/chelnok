// Modelo do programa. Fonte principal e única base: o programa-modelo russo da
// etapa de preparação inicial (RUS). AIBA, CUB e OST só complementam, onde o
// programa russo não diz nada, e sempre com o rótulo "Complemento".

export type Secao = 'I' | 'II';

// Uma semana do plano do 1º ano [RUS 73–80].
export type Semana = {
  numero: number;
  secao: Secao;
  /** coluna "exercícios" da semana */
  exercicios: string;
  /** coluna "tarefa" da semana */
  tarefa: string;
  /** o programa manda repetir aquela semana ("= sem. N") */
  igualA?: number;
  testes?: boolean;
  combateCondicionado?: boolean;
  fonte: string;
  /** ids de complementos técnicos que ajudam a executar a semana */
  complementos: string[];
};

// Divisão do volume semanal (Tabela 12, 1º ano) [RUS 60–61].
export type Categoria = 'fg-gerais' | 'fg-atleticos' | 'fe-preparatorios' | 'fe-aparelhos' | 'fe-tecnico-tatico' | 'nao-fisica';

export type Parte = 'preparatoria' | 'principal' | 'final';

export type Bloco = {
  id: string;
  titulo: string;
  parte: Parte;
  categoria: Categoria;
  /** minutos planejados (a partir da Tabela 12) */
  min: number;
  como: string;
  fonte: string;
  /** rounds calculados com o ajuste de timer do professor */
  rounds?: { n: number; trabalho: number; descanso: number };
};

export type Complemento = { id: string; titulo: string; texto: string; fonte: string };

export type Regra = { id: string; texto: string; fonte: string; complemento?: boolean };
