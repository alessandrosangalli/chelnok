import { semana } from './semanas';
import type { Bloco, Categoria, Complemento, Regra } from './types';

// ---------------------------------------------------------------------------
// Volume semanal do 1º ano (Tabela 12) [RUS 60–61]: 4 treinos por semana.
// Os minutos de cada treino são os da semana divididos por 4.
// ---------------------------------------------------------------------------

export const TREINOS_POR_SEMANA = 4;

export const TABELA_12: { categoria: Categoria; rotulo: string; minSemana: number }[] = [
  { categoria: 'fg-gerais', rotulo: 'Física geral: exercícios gerais', minSemana: 74 },
  { categoria: 'fg-atleticos', rotulo: 'Física geral: exercícios atléticos', minSemana: 20 },
  { categoria: 'fe-preparatorios', rotulo: 'Física especial: sombra, escola de boxe, imitação com carga', minSemana: 46 },
  { categoria: 'fe-aparelhos', rotulo: 'Física especial: aparelhos', minSemana: 50 },
  { categoria: 'fe-tecnico-tatico', rotulo: 'Física especial: duplas e combate', minSemana: 46 },
  { categoria: 'nao-fisica', rotulo: 'Não física: teórica, tática, psicológica', minSemana: 32 },
];

export const CARGA_ANO1 = {
  texto: '4,5 h por semana em 4 treinos; 46 semanas de treino e 6 de plano individual; nenhum treino passa de 2 h',
  fonte: 'RUS 23, 25, 29',
};

// Rounds: o programa não fixa a duração. Ajuste do professor.
export type AjusteTimer = { trabalho: number; descanso: number };
export const TIMER_PADRAO: AjusteTimer = { trabalho: 180, descanso: 60 };

function comRounds(min: number, t: AjusteTimer) {
  const n = Math.max(1, Math.floor((min * 60 + t.descanso) / (t.trabalho + t.descanso)));
  return { n, trabalho: t.trabalho, descanso: t.descanso };
}

// ---------------------------------------------------------------------------
// O treino de uma semana. Partes da sessão [RUS 35–36]; minutos pela Tabela 12
// (por treino: gerais 18,5; atléticos 5; preparatórios 11,5; aparelhos 12,5;
// duplas e combate 11,5; não física 8).
// ---------------------------------------------------------------------------

export function montarTreino(numero: number, timer: AjusteTimer = TIMER_PADRAO): Bloco[] {
  const s = semana(numero);
  const condicionado = s.combateCondicionado
    ? ' Inclui combate condicionado: só para quem conhece as regras e já domina as defesas básicas e a execução correta dos golpes, sempre de capacete [RUS 39].'
    : '';

  return [
    {
      id: 'aquecimento',
      titulo: 'Aquecimento',
      parte: 'preparatoria',
      categoria: 'fg-gerais',
      min: 7,
      como: 'Corrida leve e exercícios para poucos músculos, aumentando: dedos, punhos, cotovelos e ombros; depois tornozelos, joelhos e quadril; depois abdômen e costas; depois exercícios para muitos grupos musculares. Inclua flexibilidade.',
      fonte: 'RUS 35–36, 97',
    },
    {
      id: 'corda',
      titulo: 'Corda',
      parte: 'preparatoria',
      categoria: 'fg-gerais',
      min: 5,
      como: 'De 5 a 15 min em todo treino.',
      fonte: 'RUS 43–44, 54',
    },
    {
      id: 'aquecimento-tarefa',
      titulo: 'Aquecimento para a tarefa do dia',
      parte: 'preparatoria',
      categoria: 'fe-preparatorios',
      min: 3,
      como: `A segunda parte do aquecimento prepara a tarefa do dia: ${s.tarefa}`,
      fonte: 'RUS 35–36',
    },
    {
      id: 'escola',
      titulo: 'Sombra e escola de boxe',
      parte: 'principal',
      categoria: 'fe-preparatorios',
      min: 8.5,
      como: `Exercícios da semana: ${s.exercicios}`,
      fonte: `${s.fonte}; RUS 44–45`,
      rounds: comRounds(8.5, timer),
    },
    {
      id: 'duplas',
      titulo: 'Trabalho em dupla com luvas',
      parte: 'principal',
      categoria: 'fe-tecnico-tatico',
      min: 11.5,
      como: `Tarefa da semana: ${s.tarefa} Só com você presente [RUS 41].${condicionado}`,
      fonte: `${s.fonte}; RUS 44–45`,
      rounds: comRounds(11.5, timer),
    },
    {
      id: 'aparelhos',
      titulo: 'Aparelhos',
      parte: 'principal',
      categoria: 'fe-aparelhos',
      min: 12.5,
      como: 'Almofada de parede para os retos, parado e com passo à frente. No saco: golpes simples, depois duplos em combinações variadas, por fim séries. Manopla não substitui a dupla com luvas.',
      fonte: 'RUS 55–59',
      rounds: comRounds(12.5, timer),
    },
    s.testes
      ? {
          id: 'atleticos',
          titulo: 'Testes de física geral',
          parte: 'principal',
          categoria: 'fg-atleticos',
          min: 5,
          como: 'Semana de testes de física geral. As normas do programa são para meninos; para adultos ele não traz normas. O app não registra resultados.',
          fonte: 'RUS 73–80, 129–130',
        }
      : {
          id: 'atleticos',
          titulo: 'Exercícios atléticos',
          parte: 'principal',
          categoria: 'fg-atleticos',
          min: 5,
          como: 'Peso do corpo, medicine ball ou halteres leves. Exercícios com peso no máximo 1/3 dos sem peso, alternando sem peso → com peso → sem peso.',
          fonte: 'RUS 43–44, 50, 93',
        },
    {
      id: 'jogo',
      titulo: 'Jogo',
      parte: 'principal',
      categoria: 'fg-gerais',
      min: 3.5,
      como: 'Jogo para agilidade: basquete, handebol ou revezamento.',
      fonte: 'RUS 43–44, 97–98',
    },
    {
      id: 'nao-fisica',
      titulo: 'Preparação não física',
      parte: 'principal',
      categoria: 'nao-fisica',
      min: 8,
      como: 'Um tema teórico da lista do programa e a tática da semana. Dê a vez a um aluno de explicar uma ação de ataque ou defesa (prática de instrutor).',
      fonte: 'RUS 89–91, 105',
    },
    {
      id: 'calma',
      titulo: 'Parte final',
      parte: 'final',
      categoria: 'fg-gerais',
      min: 3,
      como: 'Ritmo calmo e uniforme, com relaxamento e alongamento.',
      fonte: 'RUS 36',
    },
  ];
}

