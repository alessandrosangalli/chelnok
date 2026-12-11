// Fichas técnicas: como executar, erros, exercícios e tarefas em dupla de cada
// técnica que aparece nas semanas 1–18. O programa russo só nomeia as técnicas;
// todo este conteúdo é COMPLEMENTO, traduzido e conferido nas páginas citadas:
//   OST = Ostyanov, Teaching and Training Boxers (2020), páginas impressas
//         (texto revisto com OCR novo das pp. 30–42 e 56–68)
//   AIBA = AIBA Coaches Manual (2010), páginas impressas
// Nada aqui muda a ordem ou as semanas do programa russo. Onde uma fonte
// contradiz o programa russo, a ficha diz isso, e vale o programa russo.
// Ver CLAUDE.md.

export type Trecho = { texto: string; fonte: string };

export type Tarefa = { numero: number; texto: string };

export type Ficha = {
  id: string;
  titulo: string;
  /** como o programa russo chama a técnica nas semanas */
  noPrograma: string;
  /** passos de execução, por fonte */
  execucao: { fonte: string; passos: string[]; nota?: string }[];
  erros: Trecho[];
  exercicios: Trecho[];
  /** tarefas práticas em duas fileiras [OST 64–66] */
  tarefas?: { fonte: string; itens: Tarefa[]; nota?: string };
  /** o que as fontes não cobrem, dito explicitamente */
  semFonte?: string;
  /** onde uma fonte complementar contradiz o programa russo (vale o programa) */
  divergencias?: string[];
};

// Tarefas em dupla de Ostyanov [OST 64–66]. Nº 1 ataca; nº 2 defende e/ou
// contra-ataca. Ostyanov: depois das 4 primeiras, todas as ações de ataque e
// defesa são combinadas com deslocamentos à frente, atrás, à esquerda e à
// direita, passando o peso de uma perna para a outra [OST 64].
const T: Record<number, string> = {
  1: 'Nº 1 ataca com reto de esquerda à cabeça e recua depois do ataque. Nº 2 defende aparando com a palma direita (a palma fica fixa no impacto), passando o peso para a perna direita.',
  2: 'Nº 1 ataca com reto de esquerda à cabeça e recua. Nº 2 recua aparando com a palma direita e contra-ataca com reto de esquerda à cabeça dando passo à frente. Nº 1 recua aparando com a palma direita.',
  3: 'Nº 1 ataca com reto de esquerda à cabeça. Nº 2 responde no encontro com o mesmo golpe; os dois defendem aparando com a palma direita.',
  4: 'Nº 1 ataca com reto de esquerda ao tronco, inclinando-se para a direita, joelhos flexionados, mão direita junto ao queixo. Nº 2 defende com o cotovelo esquerdo.',
  5: 'Nº 1 ataca com reto de esquerda ao tronco. Nº 2 defende com o cotovelo esquerdo e contra-ataca com reto de esquerda à cabeça. Nº 1 defende aparando com a palma direita.',
  6: 'Nº 1 ataca com reto de esquerda à cabeça. Nº 2 faz esquiva para a direita e responde no encontro com reto de esquerda ao tronco. Nº 1 não defende com a mão direita.',
  7: 'Nº 1 ataca com reto de direita à cabeça. Nº 2 defende com o ombro esquerdo e a palma direita; o peso vai para a perna direita.',
  8: 'Nº 1 ataca com reto de direita à cabeça. Nº 2 defende com o ombro esquerdo e a palma direita e contra-ataca com reto de direita à cabeça. Nº 1 defende com o ombro esquerdo e a palma direita.',
  9: 'Nº 1 ataca com reto de direita ao tronco, com afundo. Nº 2 defende com o cotovelo esquerdo.',
  10: 'Nº 1 ataca com reto de direita ao tronco, com afundo. Nº 2 defende com o cotovelo esquerdo e responde com reto de direita ao tronco. Nº 1 defende com o cotovelo esquerdo.',
  11: 'Nº 1 ataca com reto de esquerda à cabeça. Nº 2 responde com reto de direita ao tronco. Nº 1 não defende com a mão direita.',
  12: 'Nº 1 ataca com dois retos à cabeça. Nº 2 defende com a palma direita e o ombro esquerdo, recuando a distância que o parceiro avançou.',
  13: 'Nº 1 ataca com dois retos à cabeça. Nº 2 defende com a palma direita e o ombro esquerdo e contra-ataca com reto de direita à cabeça. Nº 1 defende com o ombro esquerdo.',
  14: 'Nº 1 ataca com dois retos: esquerda à cabeça, direita ao tronco. Nº 2 defende com a palma direita e o cotovelo esquerdo e contra-ataca com reto de direita à cabeça. Nº 1 defende com o ombro esquerdo.',
  15: 'Nº 1 ataca com dois retos: esquerda ao tronco, direita à cabeça. Nº 2 defende com o cotovelo esquerdo e o ombro esquerdo.',
  16: 'Nº 1 ataca com reto de esquerda à cabeça. Nº 2 contra-ataca no encontro com reto de esquerda ao tronco e reto de direita à cabeça. Nº 1 defende com o cotovelo esquerdo e a palma direita.',
  17: 'Nº 1 ataca com reto de esquerda à cabeça. Nº 2 contra-ataca no encontro com dois retos ao tronco.',
  18: 'Nº 1 ataca com dois retos: esquerda ao tronco, direita à cabeça. Nº 2 defende com o cotovelo esquerdo e o ombro esquerdo e contra-ataca com reto de direita à cabeça. Nº 1 defende com o ombro esquerdo.',
};

