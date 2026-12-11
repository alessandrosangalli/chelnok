import { semana } from './semanas';
import type { Bloco, Categoria, Complemento, Regra } from './types';

// ---------------------------------------------------------------------------
// Volume semanal do 1º ano (Tabela 12) [RUS 60–61]: 4 dias de treino por semana.
// Dividir por 4 treinos é decisão do app (ver DECISOES_DO_TREINO).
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
  texto: '4,5 h por semana em 4 dias de treino; 52 semanas, 46 de treino; nenhum treino passa de 2 h',
  fonte: 'RUS 23, 25, 29, 60',
};

// Rounds: o programa não fixa a duração. Ajuste do professor.
export type AjusteTimer = { trabalho: number; descanso: number };
export const TIMER_PADRAO: AjusteTimer = { trabalho: 180, descanso: 60 };

function comRounds(min: number, t: AjusteTimer) {
  const n = Math.max(1, Math.floor((min * 60 + t.descanso) / (t.trabalho + t.descanso)));
  return { n, trabalho: t.trabalho, descanso: t.descanso };
}

// ---------------------------------------------------------------------------
// O treino de uma semana. A fonte dá: as 3 partes da sessão [RUS 35–36], os
// minutos semanais de cada linha da Tabela 12 [RUS 60] e o que a semana nomeia
// [RUS 73–75]. Ela NÃO dá: quantos treinos por dia de treino, os minutos de
// cada bloco dentro de uma linha, nem a ordem dos blocos na parte principal.
// Isso é "Decisão do app" e aparece assim na tela.
// ---------------------------------------------------------------------------

export const DECISOES_DO_TREINO = [
  'Um treino por dia de treino. O programa fixa 4 dias e 4,5 h por semana; o número de treinos fica "conforme o calendário" [RUS 60].',
  'Os minutos de cada linha da Tabela 12 divididos por 4 e repartidos entre os blocos. O programa só dá o total semanal de cada linha [RUS 60].',
  'A ordem dos blocos na parte principal. O programa não fixa [RUS 36].',
  'A duração dos rounds no timer, ajustada por você em Ajustes. O programa não fixa.',
];

const lista = (xs: string[]) => xs.join('; ') + '.';

