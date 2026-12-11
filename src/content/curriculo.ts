import type { AulaModelo, Bloco, ItemChecklist, Modulo, ModuloId, Tipo } from './types';

// Base: escola russa (RUS, OST). A ordem das aulas segue o plano semanal do
// 1º ano russo [RUS 73–80]; a estrutura e as proporções da sessão seguem o
// programa russo [RUS 24–25, 35–36]. AIBA e CUB entram só como complemento,
// onde a base não detalha (listas de erros, ficha de avaliação, variações).

// ---------------------------------------------------------------------------
// Proporções do 1º ano no programa russo [RUS 24–25]. A psicológica (1–4%)
// atravessa a aula e não vira bloco.
// ---------------------------------------------------------------------------

export type Proporcao = { tipos: Tipo[]; rotulo: string; min: number; max: number };

export const PROPORCOES_RUS: Proporcao[] = [
  { tipos: ['fisica-geral'], rotulo: 'Física geral', min: 32, max: 35 },
  { tipos: ['fisica-especial'], rotulo: 'Física especial', min: 10, max: 14 },
  // técnica 36–42% + tática 1–4%
  { tipos: ['tecnica', 'tatica'], rotulo: 'Técnica e tática', min: 37, max: 46 },
  { tipos: ['teorica'], rotulo: 'Teórica', min: 3, max: 4 },
];

export const VOLUME_RUS = {
  texto: '1º ano: 4 aulas por semana, 269 min no total (cerca de 67 min por aula), teto de 2 h por aula',
  fonte: 'RUS 25, 29, 60–61',
};

// ---------------------------------------------------------------------------
// Módulo 0 — Preparação (adultos). Sem ficha de aluno no app: é uma lista que
// o professor confere uma vez antes de abrir a turma.
// ---------------------------------------------------------------------------

export const CHECKLIST_M0: ItemChecklist[] = [
  {
    id: 'exame',
    texto: 'Cada aluno trouxe exame ou atestado médico antes do primeiro treino',
    fonte: 'RUS 39; CUB 97',
  },
  {
    id: 'lotacao',
    texto: 'No máximo 25 pessoas na sala',
    fonte: 'RUS 39',
  },
  {
    id: 'regras',
    texto: 'Regras combinadas com a turma: nada de técnica em dupla ou sparring sem o professor',
    fonte: 'RUS 41',
  },
  {
    id: 'ficha',
    texto: 'Tenho de cada aluno o contato de emergência e as lesões ou doenças atuais e anteriores',
    fonte: 'AIBA 29–30',
  },
  {
    id: 'equipamento',
    texto: 'Bandagens, protetor bucal e luvas de 12 a 16 oz para todos',
    fonte: 'CUB 69; AIBA 30',
  },
  {
    id: 'kit',
    texto: 'Kit de primeiros socorros na sala',
    fonte: 'CUB 69',
  },
];

// Lembretes que valem para toda aula, mostrados no plano.
export const LEMBRETES_DE_SALA = [
  { texto: 'Trabalho em dupla só com você olhando', fonte: 'RUS 41' },
  { texto: 'Manopla não substitui o trabalho em dupla com luvas; manopla mal posicionada desorienta a distância', fonte: 'RUS 58–59' },
  { texto: 'Explicar pouco; demonstrar o gesto inteiro, as partes, o inteiro', fonte: 'OST 13–14' },
  { texto: 'Vendagem correta e punho reto desde o aquecimento', fonte: 'CUB 16, 79' },
];

// ---------------------------------------------------------------------------
// Partes comuns da aula. Estrutura: preparatória, principal, final [RUS 35–36].
// ---------------------------------------------------------------------------