const tarefas = (ns: number[], nota?: string) => ({
  fonte: 'OST 64–66',
  itens: ns.map((n) => ({ numero: n, texto: T[n]! })),
  nota,
});

export const FICHAS: Ficha[] = [
  {
    id: 'guarda',
    titulo: 'Guarda',
    noPrograma: 'Guarda de combate (боевая стойка)',
    execucao: [
      {
        fonte: 'OST 30',
        passos: [
          'Ensinada já na primeira aula.',
          'Da posição ginástica, girar a ponta do pé direito 90–120° para a direita; apoiar o pé direito na ponta e girá-lo até ficar paralelo ao esquerdo; dar meio passo atrás até uma posição equilibrada.',
          'Nessa posição, dar alguns pequenos saltos, fixando a posição dos pés ao aterrissar (pés paralelos).',
          'Braços: com os punhos fechados (o polegar cobre as falanges do indicador e do médio), subir a mão esquerda à altura dos olhos, cotovelo a cerca de 90–120°. O cotovelo não aperta o abdômen: fica 5–7 cm à frente, protegendo-o.',
          'Punho direito na altura do queixo, protegendo-o.',
          'Corpo meio virado para o adversário, ombro esquerdo tocando o queixo, cabeça baixa, costas arredondadas, ombros soltos. Peso igual nas duas pernas.',
        ],
      },
      {
        fonte: 'AIBA 34',
        passos: [
          'De lado para o adversário (cerca de 45°).',
          'Pés na largura dos ombros.',
          'Peso igual nas duas pernas.',
          'Joelhos levemente flexionados para baixo e para dentro.',
          'Ponta do pé da frente levemente para dentro; ponta do pé de trás para a frente.',
          'Tronco girado para dentro.',
          'Calcanhar de trás levemente elevado.',
          'Mão da frente na altura dos olhos.',
          'Queixo baixo, protegido pelo ombro da frente.',
          'Cotovelo de trás junto ao corpo (quase tocando as costelas).',
          'Punho de trás alto, perto do queixo.',
          'Punho reto: dorso da mão em linha com o antebraço.',
        ],
        nota: 'Ostyanov põe os pés paralelos; a AIBA põe a ponta do pé da frente levemente para dentro e a de trás para a frente.',
      },
    ],
    erros: [
      { texto: 'Pés afastados demais: atrapalha o movimento rápido.', fonte: 'AIBA 35' },
      { texto: 'Pés estreitos demais: atrapalha o equilíbrio.', fonte: 'AIBA 35' },
      { texto: 'Os dois calcanhares no chão: atrapalha a fluidez do movimento.', fonte: 'AIBA 35' },
      { texto: 'Ficar ereto: alvo maior para o adversário.', fonte: 'AIBA 35' },
      { texto: 'Queixo levantado: mais chance de ser atingido no queixo.', fonte: 'AIBA 35' },
    ],
    exercicios: [{ texto: 'Pequenos saltos na guarda, fixando a posição dos pés ao aterrissar.', fonte: 'OST 30' }],
  },
  {
    id: 'passo-normal',
    titulo: 'Passo normal',
    noPrograma: 'Deslocamento com passo normal (приставной шаг)',
    execucao: [
      {
        fonte: 'OST 30–32',
        passos: [
          'Iniciantes aprendem primeiro o passo normal; depois o passo saltado.',
          '"Princípio do passo": 1) os pés ficam sempre afastados; 2) a distância entre eles fica na largura dos ombros: o quanto o pé esquerdo avançou, o direito é puxado até ele, e vice-versa.',
          'Passo à frente: o peso passa um pouco para a perna direita; empurrando com o pé direito, a perna esquerda dá o passo à frente; o pé direito é puxado a mesma distância e o peso vai para a perna esquerda.',
          'Passo atrás: empurrando com o pé esquerdo, o passo atrás é dado com a perna direita; o pé esquerdo é puxado a mesma distância e o peso vai para a perna direita.',
          'Cada passo tem duas fases: 1) o peso vai para o pé de apoio, que empurra em qualquer direção (à frente, atrás, esquerda, direita, em círculo); 2) o peso vai para o outro pé, que empurra na direção dada.',
          'Os deslocamentos são feitos na ponta dos pés (parte da frente do pé); o centro de massa quase não sobe nem desce.',
        ],
      },
      {
        fonte: 'AIBA 36–39',
        passos: [
          'Regra geral: o pé mais próximo da direção do movimento sai primeiro.',
          'À frente: levantar levemente o pé da frente; empurrar o corpo para a frente com o pé de trás; quando a ponta do pé da frente toca o chão, deslizar o pé de trás para a frente.',
          'Atrás: levantar levemente o pé de trás; empurrar o corpo para trás com o pé da frente; quando a parte da frente do pé de trás toca o chão, deslizar o pé da frente para trás.',
          'À esquerda (guarda esquerda): levantar levemente o pé da frente; empurrar o corpo para a esquerda com o pé de trás; quando a ponta do pé da frente toca o chão, o pé de trás acompanha.',
          'À direita (guarda esquerda): levantar levemente o pé de trás; empurrar o corpo para a direita com o pé da frente; quando a ponta do pé de trás toca o chão, o pé da frente acompanha.',
          'Em todos: pés na largura dos ombros e peso nas duas pernas.',
        ],
      },
    ],
    erros: [
      { texto: 'As pernas se cruzam, se aproximam demais ou ficam na mesma linha.', fonte: 'OST 31' },
      { texto: 'Guarda com os pés estreitos ou largos demais.', fonte: 'AIBA 36' },
      { texto: 'Mover-se com o pé chapado no chão.', fonte: 'AIBA 36' },
      { texto: 'Mover-se sobre os calcanhares.', fonte: 'AIBA 36' },
      { texto: 'Peso mal distribuído entre as duas pernas.', fonte: 'AIBA 36' },
    ],
    exercicios: [
      {
        texto:
          'Passos múltiplos (dois, três e quatro passos) com os exercícios "nos cantos", "no quadrado" e "em círculo". Objetivo: aprender a passar o peso de uma perna para a outra, empurrando com o pé de apoio em qualquer direção. Ver a ficha "Deslocamentos: cantos, quadrado e círculo".',
        fonte: 'OST 31',
      },
    ],
  },
  {
    id: 'deslocamentos',
    titulo: 'Deslocamentos: cantos, quadrado e círculo',
    noPrograma: 'Deslocamentos em várias direções; deslocamento no ringue',
    execucao: [
      {
        fonte: 'OST 31',
        passos: [
          '"Nos cantos" para a esquerda (à frente-atrás-esquerda-direita): 1) o peso vai para a perna direita, que empurra, e a esquerda dá o passo à frente; o peso vai para a esquerda. 2) Empurrando com o pé esquerdo, a perna direita dá o passo atrás; o peso vai para a direita. 3) Empurrando com o pé direito, passo à esquerda; o peso vai para a esquerda. 4) Empurrando com o pé esquerdo, passo à direita; o peso vai para a direita. Para a direita, o mesmo no sentido contrário.',
          '"No quadrado" para a esquerda: 1) peso na perna direita; empurrando, a perna esquerda dá o passo à frente e o peso fica na direita. 2) Empurrando com a direita, a perna esquerda dá o passo à esquerda; o peso vai para a esquerda. 3) Empurrando com o pé esquerdo, a perna direita dá o passo atrás; o peso fica na esquerda. 4) Empurrando com o pé esquerdo, a perna direita dá o passo à direita; o peso vai para a direita. Para a direita, o mesmo no sentido contrário.',
          '"Em círculo" para a esquerda: empurrar com o pé direito e dar o passo à esquerda com a perna esquerda; o peso fica na perna direita; empurrar de novo com o pé direito. Para a direita, o mesmo empurrando com o pé esquerdo.',
          'Ensinar primeiro em linha, depois em duplas. Esses exercícios dão as primeiras noções de "ler" o parceiro e a distância.',
        ],
      },
    ],
    erros: [{ texto: 'Em todos os deslocamentos, as pernas não se cruzam, não se aproximam demais e não ficam na mesma linha.', fonte: 'OST 31' }],
    exercicios: [],
  },
  {
    id: 'distancia',
    titulo: 'Distância de combate',
    noPrograma: 'Distância de combate (боевая дистанция)',
    execucao: [
      {
        fonte: 'AIBA 71',
        passos: [
          'Distância longa: o boxeador não alcança o adversário sem dar passo à frente; para golpear, precisa avançar. Usam-se sobretudo os retos.',
          'Distância média: alcança o adversário sem avançar. Usam-se retos sem estender todo o braço, ou golpes laterais.',
          'Distância curta: as luvas quase se tocam. Só cabem golpes curtos, como laterais curtos e golpes por baixo.',
        ],
      },
    ],
    erros: [],
    exercicios: [
      {
        texto: 'Os deslocamentos "nos cantos", "no quadrado" e "em círculo", feitos em duplas, dão as primeiras noções de "ler" o parceiro e a distância.',
        fonte: 'OST 31',
      },
      {
        texto: 'Nas duas fileiras, os dois tentam manter a distância: quando o nº 1 ataca, o parceiro dá um passo atrás, e vice-versa.',
        fonte: 'OST 32',
      },
    ],
    semFonte: 'As fontes não trazem um exercício próprio para o "estudo da distância" da semana 1.',
  },
  {
    id: 'passo-saltado',
    titulo: 'Passo saltado',
    noPrograma: 'Passo saltado, de vaivém (челночный шаг)',
    execucao: [
      {
        fonte: 'OST 30, 32',
        passos: [
          'Os dois tipos principais de deslocamento são o passo normal e o salto. Iniciantes aprendem primeiro o passo normal; depois, os deslocamentos com salto.',
          'Nas duas fileiras, as ações de ataque e defesa são feitas com salto ou com passo normal.',
        ],
      },
    ],
    erros: [],
    exercicios: [
      {
        texto:
          'Exercício preparatório para os dois retos seguidos, feito com passo saltado: ao passo saltado comum, juntar o giro do tronco, sem golpear. Na 1ª fase (indo à frente), o tronco gira em torno do eixo do lado direito, peso na perna direita; na 2ª fase (no salto seguinte), gira em torno do eixo do lado esquerdo, peso ainda na direita. Cabeça e ombros ficam no lugar; pés paralelos.',
        fonte: 'OST 65',
      },
      { texto: 'Salto para trás (defesa): os dois pés saem juntos, ao mesmo tempo, e o boxeador aterrissa em guarda.', fonte: 'AIBA 68' },
    ],
    semFonte: 'Nenhuma das fontes descreve passo a passo a mecânica do passo saltado de vaivém.',
  },
  {
    id: 'reto-esquerda-cabeca',
    titulo: 'Reto de esquerda à cabeça (jab)',
    noPrograma: 'Reto de esquerda à cabeça',
    execucao: [
      {
        fonte: 'OST 32–33',
        passos: [
          'Antes do movimento, o peso vai para a perna direita.',
          'Empurrando com força com o pé direito, lançar a mão esquerda ao alvo e girar o tronco ao mesmo tempo.',
          'A perna esquerda freia o movimento à frente: quando o pé toca o chão, empurrar com força para trás e sair da distância. A mão volta pela mesma trajetória.',
        ],
        nota: 'Ostyanov descreve os golpes com salto ou passo normal [OST 30]; o programa russo só introduz o passo saltado na semana 10.',
      },
      {
        fonte: 'AIBA 42',
        passos: [
          'Da guarda.',
          'Mirar o queixo do adversário com os nós dos dedos da mão da frente.',
          'Passar o peso da perna de trás para a perna da frente.',
          'Girar o corpo para o lado de trás.',
          'Queixo baixo.',
          'Estender o braço da frente reto até o alvo, nós dos dedos para cima e palma para baixo.',
          'Depois do impacto, recolher o braço rápido pelo mesmo caminho.',
          'Voltar à guarda.',
        ],
      },
    ],
    erros: [
      { texto: 'O golpe sai só da extensão do cotovelo, sem o giro do tronco para a direita em torno do eixo vertical.', fonte: 'OST 33' },
      { texto: 'A trajetória do punho não é reta: desvia para baixo, para a esquerda ou para a direita.', fonte: 'OST 33' },
      { texto: 'No impacto, punho e pulso não ficam firmes, e o golpe vira um "tapa".', fonte: 'OST 33' },
      { texto: 'Parar (pausa) depois que o golpe chega ao alvo.', fonte: 'OST 33' },
    ],
    exercicios: [
      {
        texto: 'Ordem de ensino: parado → com passo à frente → com passo atrás e passos laterais. Só depois de dominar dois golpes, parado e em movimento, combiná-los.',
        fonte: 'AIBA 40–41',
      },
    ],
    tarefas: tarefas([1, 2, 3]),
  },
  {
    id: 'reto-esquerda-tronco',
    titulo: 'Reto de esquerda ao tronco',
    noPrograma: 'Reto de esquerda ao tronco',
    execucao: [
      {
        fonte: 'AIBA 44',
        passos: [
          'Da guarda.',
          'Flexionar os joelhos para deixar o ombro da frente na linha do alvo no tronco do adversário.',
          'Olhos no alvo.',
          'O peso vai para a perna da frente.',
          'Girar levemente quadril e ombro para o lado da frente.',
          'O braço da frente se estende reto até o alvo, nós dos dedos para cima e palma para baixo.',
          'O queixo fica protegido pelo ombro da frente e pela mão de trás alta.',
          'Depois do impacto, recolher o braço rápido pelo mesmo caminho.',
          'Voltar à guarda.',
        ],
      },
      {
        fonte: 'OST 64',
        passos: ['Na tarefa 4, Ostyanov descreve o ataque inclinando-se para a direita, joelhos flexionados, mão direita junto ao queixo.'],
      },
    ],
    erros: [],
    exercicios: [],
    tarefas: tarefas([4, 5, 6]),
    divergencias: [
      'Defesa: o programa russo, na semana 4, ensina a defesa contra este golpe aparando com o cotovelo DIREITO [RUS 73]. Ostyanov (tarefa 4) usa o cotovelo esquerdo [OST 61, 64]. Vale o programa russo.',
    ],
  },
  {
    id: 'reto-direita-cabeca',
    titulo: 'Reto de direita à cabeça',
    noPrograma: 'Reto de direita à cabeça',
    execucao: [
      {
        fonte: 'OST 33–34',
        passos: [
          'Fase preparatória: o peso vai para a perna direita.',
          'Empurrando com força com o pé direito e saltando à frente, lançar a mão direita ao alvo girando o tronco em torno do eixo pé direito – quadril direito – ombro direito. A mão vai pelo caminho mais curto (em linha reta), torcendo punho e antebraço para não estender demais o cotovelo.',
          'A aterrissagem do salto acontece antes do instante em que a mão atinge o alvo. No impacto, o punho está virado (palma para baixo).',
        ],
      },
      {
        fonte: 'AIBA 43',
        passos: [
          'Da guarda.',
          'Mirar o queixo do adversário com os nós dos dedos. (O manual escreve "da mão da frente" neste passo, provavelmente um erro do texto.)',
          'O peso vai para a perna da frente.',
          'Girar o corpo para o lado da frente.',
          'Mão da frente alta protegendo a cabeça e cotovelo protegendo o corpo.',
          'Estender o braço de trás reto até o alvo, nós dos dedos para cima e palma para baixo.',
          'Depois do impacto, recolher o braço rápido pelo mesmo caminho.',
          'Voltar à guarda.',
        ],
      },
    ],
    erros: [
      { texto: 'Peso na perna da frente antes do golpe.', fonte: 'OST 34' },
      { texto: 'O giro do tronco começa antes do movimento da mão: deixa o boxeador vulnerável e o corpo não entra todo no golpe.', fonte: 'OST 34' },
      { texto: 'Golpe só com o peso da cintura escapular.', fonte: 'OST 34' },
      { texto: 'Inclinar o tronco antes da hora.', fonte: 'OST 34' },
      { texto: 'Ficar parado na distância depois do golpe.', fonte: 'OST 34' },
    ],
    exercicios: [],
    tarefas: tarefas([7, 8], 'Ostyanov: o contra-golpe de encontro em resposta ao reto de direita à cabeça não é dado a iniciantes, porque a defesa nessa tarefa não é confiável [OST 65].'),
  },
  {
    id: 'reto-direita-tronco',
    titulo: 'Reto de direita ao tronco',
    noPrograma: 'Reto de direita ao tronco',
    execucao: [
      {
        fonte: 'OST 34–35',
        passos: [
          'Variante 1: saltando à frente, simular um jab à cabeça, com o peso na perna direita. Com novo impulso do pé direito e um afundo largo à frente com a perna esquerda, a mão direita vai ao alvo pelo caminho mais curto, de cima para baixo. Uma inclinação à frente aumenta a velocidade; o centro de massa desce. Empurrando com força para trás com o pé da frente, sair da distância.',
          'Variante 2 (sem simular com a esquerda): o peso vai primeiro para a perna direita. Empurrando com força com o pé direito e fazendo o afundo com a esquerda, a mão vai ao alvo, o peso passa para a perna esquerda e o centro de massa desce. Empurrando com o pé esquerdo, sair da distância.',
        ],
      },
      {
        fonte: 'AIBA 45',
        passos: [
          'Da guarda.',
          'Flexionar os joelhos para deixar o ombro da frente na linha do alvo no tronco do adversário.',
          'Queixo baixo.',
          'Braço da frente alto e firme protegendo a cabeça.',
          'Olhos no alvo.',
          'O peso vai para a perna da frente.',
          'Girar o corpo para o lado da frente.',
          'O braço se estende reto até o alvo, nós dos dedos para cima e palma para baixo. (O manual escreve "braço da frente" neste passo, provavelmente um erro do texto.)',
          'Depois do impacto, recolher o braço rápido pelo mesmo caminho.',
          'Voltar à guarda.',
        ],
      },
    ],
    erros: [
      { texto: 'O movimento da mão atrasa em relação ao avanço do corpo.', fonte: 'OST 35' },
      { texto: 'Centro de massa alto demais.', fonte: 'OST 35' },
      { texto: 'A mão desce antes do golpe.', fonte: 'OST 35' },
      { texto: 'Pernas, mãos e tronco fora de sincronia, o que quebra a força.', fonte: 'OST 35' },
      { texto: 'Pausa entre a simulação e o golpe principal.', fonte: 'OST 35' },
    ],
    exercicios: [],
    tarefas: tarefas([9, 10, 11]),
  },
  {
    id: 'duplo-esquerda',
    titulo: 'Duplo reto de esquerda',
    noPrograma: 'Duplo reto esquerda-esquerda à cabeça; duplos de esquerda cabeça-tronco e tronco-cabeça',
    execucao: [],
    erros: [],
    exercicios: [],
    semFonte:
      'Ostyanov e a AIBA não descrevem o duplo de esquerda isolado. Ostyanov só o descreve dentro da série esquerda-esquerda-direita (pausa depois do 1º golpe; o 2º e o 3º juntos) [OST 41]. Use a ficha do reto de esquerda para a execução de cada golpe.',
  },
  {
    id: 'um-dois',
    titulo: 'Dois retos à cabeça (esquerda-direita)',
    noPrograma: 'Duplo reto esquerda-direita (1-2) à cabeça',
    execucao: [
      {
        fonte: 'OST 38',
        passos: [
          'O peso vai para a perna direita. Impulso forte com esse pé e salto, lançando ao mesmo tempo o jab à cabeça. O tronco gira para a direita; o peso fica no pé direito.',
          'Novo impulso com o pé direito, segundo salto e reto de direita ao mesmo tempo. O tronco gira para a esquerda em torno do eixo ombro direito – quadril direito – pé direito. O quadril gira bruscamente meia volta (cerca de 30°) de um lado para o outro.',
          'No fim do segundo golpe, o ombro direito avança um pouco e o peso vai para a perna esquerda, que funciona como "freio".',
          'As mãos alternam no alvo; a pausa entre os golpes é mínima. Logo depois do segundo golpe, sair da distância.',
        ],
        nota: 'Ostyanov descreve e recomenda os dois retos com passo saltado [OST 65]. No programa russo, o passo saltado entra na semana 10 e o 1-2 na semana 11, cujos exercícios citam o passo normal; o programa não diz com qual passo estudar o 1-2 [RUS 74].',
      },
      {
        fonte: 'AIBA 69',
        passos: [
          'Ensinar primeiro parado, depois com deslocamento, sem parceiro. Atenção ao giro do quadril e dos ombros entre os movimentos e à guarda correta.',
        ],
      },
    ],
    erros: [],
    exercicios: [
      {
        texto:
          'Ostyanov: a técnica dos golpes isolados é diferente da dos dois golpes seguidos; para não fixar o hábito errado, estudar os dois retos com passo saltado. Primeiro o exercício preparatório (giro do tronco no passo saltado, sem golpear: ver a ficha "Passo saltado"); depois os dois retos sem parceiro, diante do espelho: no passo saltado, reto de esquerda na 1ª fase e reto de direita na 2ª; o tronco gira o mais rápido possível, as mãos vão em linha reta ao alvo, pausa mínima.',
        fonte: 'OST 65',
      },
    ],
    tarefas: tarefas([12, 13]),
  },
  {
    id: 'duplo-cabeca-tronco',
    titulo: 'Dois retos cabeça-tronco e tronco-cabeça',
    noPrograma: 'Duplos esquerda à cabeça + direita ao tronco e esquerda ao tronco + direita à cabeça',
    execucao: [
      {
        fonte: 'OST 38',
        passos: [
          'Esquerda à cabeça – direita ao tronco (com salto e afundo): 1) o peso vai para a perna direita; impulso forte e salto à frente com o jab ao alvo; o peso fica no pé direito. 2) Novo impulso com o pé direito e afundo à frente com a esquerda, lançando o reto de direita ao tronco; o centro de massa se aproxima do apoio. 3) No contato da direita, o peso vai para a perna esquerda, que empurra o chão para sair da distância. Pausa mínima entre os golpes.',
        ],
      },
      {
        fonte: 'OST 39',
        passos: [
          'Esquerda ao tronco – direita à cabeça, variante 1: 1) saltando à frente e inclinando o tronco para a frente e para a direita, reto de esquerda ao tronco; peso no pé direito. 2) Empurrando com o pé direito e endireitando o tronco, reto de direita de baixo para cima à cabeça. 3) No contato, o peso vai para o pé esquerdo, da frente; empurrando com ele, sair da distância.',
          'Variante 2: como a 1, mas os golpes acompanham giros fortes do quadril: no primeiro golpe, o calcanhar esquerdo e o glúteo esquerdo giram para a frente (em direção ao adversário), com agachamento; no segundo, o quadril gira para a esquerda e o boxeador se levanta.',
        ],
      },
      {
        fonte: 'AIBA 69',
        passos: ['Exemplo de combinação de dois golpes: reto da frente ao tronco – reto de trás à cabeça.'],
      },
    ],
    erros: [
      { texto: 'Inclinação e agachamento insuficientes no primeiro golpe ao tronco.', fonte: 'OST 39' },
      { texto: 'O peso vai para a esquerda no primeiro golpe.', fonte: 'OST 39' },
      { texto: 'Levantar da inclinação antes da hora no segundo golpe (reto de direita à cabeça).', fonte: 'OST 39' },
    ],
    exercicios: [],
    tarefas: tarefas([14, 15, 16, 17, 18]),
  },
  {
    id: 'defesa-palma',
    titulo: 'Defesa: aparar com a palma',
    noPrograma: 'Defesa aparando com a palma direita (подставка правой ладони)',
    execucao: [
      {
        fonte: 'OST 61',
        passos: [
          'Usada contra golpes à cabeça. O lado de dentro da luva direita fica virado para o golpe.',
          'No encontro com a luva do golpe, a palma avança um pouco em direção a ele. O golpe é recebido na base da palma e desviado um pouco para a esquerda.',
          'No impacto, os músculos do antebraço e do punho ficam tensos e o peso vai para a perna direita (de trás). Assim o golpe do adversário perde força.',
          'Serve contra qualquer golpe de encontro da mão esquerda.',
        ],
      },
      {
        fonte: 'AIBA 58',
        passos: [
          'Da guarda.',
          'Abrir a palma da mão de trás e levá-la à frente, logo diante do queixo, para "pegar" o golpe.',
          'Braço de trás firme, para a luva não ser empurrada contra o rosto.',
          'Pegar o golpe do adversário.',
          'Voltar à guarda.',
          'Defende: reto da frente à cabeça; golpes por baixo à cabeça.',
        ],
      },
    ],
    erros: [],
    exercicios: [{ texto: 'Nas fases iniciais, defender o jab aparando com a palma direita e contra-atacar com a mão esquerda.', fonte: 'OST 59' }],
  },
  {
    id: 'defesa-cotovelo',
    titulo: 'Defesa: bloqueio com o cotovelo',
    noPrograma: 'Defesa aparando com o cotovelo (подставка локтя)',
    execucao: [
      {
        fonte: 'OST 61',
        passos: [
          'Usada sobretudo contra golpes ao tronco: retos na distância longa, golpes por baixo na média e na curta.',
          'Contra retos ao tronco: no momento da defesa, o golpe bate na dobra entre o braço e o antebraço; o boxeador gira um pouco o tronco para a esquerda e passa o peso para a perna direita, como se "empurrasse o golpe para o lado" da linha de ataque.',
        ],
      },
      {
        fonte: 'AIBA 60',
        passos: [
          'Da guarda.',
          'Girar o corpo para o lado escolhido: para o lado de trás, para bloquear com o cotovelo da frente; para o lado da frente, para bloquear com o cotovelo de trás.',
          'Bloquear o golpe com o antebraço.',
          'Voltar à guarda.',
          'Defende: retos ao tronco (contra o reto de trás ao tronco, usar o cotovelo da frente), laterais e golpes por baixo ao tronco.',
        ],
      },
    ],
    erros: [],
    exercicios: [],
    divergencias: [
      'Ostyanov diz que contra retos ao tronco, de direita ou de esquerda, a defesa é com o cotovelo esquerdo [OST 61]. O programa russo pede, contra o reto de esquerda ao tronco, o cotovelo direito (semana 4), e contra o reto de direita ao tronco, o cotovelo esquerdo (semana 10) [RUS 73–74]. Vale o programa russo.',
    ],
  },
  {
    id: 'defesa-ombro',
    titulo: 'Defesa: bloqueio com o ombro',
    noPrograma: 'Defesa aparando com o ombro esquerdo (подставка левого плеча)',
    execucao: [
      {
        fonte: 'OST 61',
        passos: [
          'Defesa eficaz contra o reto da mão mais forte: ombro esquerdo, reforçado pela palma direita.',
          'Na guarda, o ombro esquerdo já cobre o queixo. Na defesa, o tronco gira da esquerda para a direita, baixando um pouco o peso sobre a perna direita (de trás).',
          'O punho direito encosta no ombro esquerdo, como segurança.',
        ],
      },
      {
        fonte: 'AIBA 61',
        passos: [
          'Da guarda.',
          'Girar o corpo para o lado de trás.',
          'Passar o peso para a perna de trás.',
          'Olhos no adversário.',
          'Queixo baixo, escondido atrás do ombro.',
          'Cotovelo da frente firme junto às costelas e braço de trás alto, perto do queixo.',
          'Bloquear o golpe com o ombro da frente, sem inclinar o tronco à frente.',
          'Voltar à guarda.',
          'Defende: reto de trás à cabeça.',
        ],
      },
    ],
    erros: [],
    exercicios: [
      {
        texto: 'Nas fases iniciais, contra o reto de direita: ombro esquerdo e braço direito, depois contra-ataque com a mão direita. O contra-golpe com a esquerda não é racional, porque parte de uma posição desconfortável e pode fixar o golpe só com a extensão do cotovelo.',
        fonte: 'OST 59–60',
      },
    ],
  },
  {
    id: 'defesa-desvio',
    titulo: 'Defesa: desvio',
    noPrograma: 'Defesa com desvio da palma direita (отбив)',
    execucao: [
      {
        fonte: 'OST 61–62',
        passos: [
          'Eficaz contra retos: tira o golpe do adversário da linha de ataque e abre o contra-ataque. Feito empurrando com a palma o antebraço ou o cotovelo do adversário para o lado da linha até o alvo.',
          'Para dentro: a mão direita vai da direita para a esquerda, em direção ao lado de dentro da guarda do adversário. Para fora: o movimento contrário. Em geral, com a mão oposta à que golpeia, para deixar a outra mão livre para defender ou contra-atacar.',
          'No desvio para dentro, o peso pode ir para a perna esquerda ou direita, conforme a distância, para contra-atacar.',
          'No desvio para fora, o antebraço direito empurra o antebraço do adversário para a direita; empurrando com o pé direito, o peso vai à frente para a perna esquerda; o corpo gira para a direita e a mão esquerda vai à frente para o golpe de encontro. É mais difícil que o desvio para dentro.',
        ],
      },
      {
        fonte: 'AIBA 62',
        passos: [
          'Da guarda.',
          'Girar o corpo levemente para o lado da frente.',
          'Com a borda da mão de trás, desviar a mão da frente do adversário. Não estender o braço nem levar o corpo à frente; depois do desvio, a mão de trás não cruza o rosto.',
          'Voltar à guarda.',
          'Defende: reto da frente à cabeça.',
        ],
      },
    ],
    erros: [],
    exercicios: [],
  },
  {
    id: 'defesa-passos',
    titulo: 'Defesa com as pernas: passo atrás e passos laterais',
    noPrograma: 'Defesa com passo atrás; passos para a direita, a esquerda e para trás',
    execucao: [
      {
        fonte: 'OST 62–63',
        passos: [
          'Recuar permite fugir do golpe saindo do ataque. Pode ser para trás, para a direita, para a esquerda ou para a frente. Depende de pernas móveis e rápidas e do senso de tempo e distância; em geral é combinado com outras defesas.',
          'Passo atrás com a perna direita: da guarda, empurrar com o pé esquerdo e dar o passo atrás com a perna direita; a esquerda recua a mesma distância.',
          'Passo atrás com a perna esquerda: empurrar com o pé esquerdo e levar a perna direita para trás e para a esquerda, até a guarda frontal.',
          'Passo deslizante: como o passo atrás com a direita, mas com um impulso mais forte do pé esquerdo.',
          'À direita: o peso vai para a perna esquerda; empurrando com ela, passo à direita com a perna direita; a esquerda acompanha um pouco menos, para recuperar a posição mais rápido. À esquerda: o mesmo, para o outro lado.',
          'Contra ataque de esquerda, recuar para trás e para a direita; contra ataque de direita, para trás e para a esquerda.',
        ],
      },
      {
        fonte: 'AIBA 68',
        passos: ['Passo atrás: da guarda, dar um passo rápido para trás. Defende contra todos os golpes básicos.'],
      },
    ],
    erros: [],
    exercicios: [
      {
        texto: 'É melhor começar as defesas pelos braços e ombros, combinadas com deslocamentos: por exemplo, o nº 1 ataca com passo à frente e o nº 2 defende aparando e dando passo atrás.',
        fonte: 'OST 60',
      },
    ],
  },
  {
    id: 'esquiva',
    titulo: 'Defesa: esquiva',
    noPrograma: 'Esquiva para a direita (e para os lados) (уклон)',
    execucao: [
      {
        fonte: 'OST 63',
        passos: [
          'A esquiva tira a cabeça da linha do golpe, deixando as mãos livres para contra-atacar e ajudando a chegar à distância de golpe.',
          'Num movimento contínuo, o boxeador gira rápido o tronco da esquerda para a direita (ou o contrário), inclinando-o um pouco para a frente e para baixo.',
        ],
      },
    ],
    erros: [],
    exercicios: [
      { texto: 'Uma esquiva para a direita cria a posição inicial para um golpe por baixo ou um lateral, ao tronco ou à cabeça.', fonte: 'OST 60' },
    ],
    tarefas: tarefas([6]),
  },
  {
    id: 'contra-golpes',
    titulo: 'Contra-golpe de resposta e de encontro',
    noPrograma: 'Contra-golpe de resposta (ответный) e de encontro (встречный)',
    execucao: [
      {
        fonte: 'OST 30, 64',
        passos: [
          'Os golpes têm três formas: ataque, contra-ataque e encontro.',
          'Nas fases iniciais, os golpes são estudados nas formas de ataque e de contra-ataque, junto com as defesas, em duas fileiras.',
          'Resposta: o nº 2 defende e depois responde (tarefas 2, 5, 8, 10, 13, 14, 18). Encontro: o nº 2 golpeia ao mesmo tempo que o ataque do nº 1 (tarefas 3, 6, 16, 17).',
        ],
      },
      {
        fonte: 'AIBA 56',
        passos: ['Depois de dominar a defesa básica, ensinar o contra-ataque: o boxeador defende o golpe do parceiro e responde com um golpe básico.'],
      },
    ],
    erros: [],
    exercicios: [
      {
        texto: 'Escolher a defesa da qual se pode contra-atacar: não defender por defender, mas como meio de passar ao contra-ataque.',
        fonte: 'OST 59',
      },
    ],
    tarefas: tarefas([2, 3, 5, 6, 8, 10, 11, 13, 14, 16, 17, 18]),
  },
  {
    id: 'duas-fileiras',
    titulo: 'Trabalho em duas fileiras',
    noPrograma: 'Exercícios com parceiro de luvas; trabalho preliminar com parceiro',
    execucao: [
      {
        fonte: 'OST 13–14, 32, 64',
        passos: [
          'As primeiras aulas são em duas fileiras, sob o comando do treinador, que ensina disciplina e a terminologia correta. Comandos claros, explicações curtas, com demonstração.',
          'Depois de dominar os deslocamentos, os golpes são estudados em dupla, em duas fileiras: nº 1 (ataca) e nº 2 (contra-ataca). Assim o treinador vê os erros e mostra como corrigir.',
          'Nº 1 ataca; nº 2 defende e contra-ataca; depois trocam. As ações são feitas com salto ou passo normal.',
          'Os dois tentam manter a distância: quando o nº 1 ataca, o parceiro dá um passo atrás, e vice-versa. A distância muda o tempo todo.',
        ],
      },
    ],
    erros: [],
    exercicios: [],
  },
  {
    id: 'combate-condicionado',
    titulo: 'Combate condicionado',
    noPrograma: 'Combate condicionado (условный бой)',
    execucao: [
      {
        fonte: 'RUS 39, 41',
        passos: [
          'Só participam do combate de treino alunos que conhecem bem as regras e já dominam as defesas básicas e a execução correta dos golpes.',
          'Capacete obrigatório em todo combate de treino.',
          'Nada de sparring ou técnica em dupla sem o treinador.',
        ],
      },
    ],
    erros: [],
    exercicios: [],
    semFonte:
      'Nenhuma das fontes descreve como conduzir o combate condicionado (regras, condições, duração). O programa russo só diz em que semanas ele entra e, na semana 13, que é "com golpes simples" [RUS 74–75].',
  },
];

