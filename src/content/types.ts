// Modelo do currículo. O conteúdo vem do "Currículo de boxe consolidado"
// (Parte A). Cada item traz a fonte entre colchetes, como no documento.
//
// Base pedagógica e técnica: a escola russa.
//   RUS = programa-modelo russo da etapa inicial (ordem, semanas, estrutura e
//         proporções da sessão)
//   OST = Ostyanov (escola russa/soviética; detalhes de guarda, passo e ensino)
// Complemento, só onde a base não detalha:
//   AIBA = manual da AIBA, CUB = PIPD cubano
// "síntese" marca uma decisão de desenho deste app, não de uma fonte.

export type ModuloId = 'm0' | 'm1' | 'm2';

export type Parte = 'preparatoria' | 'principal' | 'final';

// Tipo de preparação, para comparar a aula com as proporções do programa russo.
export type Tipo = 'fisica-geral' | 'fisica-especial' | 'tecnica' | 'tatica' | 'teorica' | 'recuperacao';

export type Rounds = {
  n: number;
  /** segundos de trabalho por round */
  trabalho: number;
  /** segundos de intervalo entre rounds */
  descanso: number;
};

// Um bloco da aula: tem duração fixa (min) ou rounds com timer.
export type Bloco = {
  id: string;
  titulo: string;
  parte: Parte;
  tipo: Tipo;
  min?: number;
  rounds?: Rounds;
  /** como conduzir, em uma ou duas frases */
  como: string;
  /** o que falar ou corrigir durante o bloco (2 ou 3 frases curtas) */
  dicas?: string[];
  fonte: string;
};

// Uma aula-modelo de um módulo, na ordem em que o módulo é ensinado.
export type AulaModelo = {
  id: string;
  modulo: ModuloId;
  titulo: string;
  /** semana do plano do 1º ano russo em que o conteúdo entra */
  semanaRus: string;
  objetivo: string;
  /** blocos da parte principal (a preparatória e a final são comuns) */
  principal: Bloco[];
};

export type Criterio = { id: string; texto: string; fonte: string };

export type ItemChecklist = { id: string; texto: string; fonte: string };

export type Secao = { titulo: string; itens: { texto: string; fonte: string }[] };

export type Modulo = {
  id: ModuloId;
  numero: number;
  titulo: string;
  resumo: string;
  /** janela de referência; não é prazo */
  referencia: string;
  conteudo: Secao[];
  aulas: AulaModelo[];
  criterios: Criterio[];
  /** erros a observar, para marcar no fim da aula */
  erros: string[];
  origem: string;
};
