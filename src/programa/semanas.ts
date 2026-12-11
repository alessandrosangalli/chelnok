import type { Semana } from './types';

// 1º ano, Seção I (setembro a dezembro): semanas 1 a 18 do plano semanal
// [RUS 73–80]. Todas usam só golpes retos. O programa descreve um lutador de
// guarda esquerda: "esquerda" é a mão da frente e "direita" a de trás.
// Nas semanas "= sem. N", o programa manda repetir aquela semana.

export const TOTAL_SEMANAS_ANO1 = 46;

export const SEMANAS: Semana[] = [
  {
    numero: 1,
    secao: 'I',
    exercicios: 'Guarda, passo normal, distância de combate; basquete, corda, ginástica do boxeador; testes de preparação física geral.',
    tarefa: 'Ensinar a guarda, o deslocamento no ringue e as distâncias; medir o preparo físico.',
    testes: true,
    fonte: 'RUS 73',
    complementos: ['guarda', 'passo', 'deslocamentos', 'explicar'],
  },
  {
    numero: 2,
    secao: 'I',
    exercicios: 'Aperfeiçoar guarda e deslocamentos; trabalho preliminar em dupla com luvas; sombra.',
    tarefa: 'Reto de esquerda à cabeça e as defesas: aparar com a palma direita e passo atrás.',
    fonte: 'RUS 73',
    complementos: ['progressao', 'duas-fileiras', 'defesas', 'erros'],
  },
  {
    numero: 3,
    secao: 'I',
    exercicios: 'Passo normal nas 4 direções; ataque com reto de esquerda com passo nas 4 direções; defesas de palma e passo atrás; aparelhos.',
    tarefa: 'Contra-golpe de resposta e de encontro com reto de esquerda à cabeça.',
    fonte: 'RUS 73',
    complementos: ['passo', 'duas-fileiras', 'erros'],
  },
  {
    numero: 4,
    secao: 'I',
    exercicios: 'Passo normal com troca de peso; ataque de esquerda, inclusive com passo à frente só da perna esquerda; contra-golpe de encontro; bolas de tênis; sombra.',
    tarefa: 'Reto de esquerda ao tronco e defesa com cotovelo direito; esquiva para a direita; contra-golpe de encontro ao tronco.',
    fonte: 'RUS 73',
    complementos: ['progressao', 'defesas', 'erros'],
  },
  {
    numero: 5,
    secao: 'I',
    exercicios: 'Ataques de esquerda em variações; defesas de palma, passo atrás e esquiva.',
    tarefa: 'Duplo de esquerda à cabeça; desvio com a palma direita ligado a contra-golpe de resposta.',
    fonte: 'RUS 73',
    complementos: ['defesas', 'duas-fileiras', 'erros'],
  },
  {
    numero: 6,
    secao: 'I',
    exercicios: 'Revisão.',
    tarefa: 'Revisão.',
    fonte: 'RUS 73–74',
    complementos: ['erros'],
  },
  {
    numero: 7,
    secao: 'I',
    exercicios: 'Basquete, corda, ginástica, treino autógeno; ataques e defesas de esquerda.',
    tarefa: 'Física geral para agilidade e velocidade; aperfeiçoar reto de esquerda ao tronco e esquiva para a direita.',
    fonte: 'RUS 73–74',
    complementos: ['erros'],
  },
  { numero: 8, secao: 'I', exercicios: '', tarefa: '', igualA: 4, fonte: 'RUS 73–74', complementos: [] },
  { numero: 9, secao: 'I', exercicios: '', tarefa: '', igualA: 5, fonte: 'RUS 73–74', complementos: [] },
  {
    numero: 10,
    secao: 'I',
    exercicios: 'Passo normal e passo saltado; duplo de esquerda e reto de direita à cabeça; defesas com ombro esquerdo e passos para os lados e para trás.',
    tarefa: 'Duplos de esquerda cabeça-tronco e tronco-cabeça; reto de direita ao tronco e defesa com cotovelo esquerdo.',
    fonte: 'RUS 74',
    complementos: ['progressao', 'defesas', 'erros'],
  },
  {
    numero: 11,
    secao: 'I',
    exercicios: 'Ataques de duplo de esquerda e reto de direita; defesas de ombro e passos; combate condicionado.',
    tarefa: 'Ataques com esquerda-direita (1-2) à cabeça e defesas palma direita + ombro esquerdo.',
    combateCondicionado: true,
    fonte: 'RUS 74',
    complementos: ['defesas', 'equipamento', 'erros'],
  },
  { numero: 12, secao: 'I', exercicios: '', tarefa: '', igualA: 3, fonte: 'RUS 74', complementos: [] },
  {
    numero: 13,
    secao: 'I',
    exercicios: 'Contra-ataques com reto de direita ligado a defesa de ombro e com reto de esquerda ligado a desvio de palma; combate condicionado com golpes simples.',
    tarefa: 'Duplos esquerda à cabeça + direita ao tronco e esquerda ao tronco + direita à cabeça, e defesas.',
    combateCondicionado: true,
    fonte: 'RUS 74–75',
    complementos: ['duas-fileiras', 'equipamento', 'erros'],
  },
  {
    numero: 14,
    secao: 'I',
    exercicios: 'Passos e ataques de esquerda nas 4 direções; trabalho preliminar em dupla; sombra; aparelhos.',
    tarefa: 'Aperfeiçoar contra-golpe de resposta e de encontro com reto de esquerda à cabeça.',
    fonte: 'RUS 73–76',
    complementos: ['passo', 'duas-fileiras'],
  },
  { numero: 15, secao: 'I', exercicios: '', tarefa: '', igualA: 13, fonte: 'RUS 73–76', complementos: [] },
  { numero: 16, secao: 'I', exercicios: '', tarefa: '', igualA: 7, fonte: 'RUS 73–76', complementos: [] },
  {
    numero: 17,
    secao: 'I',
    exercicios: 'Ataques de esquerda à cabeça e ao tronco; basquete, corrida curta, saltos, treino autógeno; testes de física geral.',
    tarefa: 'Física geral para agilidade e velocidade.',
    testes: true,
    fonte: 'RUS 73–76',
    complementos: [],
  },
  {
    numero: 18,
    secao: 'I',
    exercicios: 'Passo normal e saltado; duplos cabeça-tronco; defesas combinadas (palma + cotovelo, cotovelo + ombro); combate condicionado.',
    tarefa: 'Contra-ataques com duplos 1-2 à cabeça e esquerda à cabeça + direita ao tronco.',
    combateCondicionado: true,
    fonte: 'RUS 75',
    complementos: ['defesas', 'equipamento', 'erros'],
  },
];