export function montarTreino(numero: number, timer: AjusteTimer = TIMER_PADRAO): Bloco[] {
  const s = semana(numero);
  const it = s.itens;
  const fs = s.fonte;
  const golpeEnsinado = numero >= 2; // o 1º golpe é ensinado na semana 2 [RUS 73]

  const tecnica = it.tecnica.length ? `Técnica da semana: ${lista(it.tecnica)}` : '';

  const escola: Bloco = {
    id: 'escola',
    titulo: it.sombra ? 'Escola de boxe e sombra' : 'Escola de boxe',
    parte: 'principal',
    categoria: 'fe-preparatorios',
    min: 11.5,
    como: `${tecnica} ${it.sombra ? 'A semana nomeia a sombra.' : 'A semana não nomeia a sombra.'} O programa não diz em qual meio (escola de boxe, sombra ou dupla) cada ação é treinada; a escolha é sua.`,
    fonte: `${fs}; RUS 44`,
    decisao: '11,5 min = 46 min semanais de exercícios preparatórios especiais ÷ 4.',
    rounds: comRounds(11.5, timer),
  };

  const meiosDupla = [...it.dupla, ...(it.condicionado ? [it.condicionado] : [])];
  const dupla: Bloco = meiosDupla.length
    ? {
        id: 'duplas',
        titulo: it.condicionado ? 'Dupla com luvas e combate condicionado' : 'Dupla com luvas',
        parte: 'principal',
        categoria: 'fe-tecnico-tatico',
        min: 11.5,
        como: `A semana nomeia: ${lista(meiosDupla)} Tarefa da semana: ${s.tarefa} Só com você presente [RUS 41].${
          it.condicionado
            ? ' Combate de treino só para quem conhece as regras e já domina as defesas básicas e a execução correta dos golpes, sempre de capacete [RUS 39].'
            : ''
        }`,
        fonte: `${fs}; RUS 39, 41, 44`,
        decisao: '11,5 min = 46 min semanais de aperfeiçoamento técnico-tático ÷ 4.',
        rounds: comRounds(11.5, timer),
      }
    : {
        id: 'duplas',
        titulo: 'Dupla e combate',
        parte: 'principal',
        categoria: 'fe-tecnico-tatico',
        min: 11.5,
        como: `A semana ${numero} não nomeia trabalho em dupla nem combate. A Tabela 12 dá 46 min por semana a esta linha, mas o programa não diz o conteúdo nesta semana. Decida você.`,
        fonte: `${fs}; RUS 60`,
        semConteudo: true,
        decisao: '11,5 min = 46 min semanais ÷ 4.',
      };

  const regrasAparelhos =
    'Regras do programa para os aparelhos: iniciantes treinam a técnica nos aparelhos sob sua orientação [RUS 39]; a almofada de parede serve sobretudo a iniciantes, para retos parado e com passo à frente [RUS 55–56]; no saco, primeiro golpes isolados, depois dois seguidos, depois séries [RUS 55]; manopla não substitui o trabalho em dupla com luvas [RUS 58–59].';
  const aparelhos: Bloco = it.aparelhos
    ? {
        id: 'aparelhos',
        titulo: 'Aparelhos',
        parte: 'principal',
        categoria: 'fe-aparelhos',
        min: 12.5,
        como: `A semana nomeia exercícios nos aparelhos. ${tecnica} ${regrasAparelhos}`,
        fonte: `${fs}; RUS 39, 55–59`,
        decisao: '12,5 min = 50 min semanais de aparelhos ÷ 4.',
        rounds: comRounds(12.5, timer),
      }
    : {
        id: 'aparelhos',
        titulo: 'Aparelhos',
        parte: 'principal',
        categoria: 'fe-aparelhos',
        min: 12.5,
        como: `A semana ${numero} não nomeia aparelhos. A Tabela 12 dá 50 min por semana a esta linha, mas o programa não diz o conteúdo nesta semana. ${
          golpeEnsinado ? `Se usar, ${regrasAparelhos.charAt(0).toLowerCase()}${regrasAparelhos.slice(1)}` : 'Nenhum golpe foi ensinado ainda: o primeiro, o reto de esquerda à cabeça, entra na semana 2 [RUS 73].'
        }`,
        fonte: `${fs}; RUS 60`,
        semConteudo: true,
        decisao: '12,5 min = 50 min semanais ÷ 4.',
      };

  const fisicaSemana: Bloco = it.fisicaGeral.length
    ? {
        id: 'fisica-semana',
        titulo: it.testes ? 'Física geral da semana e testes' : 'Física geral da semana',
        parte: 'principal',
        categoria: 'fg-gerais',
        min: 3.5,
        como: `A semana nomeia: ${lista(it.fisicaGeral)}${
          it.testes ? ' Os testes de controle do programa são normas para meninos; para adultos ele não traz normas, e o app não registra resultados [RUS 127–130].' : ''
        }`,
        fonte: `${fs}; RUS 43–44`,
        decisao: it.testes
          ? '3,5 min do total de 74 min semanais de exercícios gerais. O programa não diz quanto tempo os testes levam: se precisar de mais, tire de outro bloco.'
          : '3,5 min do total de 74 min semanais de exercícios gerais (o resto vai para aquecimento, corda e parte final).',
      }
    : {
        id: 'fisica-semana',
        titulo: 'Física geral da semana',
        parte: 'principal',
        categoria: 'fg-gerais',
        min: 3.5,
        como: `A semana ${numero} não nomeia exercícios de física geral além do aquecimento e da corda. O programa não diz o conteúdo destes minutos nesta semana.`,
        fonte: `${fs}; RUS 60`,
        semConteudo: true,
        decisao: '3,5 min do total de 74 min semanais de exercícios gerais.',
      };

  return [
    {
      id: 'aquecimento',
      titulo: 'Aquecimento',
      parte: 'preparatoria',
      categoria: 'fg-gerais',
      min: 7,
      como: 'Corrida leve e exercícios gerais, começando por poucos grupos musculares e aumentando: dedos, punhos, cotovelos e ombros; depois tornozelos, joelhos e quadril; depois abdômen e costas; depois exercícios para muitos grupos musculares. Inclua exercícios de flexibilidade. A segunda parte do aquecimento prepara a tarefa da parte principal.',
      fonte: 'RUS 35–36, 97',
      decisao: '7 min do total de 74 min semanais de exercícios gerais. O programa diz que a duração depende da idade, da etapa e das condições [RUS 36].',
    },
    {
      id: 'corda',
      titulo: 'Corda',
      parte: 'preparatoria',
      categoria: 'fg-gerais',
      min: 5,
      como: `Exercícios com corda: de 5 a 15 min em todo treino [RUS 54].${it.corda ? ' A semana também nomeia a corda.' : ''}`,
      fonte: 'RUS 43, 54',
      decisao: '5 min, o mínimo da faixa do programa.',
    },
    escola,
    dupla,
    aparelhos,
    fisicaSemana,
    {
      id: 'atleticos',
      titulo: 'Exercícios atléticos',
      parte: 'principal',
      categoria: 'fg-atleticos',
      min: 5,
      como: 'O plano semanal não diz o conteúdo. Meios do programa: exercícios com peso externo ou com o peso do corpo [RUS 44]; com peso, no máximo 1/3 dos exercícios sem peso, alternando sem peso → com peso → sem peso [RUS 50].',
      fonte: 'RUS 44, 50, 60',
      semConteudo: true,
      decisao: '5 min = 20 min semanais de exercícios atléticos ÷ 4.',
    },
    {
      id: 'nao-fisica',
      titulo: 'Preparação não física',
      parte: 'principal',
      categoria: 'nao-fisica',
      min: 8,
      como: `Teórica, tática ou psicológica [RUS 60]. ${
        it.psicologica.length ? `A semana nomeia: ${lista(it.psicologica)} ` : ''
      }O plano semanal não diz o tema teórico; os temas do programa estão na aba Programa [RUS 89–91].`,
      fonte: `${fs}; RUS 60, 89–91`,
      decisao: '8 min = 32 min semanais ÷ 4, num bloco só. O programa diz que a teoria é dada durante o treino e em aulas teóricas próprias [RUS 89].',
    },
    {
      id: 'calma',
      titulo: 'Parte final',
      parte: 'final',
      categoria: 'fg-gerais',
      min: 3,
      como: 'Recuperar o organismo depois da parte principal: ritmo calmo e uniforme, exercícios de relaxamento e de alongamento.',
      fonte: 'RUS 36',
      decisao: '3 min do total de 74 min semanais de exercícios gerais.',
    },
  ];
}