// ---------------------------------------------------------------------------
// Regras de segurança [RUS 7, 31, 39–41] e complementos de equipamento.
// ---------------------------------------------------------------------------

export const REGRAS_SEGURANCA: Regra[] = [
  { id: 'exame', texto: 'Cada aluno passou pelo exame médico, foi considerado apto e recebeu as instruções de segurança', fonte: 'RUS 39' },
  { id: 'sala', texto: 'Sala com piso plano e antiderrapante, boa iluminação e ventilação, temperatura ideal de 18 °C', fonte: 'RUS 39' },
  { id: 'lotacao', texto: 'No máximo 25 pessoas ao mesmo tempo na sala', fonte: 'RUS 39' },
  { id: 'kit', texto: 'Kit de primeiros socorros na sala, e você e os alunos sabem prestar os primeiros socorros', fonte: 'RUS 39' },
  { id: 'capacete', texto: 'Capacete para todo combate de treino', fonte: 'RUS 39' },
  { id: 'duplas', texto: 'Turma avisada: nada de sparring ou técnica em dupla sem o treinador', fonte: 'RUS 41' },
  { id: 'objetos', texto: 'Turma avisada: tirar relógios, brincos e objetos dos bolsos', fonte: 'RUS 40' },
  { id: 'mal-estar', texto: 'Turma avisada: lesão ou mal-estar, parar e avisar o treinador', fonte: 'RUS 41' },
  { id: 'pesos', texto: 'Kettlebell e outros pesos pesados só na sua presença', fonte: 'RUS 41' },
  { id: 'suplementos', texto: 'Suplementos e ervas só com autorização médica', fonte: 'RUS 31' },
  {
    id: 'equipamento',
    texto: 'Protetor bucal, coquilha e bandagens no combate de treino; luvas de 16 oz no sparring',
    fonte: 'CUB 69; AIBA 109',
    complemento: true,
  },
];

export const REGRAS_COMPETICAO = [
  { texto: 'Primeira competição nunca antes de 3 meses de treino', fonte: 'RUS 7' },
  { texto: 'Primeira luta depois da Seção II e de 2 semanas (6 treinos) de preparação, em competição de classificação', fonte: 'RUS 17' },
  { texto: 'Competir equivale à carga máxima em volume e intensidade', fonte: 'RUS 28' },
];

// ---------------------------------------------------------------------------
// Temas da preparação teórica [RUS 89–91].
// ---------------------------------------------------------------------------