export const PREPARATORIA: Bloco[] = [
  {
    id: 'abertura',
    titulo: 'Formação e objetivo do dia',
    parte: 'preparatoria',
    tipo: 'teorica',
    min: 1,
    como: 'Turma em linha. Lembre em uma frase o que foi feito na aula anterior e diga o objetivo de hoje.',
    fonte: 'RUS 24–25 (teórica); CUB 85',
  },
  {
    id: 'aquecimento-geral',
    titulo: 'Aquecimento geral',
    parte: 'preparatoria',
    tipo: 'fisica-geral',
    min: 8,
    como: 'Das extremidades para o centro: dedos, punhos, cotovelos e ombros; depois tornozelos, joelhos e quadril; por fim abdômen e costas.',
    dicas: ['Movimentos amplos e sem pressa', 'Aqueça bem as mãos antes de vendar'],
    fonte: 'RUS 35–36; CUB 79',
  },
  {
    id: 'corda',
    titulo: 'Corda',
    parte: 'preparatoria',
    tipo: 'fisica-especial',
    rounds: { n: 3, trabalho: 150, descanso: 30 },
    como: 'Pular corda leve, na ponta dos pés. A corda entra em toda aula, de 5 a 15 min.',
    dicas: ['Ombros soltos', 'Respiração solta'],
    fonte: 'RUS 54 (rounds: síntese)',
  },
  {
    id: 'aquecimento-especifico',
    titulo: 'Aquecimento específico',
    parte: 'preparatoria',
    tipo: 'tecnica',
    min: 6,
    como: 'Sombra leve só com o que a turma já domina, em guarda e com passos.',
    fonte: 'RUS 35–36; AIBA 32',
  },
];

// Preparação física geral: um terço do volume no 1º ano russo. Peso corporal;
// exercícios com peso no máximo 1/3 dos sem peso, sempre seguidos de velocidade sem carga.
export const FISICA_GERAL: Bloco = {
  id: 'fisica-geral',
  titulo: 'Preparação física geral',
  parte: 'principal',
  tipo: 'fisica-geral',
  rounds: { n: 4, trabalho: 180, descanso: 60 },
  como: 'Circuito com peso corporal: flexões, agachamentos, abdominais e saltos, trocando de exercício a cada round.',
  dicas: ['Técnica antes de velocidade', 'Com peso, só leve e sempre seguido do mesmo gesto sem peso'],
  fonte: 'RUS 24–25, 50; OST 20, 82 (circuito: síntese)',
};

export const FINAL: Bloco[] = [
  {
    id: 'volta-a-calma',
    titulo: 'Volta à calma',
    parte: 'final',
    tipo: 'recuperacao',
    min: 5,
    como: 'Ritmo calmo, alongamento e relaxamento muscular. Tire as bandagens e ponha as mãos na água fria.',
    fonte: 'RUS 36, 99–100; CUB 79',
  },
  {
    id: 'fechamento',
    titulo: 'Perguntas e correções',
    parte: 'final',
    tipo: 'teorica',
    min: 1.5,
    como: 'Uma ou duas perguntas de retorno sobre a aula e uma correção individual para quem precisar.',
    fonte: 'RUS 24–25 (teórica); CUB 85',
  },
];

// Almofada de parede: serve sobretudo ao iniciante, para retos parado e com
// passo à frente [RUS 55–56]. Na falta dela, o saco.
const almofada = (n: number, como: string): Bloco => ({
  id: 'almofada',
  titulo: 'Almofada de parede: retos',
  parte: 'principal',
  tipo: 'tecnica',
  rounds: { n, trabalho: 120, descanso: 60 },
  como,
  dicas: ['Qualidade antes de força', 'A mão volta pelo mesmo caminho'],
  fonte: 'RUS 55–56',
});

// ---------------------------------------------------------------------------
// Módulo 1 — Guarda, passo plano e distância. No plano russo é a semana 1:
// guarda, passos e estudo da distância de combate [RUS 73]. O detalhe da guarda
// e dos deslocamentos vem de Ostyanov [OST 30–32].
// ---------------------------------------------------------------------------