// ---------------------------------------------------------------------------
// Regras de segurança [RUS 7, 31, 39–41] e complementos de equipamento.
// ---------------------------------------------------------------------------

export const REGRAS_SEGURANCA: Regra[] = [
  { id: 'exame', texto: 'Cada aluno passou pelo exame médico, foi considerado apto e recebeu as instruções de segurança', fonte: 'RUS 39' },
  { id: 'sala', texto: 'Sala com piso plano e não escorregadio, iluminação de pelo menos 20 lux, ventilada, temperatura ideal de 18 °C', fonte: 'RUS 39' },
  { id: 'lotacao', texto: 'No máximo 25 pessoas ao mesmo tempo na sala', fonte: 'RUS 39' },
  { id: 'kit', texto: 'Kit de primeiros socorros na sala, e você e os alunos sabem prestar os primeiros socorros', fonte: 'RUS 39' },
  { id: 'capacete', texto: 'Capacete para todo combate de treino', fonte: 'RUS 39' },
  { id: 'duplas', texto: 'Turma avisada: nada de sparring ou técnica em dupla sem o treinador', fonte: 'RUS 41' },
  { id: 'objetos', texto: 'Turma avisada: tirar relógios, brincos pendentes e objetos dos bolsos', fonte: 'RUS 40' },
  { id: 'mal-estar', texto: 'Turma avisada: em lesão ou mal-estar, parar e avisar o treinador', fonte: 'RUS 41' },
  { id: 'pesos', texto: 'Kettlebell e outros pesos pesados só na sua presença', fonte: 'RUS 41' },
  { id: 'suplementos', texto: 'Suplementos alimentares e ervas só com autorização médica', fonte: 'RUS 31' },
  {
    id: 'equipamento',
    texto: 'Protetor bucal, coquilha, capacete e bandagens no combate de treino; luvas maiores (por exemplo, 16 oz) no sparring',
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
  'Cultura física e esporte; classificação esportiva; história do boxe',
  'Regras de competição, arbitragem, categorias de idade e de peso, pesagem',
  'Características gerais da preparação esportiva; treino e recuperação',
  'Preparação física geral e especial e as qualidades físicas',
  'Preparação técnica e tática',
  'Higiene, alimentação, rotina, sono',
  'Prevenção de doenças e lesões; primeiros socorros',
  'Estrutura e funções do corpo; controle médico e autocontrole; recuperação',
  'Bases fisiológicas do treino',
  'Qualidades morais e volitivas; regulação da excitação emocional',
  'Controle antidoping; danos do fumo e do álcool',
]

// ---------------------------------------------------------------------------
// Nível técnico: clareza na execução dos elementos, ausência de erros nos
// elementos e ausência de tensão e rigidez excessivas [RUS 125].
// ---------------------------------------------------------------------------

export const CRITERIOS_TECNICA = [
  { id: 'clareza', texto: 'Clareza na execução dos elementos' },
  { id: 'erros', texto: 'Ausência de erros nos elementos' },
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
    texto: 'Cada golpe primeiro parado, depois com passo à frente e atrás, depois com passos laterais. Combinar dois golpes só depois de dominar os dois, parado e em movimento.',
    fonte: 'AIBA 40–41',
  },
  {
    id: 'defesas',
    titulo: 'Defesas',
    texto:
      'Guarda fechada com os dois braços, aparar com a palma, bloqueio com o braço de trás, bloqueio de cotovelo, bloqueio de ombro, desvio com o braço de trás e passo atrás. A AIBA ensina cada defesa primeiro parado, depois com parceiro, e depois o contra-ataque.',
    fonte: 'AIBA 56–62, 68',
  },
  {
    id: 'erros',
    titulo: 'Erros a corrigir',
    texto:
      'No golpe: golpear sem girar o corpo; peso do corpo no lado errado; queixo levantado; queixo desprotegido; cabeça inclinada para a frente, para trás ou para o lado; pernas mal posicionadas antes e depois do golpe com passos; punho mal girado; braço voltando baixo ou pelo lado depois do golpe; mão voltando devagar para a guarda. Na defesa: sem contato visual com o adversário; olhos fechados ou boca aberta; defesa cedo ou tarde demais; defesa errada para o golpe; sem proteção contra o golpe seguinte; movimentos largos, baixos ou longos demais; movimento rígido; não voltar à guarda depois da defesa.',
    fonte: 'AIBA 40, 56',
  },
  {
    id: 'explicar',
    titulo: 'Como explicar',
    texto:
      'As primeiras aulas em duas fileiras, com comandos claros e explicações curtas. Mostrar o exercício inteiro, depois separá-lo em elementos e fases explicando cada um, depois mostrá-lo inteiro em modo competitivo. No intervalo dos rounds há menos de 1 minuto para explicar e demonstrar; nas aulas introdutórias esse tempo aumenta um pouco.',
    fonte: 'OST 13–14',
  },
  {
    id: 'equipamento',
    titulo: 'Equipamento no combate de treino',
    texto:
      'Meios de proteção obrigatórios: protetor bucal, coquilha, capacete e bandagens. No sparring, capacete que cubra quase toda a cabeça e o rosto e luvas maiores (por exemplo, 16 oz); parceiro escolhido pelo físico, pelo nível e pelo objetivo do sparring.',
    fonte: 'CUB 69; AIBA 109',
  },
  {
    id: 'maos',
    titulo: 'Cuidado com as mãos',
    texto:
      'Ensinar a posição correta do punho desde o início; vendagem correta; aquecer as articulações das mãos antes de vendar; exercícios para fortalecer os músculos das mãos; mãos na água fria no fim dos treinos e combates.',
    fonte: 'CUB 79',
  },
];

export const complemento = (id: string) => COMPLEMENTOS.find((c) => c.id === id);

// Só o programa russo é base; o resto é complemento.
export const ehBase = (fonte: string) => /\bRUS\b/.test(fonte);

// Quais complementos mostrar numa semana: escolhidos pelo app a partir dos
// termos da própria semana (decisão do app; o conteúdo de cada um tem fonte).
export function complementosDaSemana(numero: number): Complemento[] {
  const s = semana(numero);
  const t = [...s.itens.tecnica].join(' ').toLowerCase();
  const ids: string[] = [];
  if (t.includes('guarda')) ids.push('guarda');
  if (t.includes('passo normal') || t.includes('deslocamento')) ids.push('passo', 'deslocamentos');
  if (s.itens.dupla.length || s.itens.condicionado) ids.push('duas-fileiras');
  if (t.includes('ataque')) ids.push('progressao');
  if (t.includes('defesa')) ids.push('defesas');
  if (t.includes('ataque') || t.includes('defesa')) ids.push('erros');
  if (s.itens.condicionado) ids.push('equipamento');
  if (s.itens.aparelhos) ids.push('maos');
  ids.push('explicar');
  return ids.map((id) => complemento(id)!).filter(Boolean);
}
