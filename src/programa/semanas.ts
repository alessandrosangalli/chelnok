import type { Semana } from './types';

// 1º ano, Seção I: semanas 1 a 18 da Tabela 14 [RUS 73–75], traduzidas do
// original russo (tpsp-box-enp.pdf, pp. impressas 73–75, conferidas).
// O programa descreve um lutador de guarda esquerda: "esquerda" é a mão da
// frente e "direita" a de trás. Termos: приставной шаг = passo normal;
// челночный шаг = passo saltado (de vaivém); подставка = aparar (bloquear com
// a palma, o cotovelo ou o ombro); отбив = desvio; уклон = esquiva;
// условный бой = combate condicionado.

export const TOTAL_SEMANAS_ANO1 = 46;

const vazio = { tecnica: [], sombra: false, dupla: [], aparelhos: false, fisicaGeral: [], corda: false, psicologica: [], testes: false };

export const SEMANAS: Semana[] = [
  {
    numero: 1,
    secao: 'I',
    exercicios:
      'Domínio da guarda de combate, deslocamento com passo normal, estudo da distância de combate, jogo de basquete, exercícios com corda, ginástica do boxeador, aplicação dos testes de controle de física geral.',
    tarefa:
      'Preparação física geral e especial; ensino da guarda de boxe e do deslocamento no ringue; distâncias de combate; verificação da preparação física dos alunos.',
    fonte: 'RUS 73',
    itens: {
      ...vazio,
      tecnica: ['Domínio da guarda de combate', 'Deslocamento com passo normal', 'Estudo da distância de combate'],
      fisicaGeral: ['Jogo de basquete', 'Ginástica do boxeador', 'Testes de controle de física geral'],
      corda: true,
      testes: true,
    },
  },
  {
    numero: 2,
    secao: 'I',
    exercicios:
      'Aperfeiçoamento da guarda de combate e dos deslocamentos; trabalho preliminar de exercícios com parceiro de luvas, sombra, exercícios com parceiro de luvas.',
    tarefa: 'Ensino do reto de esquerda à cabeça e das defesas contra ele: aparar com a palma direita e passo atrás.',
    fonte: 'RUS 73',
    itens: {
      ...vazio,
      tecnica: ['Aperfeiçoamento da guarda de combate e dos deslocamentos'],
      sombra: true,
      dupla: ['Trabalho preliminar de exercícios com parceiro de luvas', 'Exercícios com parceiro de luvas'],
    },
  },
  {
    numero: 3,
    secao: 'I',
    exercicios:
      'Aperfeiçoamento dos deslocamentos com passo normal à frente, atrás, à esquerda e à direita; ataque com reto de esquerda à cabeça ligado a passo à frente, atrás, à esquerda e à direita; defesa aparando com a palma direita e passo atrás; exercícios com parceiro de luvas, exercícios nos aparelhos de boxe.',
    tarefa:
      'Ensino e aperfeiçoamento do contra-golpe de resposta e de encontro com a esquerda à cabeça e da defesa contra ele aparando com a palma direita.',
    fonte: 'RUS 73',
    itens: {
      ...vazio,
      tecnica: [
        'Deslocamentos com passo normal à frente, atrás, à esquerda e à direita',
        'Ataque com reto de esquerda à cabeça ligado a passo à frente, atrás, à esquerda e à direita',
        'Defesa aparando com a palma direita e passo atrás',
      ],
      dupla: ['Exercícios com parceiro de luvas'],
      aparelhos: true,
    },
  },
  {
    numero: 4,
    secao: 'I',
    exercicios:
      'Aperfeiçoamento dos deslocamentos com passo normal, transferência do peso do corpo de uma perna para a outra; ataques com reto de esquerda à cabeça com passo à frente, atrás, à esquerda e à direita, e com passo à frente da perna esquerda, a direita no lugar; defesas aparando com a palma direita e passo atrás; contra-ataques de encontro com reto de esquerda à cabeça; trabalho com bolas de tênis; sombra.',
    tarefa:
      'Ensino e aperfeiçoamento do reto de esquerda ao tronco e da defesa contra ele aparando com o cotovelo direito; da defesa com esquiva para a direita; do contra-golpe de encontro com reto de esquerda ao tronco e da defesa contra ele aparando com a palma direita.',
    fonte: 'RUS 73',
    itens: {
      ...vazio,
      tecnica: [
        'Deslocamentos com passo normal, transferência do peso de uma perna para a outra',
        'Ataques com reto de esquerda à cabeça com passo à frente, atrás, à esquerda e à direita; com passo à frente da perna esquerda, a direita no lugar',
        'Defesas aparando com a palma direita e passo atrás',
        'Contra-ataques de encontro com reto de esquerda à cabeça',
      ],
      sombra: true,
      fisicaGeral: ['Trabalho com bolas de tênis'],
    },
  },
  {
    numero: 5,
    secao: 'I',
    exercicios:
      'Aperfeiçoamento dos deslocamentos com passo normal e da transferência do peso de uma perna para a outra; ataques com reto de esquerda à cabeça em diferentes variações; defesas aparando com a palma direita, passo atrás e esquiva; contra-ataques de encontro com reto de esquerda à cabeça; trabalho com parceiro de luvas, sombra.',
    tarefa:
      'Ensino e aperfeiçoamento do duplo reto esquerda-esquerda à cabeça e da defesa contra ele aparando com a palma direita; da defesa com desvio da palma direita para a esquerda ligada a contra-golpe de resposta com a esquerda à cabeça.',
    fonte: 'RUS 73–74',
    itens: {
      ...vazio,
      tecnica: [
        'Deslocamentos com passo normal e transferência do peso de uma perna para a outra',
        'Ataques com reto de esquerda à cabeça em diferentes variações',
        'Defesas aparando com a palma direita, passo atrás e esquiva',
        'Contra-ataques de encontro com reto de esquerda à cabeça',
      ],
      sombra: true,
      dupla: ['Trabalho com parceiro de luvas'],
    },
  },
  {
    numero: 6,
    secao: 'I',
    exercicios: 'Repetição do material estudado.',
    tarefa: 'Repetição do material estudado.',
    fonte: 'RUS 74',
    itens: { ...vazio, tecnica: ['Repetição do material estudado nas semanas anteriores'] },
  },
  {
    numero: 7,
    secao: 'I',
    exercicios:
      'Jogo de basquete, exercícios com corda, ginástica do boxeador, treino autógeno. Ataque com reto de esquerda à cabeça com passo à frente, atrás, à esquerda e à direita, e com passo à frente da perna esquerda, a direita no lugar; defesa aparando com a palma direita e passo atrás; contra-ataque de encontro com reto de esquerda à cabeça.',
    tarefa:
      'Preparação física geral com ênfase no desenvolvimento da agilidade e da rapidez. Aperfeiçoamento do reto de esquerda ao tronco; da defesa com esquiva para a direita; do contra-golpe de encontro com reto de esquerda ao tronco e da defesa contra ele aparando com a palma direita.',
    fonte: 'RUS 74',
    itens: {
      ...vazio,
      tecnica: [
        'Ataque com reto de esquerda à cabeça com passo à frente, atrás, à esquerda e à direita; com passo à frente da perna esquerda, a direita no lugar',
        'Defesa aparando com a palma direita e passo atrás',
        'Contra-ataque de encontro com reto de esquerda à cabeça',
      ],
      fisicaGeral: ['Jogo de basquete', 'Ginástica do boxeador'],
      corda: true,
      psicologica: ['Treino autógeno'],
    },
  },
  { numero: 8, secao: 'I', exercicios: '', tarefa: '', igualA: 4, fonte: 'RUS 74', itens: vazio },
  { numero: 9, secao: 'I', exercicios: '', tarefa: '', igualA: 5, fonte: 'RUS 74', itens: vazio },
  {
    numero: 10,
    secao: 'I',
    exercicios:
      'Aperfeiçoamento dos deslocamentos com passo normal e passo saltado; ataques com duplo reto esquerda-esquerda à cabeça e com reto de direita à cabeça; defesas aparando com o ombro esquerdo, passo para a direita, para a esquerda e para trás; contra-ataques com reto de esquerda à cabeça e ao tronco; exercícios com parceiro de luvas, exercícios nos aparelhos, ginástica do boxeador.',
    tarefa:
      'Ensino e aperfeiçoamento dos duplos retos de esquerda cabeça-tronco e tronco-cabeça e das defesas contra eles aparando com a palma direita e o cotovelo esquerdo; ensino e aperfeiçoamento do reto de direita ao tronco e da defesa contra ele aparando com o cotovelo esquerdo.',
    fonte: 'RUS 74',
    itens: {
      ...vazio,
      tecnica: [
        'Deslocamentos com passo normal e passo saltado',
        'Ataques com duplo reto esquerda-esquerda à cabeça e com reto de direita à cabeça',
        'Defesas aparando com o ombro esquerdo, passo para a direita, para a esquerda e para trás',
        'Contra-ataques com reto de esquerda à cabeça e ao tronco',
      ],
      dupla: ['Exercícios com parceiro de luvas'],
      aparelhos: true,
      fisicaGeral: ['Ginástica do boxeador'],
    },
  },
  {
    numero: 11,
    secao: 'I',
    exercicios:
      'Aperfeiçoamento dos deslocamentos com passo normal; ataques com duplo reto esquerda-esquerda à cabeça e com reto de direita à cabeça; defesas aparando com o ombro esquerdo, passo para a direita e passo atrás; contra-ataques com reto de esquerda à cabeça e ao tronco; exercícios com parceiro de luvas, combate condicionado.',
    tarefa:
      'Ensino e aperfeiçoamento dos ataques com duplos retos esquerda-direita à cabeça e das defesas contra eles aparando com a palma direita e o ombro esquerdo.',
    fonte: 'RUS 74',
    itens: {
      ...vazio,
      tecnica: [
        'Deslocamentos com passo normal',
        'Ataques com duplo reto esquerda-esquerda à cabeça e com reto de direita à cabeça',
        'Defesas aparando com o ombro esquerdo, passo para a direita e passo atrás',
        'Contra-ataques com reto de esquerda à cabeça e ao tronco',
      ],
      dupla: ['Exercícios com parceiro de luvas'],
      condicionado: 'Combate condicionado',
    },
  },
  { numero: 12, secao: 'I', exercicios: '', tarefa: '', igualA: 3, fonte: 'RUS 74', itens: vazio },
  {
    numero: 13,
    secao: 'I',
    exercicios:
      'Aperfeiçoamento dos deslocamentos com passo normal à frente e atrás; ataques com reto de esquerda à cabeça e ao tronco e com duplos retos esquerda-direita à cabeça; defesas aparando com a palma direita e o ombro esquerdo e passo atrás; contra-ataques com reto de direita à cabeça ligado à defesa aparando com o ombro esquerdo, e com reto de esquerda à cabeça ligado à defesa com desvio da palma direita; combate condicionado com golpes simples.',
    tarefa:
      'Ensino e aperfeiçoamento dos duplos retos esquerda à cabeça-direita ao tronco e esquerda ao tronco-direita à cabeça e das defesas contra eles.',
    fonte: 'RUS 74–75',
    itens: {
      ...vazio,
      tecnica: [
        'Deslocamentos com passo normal à frente e atrás',
        'Ataques com reto de esquerda à cabeça e ao tronco e com duplos retos esquerda-direita à cabeça',
        'Defesas aparando com a palma direita e o ombro esquerdo e passo atrás',
        'Contra-ataques com reto de direita à cabeça ligado à defesa com o ombro esquerdo; com reto de esquerda à cabeça ligado ao desvio da palma direita',
      ],
      condicionado: 'Combate condicionado com golpes simples',
    },
  },
  {
    numero: 14,
    secao: 'I',
    exercicios:
      'Aperfeiçoamento dos deslocamentos com passo normal à frente, atrás, à esquerda e à direita; ataques com reto de esquerda à cabeça com passo à frente, atrás, à esquerda e à direita; defesas aparando com a palma e passo atrás; trabalho preliminar de exercícios com parceiro de luvas, sombra, exercícios nos aparelhos.',
    tarefa:
      'Aperfeiçoamento do contra-golpe de resposta e de encontro com reto de esquerda à cabeça e da defesa contra ele aparando com a palma direita.',
    fonte: 'RUS 75',
    itens: {
      ...vazio,
      tecnica: [
        'Deslocamentos com passo normal à frente, atrás, à esquerda e à direita',
        'Ataques com reto de esquerda à cabeça com passo à frente, atrás, à esquerda e à direita',
        'Defesas aparando com a palma e passo atrás',
      ],
      sombra: true,
      dupla: ['Trabalho preliminar de exercícios com parceiro de luvas'],
      aparelhos: true,
    },
  },
  { numero: 15, secao: 'I', exercicios: '', tarefa: '', igualA: 13, fonte: 'RUS 75', itens: vazio },
  { numero: 16, secao: 'I', exercicios: '', tarefa: '', igualA: 7, fonte: 'RUS 75', itens: vazio },
  {
    numero: 17,
    secao: 'I',
    exercicios:
      'Aperfeiçoamento dos deslocamentos com passo normal à frente, atrás, à esquerda e à direita; ataques com reto de esquerda à cabeça e ao tronco e com esquerda repetida à cabeça; defesas aparando com a palma direita e com desvio da palma direita; jogo de basquete, corridas curtas, saltos em altura e em distância, treino autógeno, aplicação dos testes de controle de física geral.',
    tarefa: 'Preparação física geral com ênfase no desenvolvimento da agilidade e da rapidez.',
    fonte: 'RUS 75',
    itens: {
      ...vazio,
      tecnica: [
        'Deslocamentos com passo normal à frente, atrás, à esquerda e à direita',
        'Ataques com reto de esquerda à cabeça e ao tronco e com esquerda repetida à cabeça',
        'Defesas aparando com a palma direita e com desvio da palma direita',
      ],
      fisicaGeral: ['Jogo de basquete', 'Corridas curtas', 'Saltos em altura e em distância', 'Testes de controle de física geral'],
      psicologica: ['Treino autógeno'],
      testes: true,
    },
  },
  {
    numero: 18,
    secao: 'I',
    exercicios:
      'Aperfeiçoamento dos deslocamentos com passo normal e passo saltado; ataques com duplos retos à cabeça e ao tronco; defesas aparando com a palma direita e o cotovelo esquerdo, e com o cotovelo direito e o ombro esquerdo; contra-ataques de resposta com reto de direita à cabeça ligado à defesa aparando com o ombro esquerdo; trabalho preliminar de exercícios com parceiro de luvas; combate condicionado.',
    tarefa:
      'Ensino e aperfeiçoamento dos contra-ataques com duplos retos esquerda-direita à cabeça e esquerda à cabeça-direita ao tronco e das defesas contra eles.',
    fonte: 'RUS 75',
    itens: {
      ...vazio,
      tecnica: [
        'Deslocamentos com passo normal e passo saltado',
        'Ataques com duplos retos à cabeça e ao tronco',
        'Defesas aparando com a palma direita e o cotovelo esquerdo, e com o cotovelo direito e o ombro esquerdo',
        'Contra-ataques de resposta com reto de direita à cabeça ligado à defesa aparando com o ombro esquerdo',
      ],
      dupla: ['Trabalho preliminar de exercícios com parceiro de luvas'],
      condicionado: 'Combate condicionado',
    },
  },
];