export const ULTIMA_SEMANA_NO_APP = SEMANAS[SEMANAS.length - 1]!.numero;

// A semana com o conteúdo resolvido: "= sem. N" traz o conteúdo da semana N.
export function semana(n: number): Semana & { repeteDe?: number } {
  const s = SEMANAS.find((x) => x.numero === n);
  if (!s) throw new Error(`Semana ${n} não está no app`);
  if (!s.igualA) return s;
  const base = semana(s.igualA);
  return { ...base, numero: s.numero, secao: s.secao, fonte: s.fonte, igualA: s.igualA, repeteDe: s.igualA };
}

export const SECOES = [
  {
    id: 'I' as const,
    ano: 1,
    meses: 'setembro a dezembro',
    semanas: 'semanas 1–18',
    conteudo:
      'Guarda e deslocamentos; retos de esquerda e de direita à cabeça e as defesas contra eles; combinação de retos à cabeça; uso em combate condicionado.',
    atencao:
      'A guarda deve ser estável e correta. Os retos são treinados parado e em movimento, com passos simples e contínuos em várias direções. A tática se limita a disfarçar o início do golpe, fintar golpes à cabeça e alternar ataques, esquivas e contra-ataques de surpresa.',
    fonte: 'RUS 16–17, 19',
  },
  {
    id: 'II' as const,
    ano: 1,
    meses: 'fevereiro a maio',
    semanas: 'semanas 19–46 (janeiro nas semanas 19–22)',
    conteudo:
      'Retos ao tronco (simples, duplos e em série) e suas defesas; aperfeiçoar os retos à cabeça, sobretudo duplos e séries; combinar cabeça e tronco; combate condicionado e livre.',
    atencao:
      'Cuidar da guarda, porque inclinar o tronco no golpe ao corpo a deforma. Usar fintas à cabeça para golpear o corpo e vice-versa. Trocar o alvo dentro da série. Terminar cada série com um golpe diferente.',
    fonte: 'RUS 17, 19, 61',
  },
];
