// Modelo do programa. Fonte principal: o programa-modelo russo da etapa de
// preparação inicial (RUS), lido no original (tpsp-box-enp.pdf). AIBA, CUB e
// OST só complementam, onde o programa russo não diz nada, sempre com o rótulo
// "Complemento". O que a fonte não fixa e o app precisou decidir aparece como
// "Decisão do app". Ver CLAUDE.md.

export type Secao = 'I' | 'II';

// Uma semana da Tabela 14 do 1º ano [RUS 73–80], traduzida do original.
export type Semana = {
  numero: number;
  secao: Secao;
  /** coluna "Упражнения" (exercícios), tradução integral */
  exercicios: string;
  /** coluna "Задача" (tarefa), tradução integral */
  tarefa: string;
  /** "То же, что в № N": o programa manda repetir a semana N */
  igualA?: number;
  fonte: string;
  /**
   * Os mesmos exercícios, separados pelo que o texto da semana nomeia.
   * Nada aqui é acrescentado: cada item é um trecho da coluna "exercícios".
   */
  itens: {
    /** ações técnicas e deslocamentos (o programa não diz em qual meio) */
    tecnica: string[];
    /** a semana nomeia "бой с тенью" (sombra) */
    sombra: boolean;
    /** trechos que nomeiam parceiro de luvas */
    dupla: string[];
    /** a semana nomeia "условный бой" (combate condicionado) */
    condicionado?: string;
    /** a semana nomeia exercícios nos aparelhos */
    aparelhos: boolean;
    /** exercícios de física geral nomeados (fora a corda, que tem bloco próprio) */
    fisicaGeral: string[];
    /** a semana nomeia a corda */
    corda: boolean;
    /** treino autógeno (meio psicológico [RUS 105]) */
    psicologica: string[];
    /** a semana tem testes de controle de física geral */
    testes: boolean;
  };
};

// Linhas da Tabela 12 (1º ano) [RUS 60–61].
export type Categoria = 'fg-gerais' | 'fg-atleticos' | 'fe-preparatorios' | 'fe-aparelhos' | 'fe-tecnico-tatico' | 'nao-fisica';

export type Parte = 'preparatoria' | 'principal' | 'final';

export type Bloco = {
  id: string;
  titulo: string;
  parte: Parte;
  categoria: Categoria;
  /** minutos do bloco: decisão do app (a fonte dá só o total semanal da linha) */
  min: number;
  /** o que fazer, só com o que a fonte diz */
  como: string;
  fonte: string;
  /** quando a fonte não diz o conteúdo do bloco nesta semana */
  semConteudo?: boolean;
  /** o que neste bloco é decisão do app, e não da fonte */
  decisao?: string;
  /** rounds calculados com o ajuste de timer do professor */
  rounds?: { n: number; trabalho: number; descanso: number };
};

export type Complemento = { id: string; titulo: string; texto: string; fonte: string };

export type Regra = { id: string; texto: string; fonte: string; complemento?: boolean };