const AULAS_M1: AulaModelo[] = [
  {
    id: 'm1-guarda',
    modulo: 'm1',
    titulo: 'Guarda',
    semanaRus: 'sem. 1',
    objetivo: 'Montar a guarda e mantê-la parada e em pequenos saltos.',
    principal: [
      {
        id: 'm1-guarda-montar',
        titulo: 'Montar a guarda',
        parte: 'principal',
        tipo: 'tecnica',
        min: 8,
        como: 'Da posição de pé: girar o pé de trás 90–120°, deixá-lo paralelo ao da frente e dar meio passo atrás. Fixar os pés com pequenos saltos.',
        dicas: [
          'Mão da frente na altura dos olhos, cotovelo 5–7 cm à frente do abdômen',
          'Punho de trás no queixo, ombro da frente tocando o queixo',
          'Ombros soltos, peso dividido igualmente',
        ],
        fonte: 'OST 30; RUS 73',
      },
      {
        id: 'm1-guarda-conferir',
        titulo: 'Conferir a guarda em duplas',
        parte: 'principal',
        tipo: 'tecnica',
        min: 6,
        como: 'Um monta a guarda e o outro confere pela lista de erros. Troca a cada minuto.',
        dicas: ['Calcanhar de trás um pouco elevado', 'Cotovelo de trás junto às costelas, punho reto'],
        fonte: 'OST 30; AIBA 34–36',
      },
      {
        id: 'm1-guarda-movimento',
        titulo: 'Guarda em movimento',
        parte: 'principal',
        tipo: 'tecnica',
        rounds: { n: 3, trabalho: 120, descanso: 60 },
        como: 'Pequenos saltos e mudanças de apoio sem desmontar a guarda. Ao seu sinal, todos congelam e você confere.',
        fonte: 'OST 30 (congelar: síntese)',
      },
    ],
  },
  {
    id: 'm1-passo',
    modulo: 'm1',
    titulo: 'Passo plano',
    semanaRus: 'sem. 1',
    objetivo: 'Andar em guarda para frente, para trás e para os lados sem cruzar nem juntar os pés.',
    principal: [
      {
        id: 'm1-passo-frente',
        titulo: 'Passo à frente e atrás',
        parte: 'principal',
        tipo: 'tecnica',
        min: 7,
        como: 'Em linha, passo plano à frente e atrás. O quanto um pé avança, o outro acompanha; o pé mais próximo da direção sai primeiro.',
        dicas: ['Pés sempre na largura dos ombros', 'Sem andar sobre os calcanhares'],
        fonte: 'OST 30; AIBA 36–39',
      },
      {
        id: 'm1-passo-lados',
        titulo: 'Passos laterais',
        parte: 'principal',
        tipo: 'tecnica',
        min: 7,
        como: 'Para a esquerda sai o pé esquerdo, para a direita sai o direito. Depois, as 4 direções ao seu comando.',
        dicas: ['Pés nunca se cruzam, se juntam ou ficam na mesma linha', 'Cabeça na mesma altura do começo ao fim'],
        fonte: 'OST 31–32; AIBA 36–39',
      },
      {
        id: 'm1-passo-sombra',
        titulo: 'Sombra com passos',
        parte: 'principal',
        tipo: 'tecnica',
        rounds: { n: 3, trabalho: 120, descanso: 60 },
        como: 'Sombra livre só com passos e guarda. Você corrige um aluno por vez.',
        fonte: 'OST 30–32 (sombra: síntese)',
      },
    ],
  },
  {
    id: 'm1-deslocamentos',
    modulo: 'm1',
    titulo: 'Deslocamentos: cantos, quadrado e círculo',
    semanaRus: 'sem. 1',
    objetivo: 'Usar o passo plano em trajetos, primeiro em linha e depois em duplas.',
    principal: [
      {
        id: 'm1-desloc-figuras',
        titulo: 'Cantos, quadrado e círculo',
        parte: 'principal',
        tipo: 'tecnica',
        min: 14,
        como: 'Em linha: deslocamento "nos cantos" (Fig. 7), "no quadrado" (Fig. 8) e "em círculo" (Fig. 9).',
        dicas: ['Guarda montada o tempo todo', 'Sem sobe e desce do corpo'],
        fonte: 'OST 31',
      },
      {
        id: 'm1-desloc-duplas',
        titulo: 'Os mesmos trajetos em duplas',
        parte: 'principal',
        tipo: 'tecnica',
        rounds: { n: 3, trabalho: 120, descanso: 60 },
        como: 'Um conduz o trajeto e o outro acompanha de frente, em guarda. Troca a cada round.',
        fonte: 'OST 31',
      },
    ],
  },
  {
    id: 'm1-distancia',
    modulo: 'm1',
    titulo: 'Distância de combate',
    semanaRus: 'sem. 1',
    objetivo: 'Reconhecer a distância de combate e mantê-la em movimento.',
    principal: [
      {
        id: 'm1-dist-estudo',
        titulo: 'Estudo da distância',
        parte: 'principal',
        tipo: 'tecnica',
        min: 8,
        como: 'Em duplas, parados: onde começa a distância de golpe, o que é longe e o que é perto demais. Mostre a postura na distância longa e na média.',
        fonte: 'RUS 73; CUB 18',
      },
      {
        id: 'm1-dist-manter',
        titulo: 'Manter a distância',
        parte: 'principal',
        tipo: 'tatica',
        rounds: { n: 5, trabalho: 120, descanso: 45 },
        como: 'Em duplas: um avança, recua e vai para os lados; o outro mantém sempre a mesma distância. Troca a cada round.',
        dicas: ['Mesma distância do começo ao fim', 'Sem fugir: recuar o tempo todo não vale'],
        fonte: 'OST 31–32; CUB 16, 23',
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// Módulo 2 — Retos à cabeça, defesas e contra-ataques. Ordem do plano russo do
// 1º ano: jab com a defesa de palma na mesma semana (sem. 2), contra-ataques
// (sem. 3), esquiva à direita (sem. 4), jab duplo (sem. 5), direto com
// bloqueio de ombro (sem. 10) e jab-direto (sem. 11) [RUS 73–74].
// Os golpes ao corpo e o passo saltado, também das sem. 4 e 10, ficam para o
// Módulo 3, como nas Seções I e II russas [RUS 16–17].
// ---------------------------------------------------------------------------

const AULAS_M2: AulaModelo[] = [
  {
    id: 'm2-jab',
    modulo: 'm2',
    titulo: 'Jab e defesa de palma',
    semanaRus: 'sem. 2',
    objetivo: 'Jab à cabeça e, na mesma aula, a defesa contra ele: aparar com a palma e passo atrás.',
    principal: [
      {
        id: 'm2-jab-ensino',
        titulo: 'Jab: parado → com passos',
        parte: 'principal',
        tipo: 'tecnica',
        min: 10,
        como: 'Demonstre o jab inteiro, depois as partes, depois inteiro de novo. Turma em linha: jab parado, depois com passo à frente e atrás.',
        dicas: ['Gira o punho no fim do golpe', 'A mão volta rápido e pelo mesmo caminho', 'Queixo baixo, ombro protegendo'],
        fonte: 'RUS 73; OST 13–14; AIBA 41',
      },
      {
        id: 'm2-jab-palma',
        titulo: 'Defesa: palma + passo atrás',
        parte: 'principal',
        tipo: 'tecnica',
        min: 8,
        como: 'Duas fileiras: o nº 1 lança o jab, o nº 2 apara com a palma da mão de trás e dá passo atrás. Os dois mantêm a distância.',
        dicas: ['Olhos abertos', 'Defende no momento do golpe, nem antes nem depois', 'Volta à guarda'],
        fonte: 'RUS 73; OST 31–32; AIBA 56, 58',
      },
      almofada(2, 'Jab parado e com passo à frente.'),
    ],
  },
  {
    id: 'm2-contra',
    modulo: 'm2',
    titulo: 'Contra-ataques com o jab',
    semanaRus: 'sem. 3',
    objetivo: 'Contra-ataque de riposta (depois da defesa) e de encontro (junto com o ataque).',
    principal: [
      {
        id: 'm2-contra-riposta',
        titulo: 'Riposta',
        parte: 'principal',
        tipo: 'tecnica',
        min: 9,
        como: 'Duas fileiras: o nº 1 ataca com jab, o nº 2 apara com a palma e responde com jab logo depois. Os dois mantêm a distância.',
        dicas: ['Defende, depois responde', 'Volta à guarda'],
        fonte: 'RUS 73; OST 31–32; CUB 17',
      },
      {
        id: 'm2-contra-encontro',
        titulo: 'Encontro',
        parte: 'principal',
        tipo: 'tatica',
        min: 9,
        como: 'Duas fileiras: o nº 2 responde ao jab do nº 1 com o próprio jab, no mesmo tempo do ataque.',
        dicas: ['Mesmo tempo do ataque', 'Cabeça fora da linha do golpe'],
        fonte: 'RUS 73; CUB 17, 21',
      },
      almofada(2, 'Jab parado e com passo à frente, alternando com jab de resposta.'),
    ],
  },
  {
    id: 'm2-esquiva',
    modulo: 'm2',
    titulo: 'Esquiva à direita',
    semanaRus: 'sem. 4',
    objetivo: 'Esquivar o jab para a direita e responder.',
    principal: [
      {
        id: 'm2-esquiva-ensino',
        titulo: 'Esquiva à direita contra o jab',
        parte: 'principal',
        tipo: 'tecnica',
        min: 10,
        como: 'Primeiro em linha, depois em duas fileiras: o nº 1 lança o jab devagar e o nº 2 esquiva para a direita.',
        dicas: ['Os olhos ficam no parceiro', 'Esquiva curta, só o suficiente', 'Volta à guarda'],
        fonte: 'RUS 73; AIBA 56',
      },
      {
        id: 'm2-esquiva-desvio',
        titulo: 'Desvio com a mão de trás',
        parte: 'principal',
        tipo: 'tecnica',
        min: 6,
        como: 'Variação contra o mesmo jab: desvio curto com a mão de trás (parry).',
        fonte: 'AIBA 62',
      },
      {
        id: 'm2-esquiva-resposta',
        titulo: 'Defesa à escolha + resposta',
        parte: 'principal',
        tipo: 'tatica',
        rounds: { n: 3, trabalho: 90, descanso: 45 },
        como: 'Duas fileiras: o nº 2 escolhe palma, desvio ou esquiva e responde com jab. Troca a cada round.',
        fonte: 'RUS 73; OST 31–32',
      },
    ],
  },
  {
    id: 'm2-jab-duplo',
    modulo: 'm2',
    titulo: 'Jab duplo (1-1)',
    semanaRus: 'sem. 5',
    objetivo: 'Primeira combinação: dois jabs seguidos, com a guarda voltando.',
    principal: [
      {
        id: 'm2-11-ensino',
        titulo: 'Jab duplo: parado → com passos',
        parte: 'principal',
        tipo: 'tecnica',
        min: 10,
        como: 'Em linha: 1-1 parado, depois com passo à frente. O segundo jab sai do retorno do primeiro.',
        dicas: ['A mão volta à guarda entre os dois', 'Os dois jabs com a mesma qualidade'],
        fonte: 'RUS 73',
      },
      {
        id: 'm2-11-duplas',
        titulo: '1-1 contra defesa',
        parte: 'principal',
        tipo: 'tecnica',
        rounds: { n: 3, trabalho: 120, descanso: 60 },
        como: 'Duas fileiras: o nº 1 ataca com 1-1, o nº 2 defende com palma e passo atrás. Troca a cada round.',
        fonte: 'RUS 73; OST 31–32',
      },
      almofada(2, 'Jab e jab duplo, parado e com passo à frente.'),
    ],
  },
  {
    id: 'm2-direto',
    modulo: 'm2',
    titulo: 'Direto e bloqueio de ombro',
    semanaRus: 'sem. 10',
    objetivo: 'Direto à cabeça e a defesa contra ele: bloqueio de ombro.',
    principal: [
      {
        id: 'm2-direto-ensino',
        titulo: 'Direto: parado → com passos',
        parte: 'principal',
        tipo: 'tecnica',
        min: 10,
        como: 'Mesma sequência do jab: inteiro, partes, inteiro; parado, depois com passo à frente e atrás.',
        dicas: ['Gira o corpo e o pé de trás', 'Peso passa para a frente sem inclinar a cabeça', 'A mão volta para o queixo'],
        fonte: 'RUS 74; OST 13–14; AIBA 40–41',
      },
      {
        id: 'm2-direto-ombro',
        titulo: 'Defesa: bloqueio de ombro',
        parte: 'principal',
        tipo: 'tecnica',
        min: 8,
        como: 'Duas fileiras: o nº 1 lança o direto, o nº 2 bloqueia com o ombro e volta à guarda. Variações: giro do tronco e guarda fechada.',
        dicas: ['Olhos abertos', 'Volta à guarda'],
        fonte: 'RUS 74; AIBA 57, 61; CUB 21',
      },
      almofada(2, 'Jab e direto, parado e com passo à frente.'),
    ],
  },
  {
    id: 'm2-um-dois',
    modulo: 'm2',
    titulo: 'Jab-direto (1-2)',
    semanaRus: 'sem. 11',
    objetivo: 'A combinação jab-direto e a defesa contra ela. As fintas só entram no plano russo nas sem. 26–27.',
    principal: [
      {
        id: 'm2-12-ensino',
        titulo: 'Jab-direto: parado → com passos',
        parte: 'principal',
        tipo: 'tecnica',
        min: 12,
        como: 'Em linha: 1-2 parado, depois com passo à frente. Só combinar golpes que a turma já faz bem sozinhos.',
        dicas: ['O direto sai do retorno do jab', 'Guarda volta depois do direto'],
        fonte: 'RUS 74; AIBA 21',
      },
      {
        id: 'm2-12-duplas',
        titulo: '1-2 contra defesa',
        parte: 'principal',
        tipo: 'tatica',
        rounds: { n: 3, trabalho: 90, descanso: 45 },
        como: 'Duas fileiras: o nº 1 ataca com 1-1 ou 1-2; o nº 2 defende com palma e bloqueio de ombro e responde. Troca a cada round.',
        fonte: 'RUS 73–74; OST 31–32',
      },
      almofada(2, '1-1 e 1-2, parado e com passo à frente.'),
    ],
  },
  {
    id: 'm2-revisao',
    modulo: 'm2',
    titulo: 'Revisão e avaliação do módulo',
    semanaRus: 'até a sem. 11',
    objetivo: 'Rever todo o módulo e conferir os critérios de passagem.',
    principal: [
      {
        id: 'm2-rev-fileiras',
        titulo: 'Duas fileiras com tudo',
        parte: 'principal',
        tipo: 'tatica',
        rounds: { n: 5, trabalho: 120, descanso: 60 },
        como: 'O nº 1 ataca com jab, direto, 1-1 ou 1-2; o nº 2 escolhe a defesa e contra-ataca. Troca a cada round. Você observa os critérios.',
        fonte: 'RUS 73–74; OST 31–32',
      },
      almofada(3, 'Tudo o que foi ensinado, parado e com passo à frente.'),
    ],
  },
];

// ---------------------------------------------------------------------------

export const MODULOS: Modulo[] = [
  {
    id: 'm0',
    numero: 0,
    titulo: 'Preparação da turma',
    resumo: 'Exame médico, lotação, regras de sala e equipamento antes do primeiro treino.',
    referencia: 'antes da 1ª aula',
    conteudo: [
      {
        titulo: 'O que vale para começar',
        itens: CHECKLIST_M0.map(({ texto, fonte }) => ({ texto, fonte })),
      },
    ],
    aulas: [],
    criterios: [],
    erros: [],
    origem: 'Exigências das fontes para começar a treinar, não uma prova.',
  },
  {
    id: 'm1',
    numero: 1,
    titulo: 'Guarda, passo plano e distância',
    resumo: 'Semana 1 do plano russo: guarda, passos e distância de combate.',
    referencia: 'sem. 1 (RUS)',
    conteudo: [
      {
        titulo: 'Guarda',
        itens: [
          { texto: 'Pé de trás girado 90–120°, paralelo ao da frente, meio passo atrás; fixar com pequenos saltos', fonte: 'OST 30' },
          { texto: 'Mão da frente na altura dos olhos; punho de trás no queixo; ombro da frente no queixo', fonte: 'OST 30' },
          { texto: 'Variação: corpo a 45°, calcanhar de trás elevado', fonte: 'AIBA 34' },
        ],
      },
      {
        titulo: 'Passo e deslocamento',
        itens: [
          { texto: 'Pés sempre na largura dos ombros: o quanto um avança, o outro acompanha', fonte: 'OST 30' },
          { texto: 'Cantos (Fig. 7), quadrado (Fig. 8) e círculo (Fig. 9), em linha e em duplas', fonte: 'OST 31' },
          { texto: 'O pé mais próximo da direção sai primeiro', fonte: 'AIBA 36–39' },
        ],
      },
      {
        titulo: 'Distância',
        itens: [
          { texto: 'Estudo da distância de combate na semana 1', fonte: 'RUS 73' },
          { texto: 'Posturas de distância longa e média', fonte: 'CUB 18' },
        ],
      },
    ],
    aulas: AULAS_M1,
    criterios: [
      { id: 'm1-pes', texto: 'Pés não se cruzam, não se juntam e não ficam na mesma linha', fonte: 'OST 31–32' },
      { id: 'm1-altura', texto: 'Centro de massa sem sobe e desce no passo', fonte: 'OST 31–32' },
      { id: 'm1-guarda', texto: 'Guarda sem os erros da lista', fonte: 'OST 30; AIBA 35–36' },
      { id: 'm1-ficha', texto: 'Itens 1, 2 e 20 da ficha cubana (o PIPD não fixa nota mínima)', fonte: 'CUB 23–24' },
    ],
    erros: [
      'Pés cruzam ou se juntam',
      'Pés na mesma linha',
      'Sobe e desce no passo',
      'Peso mal dividido',
      'Queixo alto',
      'Pés largos demais',
      'Pés estreitos demais',
      'Calcanhares colados no chão',
      'Tronco ereto',
      'Anda sobre os calcanhares',
    ],
    origem:
      'Erros de passo de Ostyanov como base; lista de erros da AIBA e ficha cubana como complemento. Usá-los como portão do módulo é síntese.',
  },
  {
    id: 'm2',
    numero: 2,
    titulo: 'Retos à cabeça, defesas e contra-ataques',
    resumo: 'Semanas 2 a 11 do plano russo, só golpes à cabeça: jab, defesas, contra-ataques, 1-1, direto e 1-2.',
    referencia: 'sem. 2–11 (RUS)',
    conteudo: [
      {
        titulo: 'Ordem do plano russo',
        itens: [
          { texto: 'Sem. 2: jab e, na mesma semana, a defesa de palma', fonte: 'RUS 73' },
          { texto: 'Sem. 3: contra-ataques de riposta e de encontro com o jab', fonte: 'RUS 73' },
          { texto: 'Sem. 4: esquiva à direita', fonte: 'RUS 73' },
          { texto: 'Sem. 5: jab duplo (1-1)', fonte: 'RUS 73' },
          { texto: 'Sem. 10: direto e bloqueio de ombro', fonte: 'RUS 74' },
          { texto: 'Sem. 11: jab-direto (1-2)', fonte: 'RUS 74' },
        ],
      },
      {
        titulo: 'Como ensinar',
        itens: [
          { texto: 'Duas fileiras: nº 1 ataca, nº 2 defende e contra-ataca, os dois mantendo a distância', fonte: 'OST 31–32' },
          { texto: 'Demonstrar o gesto inteiro, depois as partes, depois o inteiro', fonte: 'OST 13–14' },
          { texto: 'Golpes ao corpo e passo saltado (sem. 4 e 10) ficam para o Módulo 3', fonte: 'RUS 16–17' },
        ],
      },
      {
        titulo: 'Complementos',
        itens: [
          { texto: 'Desvio com a mão de trás (parry) contra o jab', fonte: 'AIBA 62' },
          { texto: 'Giro do tronco e guarda fechada contra o direto', fonte: 'CUB 21; AIBA 57' },
        ],
      },
    ],
    aulas: AULAS_M2,
    criterios: [
      { id: 'm2-contra', texto: 'Contra-ataque de riposta e de encontro com o jab', fonte: 'RUS 73' },
      { id: 'm2-comb', texto: 'Combinações 1-1 e 1-2 com a guarda voltando', fonte: 'RUS 73–74' },
      { id: 'm2-golpes', texto: 'Jab e direto sem os erros da lista', fonte: 'AIBA 40' },
      { id: 'm2-defesas', texto: 'Defesas de olhos abertos, nem cedo nem tarde, voltando à guarda', fonte: 'AIBA 56' },
      { id: 'm2-ficha', texto: 'Itens 3, 5, 7–10 e 13–18 da ficha cubana (o PIPD não fixa nota mínima)', fonte: 'CUB 23–24' },
    ],
    erros: [
      'Não gira o corpo',
      'Peso no lado errado',
      'Queixo alto',
      'Cabeça inclinada',
      'Punho mal girado',
      'Mão volta baixa',
      'Mão volta pelo lado',
      'Mão volta devagar',
      'Fecha os olhos na defesa',
      'Defende cedo demais',
      'Defende tarde',
      'Não volta à guarda',
    ],
    origem:
      'Conteúdos das semanas russas como base; lista de erros da AIBA e ficha cubana como complemento, porque o programa russo não traz lista de erros por golpe. Usá-los como portão do módulo é síntese.',
  },
];

export function modulo(id: ModuloId): Modulo {
  return MODULOS.find((m) => m.id === id)!;
}

export function aulaModelo(id: string): AulaModelo | undefined {
  for (const m of MODULOS) {
    const a = m.aulas.find((x) => x.id === id);
    if (a) return a;
  }
  return undefined;
}

export function proximoModulo(id: ModuloId): ModuloId | null {
  const i = MODULOS.findIndex((m) => m.id === id);
  return MODULOS[i + 1]?.id ?? null;
}

// Fonte de base (escola russa) ou só complemento.
const BASE = /\b(RUS|OST)\b/;
export const ehBase = (fonte: string) => BASE.test(fonte);