export const ULTIMA_SEMANA_NO_APP = SEMANAS[SEMANAS.length - 1]!.numero;

// A semana com o conteúdo resolvido: "= sem. N" traz o conteúdo da semana N.
export function semana(n: number): Semana & { repeteDe?: number } {
  const s = SEMANAS.find((x) => x.numero === n);
  if (!s) throw new Error(`Semana ${n} não está no app`);
  if (!s.igualA) return s;
  const base = semana(s.igualA);
  return { ...base, numero: s.numero, secao: s.secao, fonte: `${s.fonte} (= sem. ${s.igualA}, ${base.fonte})`, igualA: s.igualA, repeteDe: s.igualA };
}

export const temCondicionado = (n: number) => !!semana(n).itens.condicionado;

// Seções I e II [RUS 16–17, 19], conferidas no original.
export const SECOES = [
  {
    id: 'I' as const,
    ano: 1,
    meses: 'setembro a dezembro',
    semanas: 'semanas 1–18',
    conteudo:
      'Estudo e aperfeiçoamento da guarda de combate e dos deslocamentos; estudo dos retos de esquerda e de direita à cabeça e das defesas contra eles. Aplicação do material em combates condicionados.',
    atencao:
      'Atenção principal à estabilidade e à correção da guarda e à correção dos retos à cabeça, feitos parado e em movimento, com passos simples e contínuos em várias direções. A tática se limita a disfarçar o início do golpe, golpes de finta à cabeça e alternâncias inesperadas de ataques, saídas e contra-ataques. O programa dá cerca de quatro meses: setembro, outubro, novembro e a maior parte de dezembro.',
    fonte: 'RUS 16–17',
  },
  {
    id: 'II' as const,
    ano: 1,
    meses: 'fevereiro a maio',
    semanas: 'a partir da semana 23 (janeiro são as semanas 19–22)',
    conteudo:
      'Estudo e aperfeiçoamento dos retos ao tronco (simples, duplos e em série) e das defesas contra eles. Aperfeiçoamento dos retos à cabeça, sobretudo duplos e séries, e das defesas. Aplicação em combates condicionados e livres.',
    atencao:
      'Atenção à qualidade da guarda, porque inclinar o tronco nos retos ao tronco pode piorá-la. Fintas à cabeça abrem golpes inesperados ao tronco e vice-versa. Trocar o alvo na série e terminar cada série com um golpe diferente. Depois de cerca de quatro meses, 2 semanas (6 treinos) e a 1ª luta em competição de classificação.',
    fonte: 'RUS 17, 19',
  },
];