export const TEMAS_TEORICOS = [
  'Educação física e esporte',
  'História do boxe',
  'Regras e arbitragem, categorias de idade e de peso, pesagem',
  'Noções de treino e de preparação física, técnica e tática',
  'Higiene, alimentação, sono e rotina',
  'Prevenção de doenças e lesões; primeiros socorros',
  'Corpo humano e efeitos do exercício',
  'Controle médico e autocontrole',
  'Recuperação',
  'Doping e hábitos nocivos',
  'Qualidades morais e volitivas',
];

// ---------------------------------------------------------------------------
// Avaliação técnica pelo treinador: clareza dos elementos, ausência de erros e
// ausência de tensão e rigidez excessivas [RUS 123, 125].
// ---------------------------------------------------------------------------

export const CRITERIOS_TECNICA = [
  { id: 'clareza', texto: 'Clareza dos elementos' },
  { id: 'erros', texto: 'Ausência de erros' },
  { id: 'tensao', texto: 'Ausência de tensão e rigidez excessivas' },
] as const;

export type CriterioId = (typeof CRITERIOS_TECNICA)[number]['id'];

// ---------------------------------------------------------------------------
// Complementos: só onde o programa russo não descreve a execução. Não mudam
// nenhuma data nem a ordem do programa.
// ---------------------------------------------------------------------------

export const COMPLEMENTOS: Complemento[] = [
  {
    id: 'guarda',
    titulo: 'Montagem da guarda',
    texto:
      'Partindo da posição ginástica, girar o pé direito 90–120°, deixá-lo paralelo ao esquerdo e dar meio passo atrás. Mão esquerda na altura dos olhos, cotovelo a 90–120° e 5–7 cm à frente do abdômen; punho direito no queixo; peso igual nas duas pernas. A AIBA dá a mesma guarda com o corpo a cerca de 45°.',
    fonte: 'OST 30; AIBA 34–35',
  },
  {
    id: 'passo',
    titulo: 'Passo normal',
    texto:
      'Os pés ficam sempre afastados na largura dos ombros, e o quanto um avança o outro acompanha. O pé mais próximo da direção sai primeiro.',
    fonte: 'OST 30; AIBA 36–39',
  },
  {
    id: 'deslocamentos',
    titulo: 'Exercícios de deslocamento',
    texto: '"Nos cantos", "no quadrado" e "em círculo", primeiro em linha e depois em duplas.',
    fonte: 'OST 31',
  },
  {
    id: 'duas-fileiras',
    titulo: 'Trabalho em duas fileiras',
    texto: 'Nº 1 ataca, nº 2 defende e contra-ataca, depois trocam, ambos mantendo a distância.',
    fonte: 'OST 31–32',
  },
  {
    id: 'progressao',
    titulo: 'Progressão de cada golpe',
    texto: 'Parado → com passo à frente → com passo atrás e passos laterais.',
    fonte: 'AIBA 40–41',
  },
  {
    id: 'defesas',
    titulo: 'Defesas',
    texto: 'Aparar com a palma, desvio, bloqueio de ombro, bloqueio de cotovelo, guarda fechada e passo atrás.',
    fonte: 'AIBA 57–62, 68',
  },
  {
    id: 'erros',
    titulo: 'Erros a corrigir',
    texto:
      'No golpe: não girar o corpo, peso no lado errado, queixo alto, cabeça inclinada, punho mal girado, mão voltando baixa, pelo lado ou devagar. Na defesa: olhos fechados, defender cedo ou tarde demais, movimento rígido, não voltar à guarda.',
    fonte: 'AIBA 40, 56',
  },
  {
    id: 'explicar',
    titulo: 'Como explicar',
    texto: 'Mostrar o gesto inteiro, depois as partes, depois inteiro em modo competitivo; no intervalo de round, menos de 1 minuto de explicação.',
    fonte: 'OST 13–14',
  },
  {
    id: 'equipamento',
    titulo: 'Equipamento no combate de treino',
    texto: 'Além do capacete: protetor bucal, coquilha e bandagens; luvas maiores (por exemplo, 16 oz); parceiro escolhido pelo físico, pelo nível e pelo objetivo.',
    fonte: 'CUB 69; AIBA 109',
  },
  {
    id: 'maos',
    titulo: 'Cuidado com as mãos',
    texto: 'Posição do punho desde o início, vendagem correta, aquecer as articulações da mão antes de vendar, fortalecer a mão, água fria no fim.',
    fonte: 'CUB 79',
  },
];

export const complemento = (id: string) => COMPLEMENTOS.find((c) => c.id === id);

// Só o programa russo é base; o resto é complemento.
export const ehBase = (fonte: string) => /\bRUS\b/.test(fonte);