export const ficha = (id: string) => FICHAS.find((f) => f.id === id);

// Quais fichas mostrar em cada semana: escolhido pelo app a partir dos termos
// da coluna "exercícios" e "tarefa" de cada semana [RUS 73–75]. É decisão do
// app (a fonte não liga semanas a fichas) e aparece assim na tela.
const POR_SEMANA: Record<number, string[]> = {
  1: ['guarda', 'passo-normal', 'deslocamentos', 'distancia'],
  2: ['guarda', 'passo-normal', 'deslocamentos', 'reto-esquerda-cabeca', 'defesa-palma', 'defesa-passos', 'duas-fileiras'],
  3: ['passo-normal', 'deslocamentos', 'reto-esquerda-cabeca', 'defesa-palma', 'defesa-passos', 'contra-golpes', 'duas-fileiras'],
  4: ['passo-normal', 'reto-esquerda-cabeca', 'reto-esquerda-tronco', 'defesa-palma', 'defesa-cotovelo', 'defesa-passos', 'esquiva', 'contra-golpes'],
  5: ['passo-normal', 'reto-esquerda-cabeca', 'duplo-esquerda', 'defesa-palma', 'defesa-desvio', 'defesa-passos', 'esquiva', 'contra-golpes', 'duas-fileiras'],
  7: ['reto-esquerda-cabeca', 'reto-esquerda-tronco', 'defesa-palma', 'defesa-passos', 'esquiva', 'contra-golpes'],
  10: ['passo-normal', 'passo-saltado', 'duplo-esquerda', 'reto-direita-cabeca', 'reto-direita-tronco', 'defesa-ombro', 'defesa-palma', 'defesa-cotovelo', 'defesa-passos', 'contra-golpes', 'duas-fileiras'],
  11: ['passo-normal', 'duplo-esquerda', 'um-dois', 'reto-direita-cabeca', 'defesa-ombro', 'defesa-palma', 'defesa-passos', 'contra-golpes', 'duas-fileiras', 'combate-condicionado'],
  13: ['passo-normal', 'reto-esquerda-cabeca', 'reto-esquerda-tronco', 'um-dois', 'duplo-cabeca-tronco', 'defesa-palma', 'defesa-ombro', 'defesa-desvio', 'defesa-passos', 'contra-golpes', 'combate-condicionado'],
  14: ['passo-normal', 'deslocamentos', 'reto-esquerda-cabeca', 'defesa-palma', 'defesa-passos', 'contra-golpes', 'duas-fileiras'],
  17: ['passo-normal', 'reto-esquerda-cabeca', 'reto-esquerda-tronco', 'defesa-palma', 'defesa-desvio'],
  18: ['passo-normal', 'passo-saltado', 'duplo-cabeca-tronco', 'um-dois', 'reto-direita-cabeca', 'defesa-palma', 'defesa-cotovelo', 'defesa-ombro', 'contra-golpes', 'duas-fileiras', 'combate-condicionado'],
};

// Semanas que repetem outra ("= sem. N") usam as fichas da semana N; a semana
// 6 (repetição do material) usa as fichas das semanas 1 a 5.
const REPETE: Record<number, number[]> = { 6: [1, 2, 3, 4, 5], 8: [4], 9: [5], 12: [3], 15: [13], 16: [7] };

export function fichasDaSemana(numero: number): Ficha[] {
  const ids = REPETE[numero] ? REPETE[numero]!.flatMap((n) => POR_SEMANA[n] ?? []) : (POR_SEMANA[numero] ?? []);
  return [...new Set(ids)].map((id) => ficha(id)!).filter(Boolean);
}

export function semanasDaFicha(id: string): number[] {
  const out: number[] = [];
  for (let n = 1; n <= 18; n++) if (fichasDaSemana(n).some((f) => f.id === id)) out.push(n);
  return out;
}
