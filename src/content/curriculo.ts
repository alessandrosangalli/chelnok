import type { AulaModelo, Bloco, ItemChecklist, Modulo, ModuloId } from './types';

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
];

// Lembretes que valem para toda aula, mostrados no plano.
export const LEMBRETES_DE_SALA = [
  { texto: 'Vendagem correta e punho reto desde o aquecimento', fonte: 'CUB 16, 79' },
  { texto: 'Trabalho em dupla só com você olhando', fonte: 'RUS 41' },
  { texto: 'Explicar em menos de 1 minuto; demonstrar o gesto inteiro, as partes, o inteiro', fonte: 'OST 13–14; AIBA 25' },
];

// ---------------------------------------------------------------------------
// Partes comuns da aula (preparatória e final). Estrutura da sessão: A4.
// ---------------------------------------------------------------------------

export const PREPARATORIA: Bloco[] = [
  {
    id: 'abertura',
    titulo: 'Formação e objetivo do dia',
    parte: 'preparatoria',
    min: 2,
    como: 'Turma em linha. Lembre em uma frase o que foi feito na aula anterior e diga o objetivo de hoje.',
    fonte: 'CUB 85',
  },
  {
    id: 'aquecimento-geral',
    titulo: 'Aquecimento geral',
    parte: 'preparatoria',
    min: 10,
    como: 'Das extremidades para o centro: dedos, punhos, cotovelos e ombros; depois tornozelos, joelhos e quadril; por fim abdômen e costas.',
    dicas: ['Movimentos amplos e sem pressa', 'Aqueça bem as mãos antes de vendar'],
    fonte: 'RUS 35–36; CUB 79',
  },
  {
    id: 'corda',
    titulo: 'Corda',
    parte: 'preparatoria',
    rounds: { n: 3, trabalho: 120, descanso: 30 },
    como: 'Pular corda leve, na ponta dos pés. A corda entra em toda aula (5 a 15 min).',
    dicas: ['Ombros soltos', 'Respiração solta'],
    fonte: 'RUS 54 (rounds: síntese)',
  },
  {
    id: 'aquecimento-especifico',
    titulo: 'Aquecimento específico',
    parte: 'preparatoria',
    min: 8,
    como: 'Sombra leve só com o que a turma já domina, em guarda e com passos.',
    fonte: 'AIBA 32',
  },
];

// Preparação física geral: pelo menos metade do volume no iniciante,
// independentemente da idade. Peso corporal e parceiro, sem cargas pesadas.
export const FISICA_GERAL: Bloco = {
  id: 'fisica-geral',
  titulo: 'Preparação física geral',
  parte: 'principal',
  rounds: { n: 4, trabalho: 180, descanso: 60 },
  como: 'Circuito com peso corporal: flexões, agachamentos, abdominais e saltos, trocando de exercício a cada round.',
  dicas: ['Técnica antes de velocidade', 'Peso só leve e sempre seguido do mesmo gesto sem peso'],
  fonte: 'AIBA 21–22; OST 20; RUS 50 (circuito: síntese)',
};

export const FINAL: Bloco[] = [
  {
    id: 'volta-a-calma',
    titulo: 'Alongamento e relaxamento',
    parte: 'final',
    min: 6,
    como: 'Ritmo calmo, alongamento e relaxamento muscular. Tire as bandagens e ponha as mãos na água fria.',
    fonte: 'RUS 36; CUB 79',
  },
  {
    id: 'fechamento',
    titulo: 'Perguntas e correções',
    parte: 'final',
    min: 3,
    como: 'Duas ou três perguntas de retorno sobre a aula e uma correção individual para quem precisar.',
    fonte: 'CUB 85',
  },
];

// ---------------------------------------------------------------------------
// Módulo 1 — Guarda, passo plano e distância (referência: semanas 1–2)
// ---------------------------------------------------------------------------

const AULAS_M1: AulaModelo[] = [
  {
    id: 'm1-guarda',
    modulo: 'm1',
    titulo: 'Guarda',
    objetivo: 'Montar a guarda e mantê-la parada e em pequenos saltos.',
    principal: [
      {
        id: 'm1-guarda-montar',
        titulo: 'Montar a guarda',
        parte: 'principal',
        min: 10,
        como: 'Da posição de pé: girar o pé de trás 90–120°, deixá-lo paralelo ao da frente e dar meio passo atrás. Fixar os pés com pequenos saltos.',
        dicas: [
          'Mão da frente na altura dos olhos, cotovelo 5–7 cm à frente do abdômen',
          'Punho de trás no queixo, ombro da frente tocando o queixo',
          'Ombros soltos, peso dividido igualmente',
        ],
        fonte: 'OST 30',
      },
      {
        id: 'm1-guarda-aiba',
        titulo: 'Conferir a guarda',
        parte: 'principal',
        min: 8,
        como: 'Em duplas, um monta a guarda e o outro confere pela lista de erros. Troca a cada minuto.',
        dicas: [
          'Corpo a uns 45°, pés na largura dos ombros, joelhos levemente flexionados',
          'Calcanhar de trás um pouco elevado',
          'Cotovelo de trás junto às costelas, punho reto',
        ],
        fonte: 'AIBA 34–36',
      },
      {
        id: 'm1-guarda-sombra',
        titulo: 'Guarda em movimento',
        parte: 'principal',
        rounds: { n: 3, trabalho: 120, descanso: 60 },
        como: 'Pequenos saltos e mudanças de apoio sem desmontar a guarda. Ao seu sinal, todos congelam e você confere.',
        fonte: 'OST 30 (congelar: síntese)',
      },
    ],
  },
  {
    id: 'm1-passo',
    modulo: 'm1',
    titulo: 'Passo plano nas 4 direções',
    objetivo: 'Andar em guarda para frente, para trás e para os lados sem cruzar nem juntar os pés.',
    principal: [
      {
        id: 'm1-passo-regra',
        titulo: 'Passo à frente e atrás',
        parte: 'principal',
        min: 8,
        como: 'Em linha, passo plano à frente e atrás. O pé mais próximo da direção sai primeiro, o outro acompanha a mesma distância.',
        dicas: ['Pés sempre na largura dos ombros', 'Sem andar sobre os calcanhares'],
        fonte: 'AIBA 36–39; OST 30',
      },
      {
        id: 'm1-passo-lados',
        titulo: 'Passos laterais',
        parte: 'principal',
        min: 8,
        como: 'Para a esquerda sai o pé esquerdo, para a direita sai o direito. Depois, combinar as 4 direções ao seu comando.',
        dicas: ['Pés nunca na mesma linha', 'Cabeça na mesma altura do começo ao fim'],
        fonte: 'AIBA 36–39; OST 31–32',
      },
      {
        id: 'm1-passo-sombra',
        titulo: 'Sombra com passos',
        parte: 'principal',
        rounds: { n: 3, trabalho: 120, descanso: 60 },
        como: 'Sombra livre só com passos e guarda. Você corrige um aluno por vez.',
        fonte: 'síntese',
      },
    ],
  },
  {
    id: 'm1-deslocamentos',
    modulo: 'm1',
    titulo: 'Deslocamentos: cantos, quadrado e círculo',
    objetivo: 'Usar o passo plano em trajetos, primeiro em linha e depois em duplas.',
    principal: [
      {
        id: 'm1-desloc-figuras',
        titulo: 'Cantos, quadrado e círculo',
        parte: 'principal',
        min: 12,
        como: 'Em linha: deslocamento "nos cantos" (Fig. 7), "no quadrado" (Fig. 8) e "em círculo" (Fig. 9).',
        dicas: ['Guarda montada o tempo todo', 'Sem sobe e desce do corpo'],
        fonte: 'OST 31',
      },
      {
        id: 'm1-desloc-duplas',
        titulo: 'Os mesmos trajetos em duplas',
        parte: 'principal',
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
    objetivo: 'Reconhecer a distância longa e a média e mantê-las em movimento.',
    principal: [
      {
        id: 'm1-dist-posturas',
        titulo: 'Distância longa e média',
        parte: 'principal',
        min: 8,
        como: 'Em duplas, parados: mostrar onde começa a distância longa e a média e a postura de cada uma.',
        fonte: 'RUS 73; CUB 18',
      },
      {
        id: 'm1-dist-espelho',
        titulo: 'Manter a distância',
        parte: 'principal',
        rounds: { n: 4, trabalho: 90, descanso: 45 },
        como: 'Em duplas: um avança, recua e vai para os lados; o outro mantém sempre a mesma distância. Troca a cada round.',
        dicas: ['Mesma distância do começo ao fim', 'Sem fugir: recuar o tempo todo não vale'],
        fonte: 'OST 31–32; CUB 16, 23',
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// Módulo 2 — Retos à cabeça, defesas e contra-ataques (referência: semanas 2–9)
// ---------------------------------------------------------------------------

const SACO_RETOS: Bloco = {
  id: 'm2-saco',
  titulo: 'Saco: retos',
  parte: 'principal',
  rounds: { n: 3, trabalho: 180, descanso: 60 },
  como: 'Só o que já foi ensinado, com passos. Qualidade antes de força.',
  dicas: ['A mão volta pelo mesmo caminho', 'Guarda montada entre os golpes'],
  fonte: 'AIBA 32 (3 rounds: síntese)',
};

const AULAS_M2: AulaModelo[] = [
  {
    id: 'm2-jab',
    modulo: 'm2',
    titulo: 'Jab à cabeça',
    objetivo: 'Jab parado, com passo à frente, com passo atrás e com passos laterais.',
    principal: [
      {
        id: 'm2-jab-ensino',
        titulo: 'Jab: parado → com passos',
        parte: 'principal',
        min: 15,
        como: 'Demonstre o jab inteiro, depois as partes. Turma em linha: jab parado, depois com passo à frente, com passo atrás e com passos laterais.',
        dicas: ['Gira o punho no fim do golpe', 'A mão volta rápido e pelo mesmo caminho', 'Queixo baixo, ombro protegendo'],
        fonte: 'AIBA 40–41; OST 13–14',
      },
      { ...SACO_RETOS, rounds: { n: 3, trabalho: 120, descanso: 60 }, como: 'Jab no saco, parado e com passos.' },
    ],
  },
  {
    id: 'm2-defesa-jab',
    modulo: 'm2',
    titulo: 'Defesas contra o jab',
    objetivo: 'Aparar com a palma, desviar e esquivar o jab, voltando à guarda.',
    principal: [
      {
        id: 'm2-dj-palma',
        titulo: 'Aparar com a palma + passo atrás',
        parte: 'principal',
        min: 10,
        como: 'Primeiro parado, depois em duplas: o nº 1 lança o jab e o nº 2 apara com a palma da mão de trás e passo atrás.',
        dicas: ['Olhos abertos', 'Nem cedo nem tarde: defende no momento do golpe', 'Volta à guarda'],
        fonte: 'RUS 73; CUB 20; AIBA 56, 58',
      },
      {
        id: 'm2-dj-desvio-esquiva',
        titulo: 'Desvio e esquiva à direita',
        parte: 'principal',
        min: 10,
        como: 'Em duplas: desvio do jab com a mão de trás (parry) e depois esquiva para a direita.',
        dicas: ['Desvio curto, sem abrir a guarda', 'Na esquiva, os olhos ficam no parceiro'],
        fonte: 'AIBA 62; RUS 73',
      },
      SACO_RETOS,
    ],
  },
  {
    id: 'm2-direto',
    modulo: 'm2',
    titulo: 'Direto à cabeça e suas defesas',
    objetivo: 'Direto parado e com passos; bloqueio de ombro, giro do tronco e guarda fechada.',
    principal: [
      {
        id: 'm2-direto-ensino',
        titulo: 'Direto: parado → com passos',
        parte: 'principal',
        min: 12,
        como: 'Mesma sequência do jab: parado, com passo à frente, com passo atrás e com passos laterais.',
        dicas: ['Gira o corpo e o pé de trás', 'Peso passa para a frente sem inclinar a cabeça', 'A mão volta para o queixo'],
        fonte: 'AIBA 40–41',
      },
      {
        id: 'm2-direto-defesas',
        titulo: 'Defesas contra o direto',
        parte: 'principal',
        min: 10,
        como: 'Em duplas: bloqueio de ombro, giro do tronco e guarda fechada com os dois braços.',
        dicas: ['Olhos abertos', 'Volta à guarda'],
        fonte: 'AIBA 57, 61; RUS 74; CUB 21',
      },
      SACO_RETOS,
    ],
  },
  {
    id: 'm2-contra',
    modulo: 'm2',
    titulo: 'Contra-ataques com o jab',
    objetivo: 'Diferenciar o contra-ataque de riposta (depois da defesa) e o de encontro (junto com o ataque).',
    principal: [
      {
        id: 'm2-contra-riposta',
        titulo: 'Riposta',
        parte: 'principal',
        min: 10,
        como: 'Duas fileiras: o nº 1 ataca com jab, o nº 2 defende e responde com jab logo depois. Os dois mantêm a distância.',
        dicas: ['Defende, depois responde', 'Volta à guarda'],
        fonte: 'OST 31–32; RUS 73; CUB 17, 21',
      },
      {
        id: 'm2-contra-encontro',
        titulo: 'Encontro',
        parte: 'principal',
        min: 10,
        como: 'Duas fileiras: o nº 2 responde ao jab do nº 1 com o próprio jab, ao mesmo tempo que o ataque.',
        dicas: ['Mesmo tempo do ataque', 'Cabeça fora da linha do golpe'],
        fonte: 'CUB 17, 21; RUS 73',
      },
      SACO_RETOS,
    ],
  },
  {
    id: 'm2-combinacoes',
    modulo: 'm2',
    titulo: 'Primeiras combinações: 1-1 e 1-2',
    objetivo: 'Jab duplo e jab-direto, com finta de braço para preparar o ataque.',
    principal: [
      {
        id: 'm2-comb-ensino',
        titulo: 'Jab duplo e jab-direto',
        parte: 'principal',
        min: 12,
        como: 'Em linha, parado e depois com passos: 1-1, depois 1-2. Só combinar golpes que a turma já domina sozinhos.',
        dicas: ['Guarda volta entre os golpes', 'O segundo golpe sai do retorno do primeiro'],
        fonte: 'RUS 73–74; AIBA 21, 40',
      },
      {
        id: 'm2-comb-finta',
        titulo: 'Finta de braço',
        parte: 'principal',
        rounds: { n: 3, trabalho: 90, descanso: 45 },
        como: 'Em duplas, o nº 1 finta com o braço e ataca com 1-1 ou 1-2; o nº 2 defende. Troca a cada round.',
        fonte: 'CUB 21',
      },
      SACO_RETOS,
    ],
  },
  {
    id: 'm2-revisao',
    modulo: 'm2',
    titulo: 'Revisão e avaliação do módulo',
    objetivo: 'Rever todo o módulo e conferir os critérios de passagem.',
    principal: [
      {
        id: 'm2-rev-fileiras',
        titulo: 'Duas fileiras com tudo',
        parte: 'principal',
        rounds: { n: 4, trabalho: 120, descanso: 60 },
        como: 'O nº 1 ataca com jab, direto, 1-1 ou 1-2; o nº 2 escolhe a defesa e contra-ataca. Troca a cada round. Você observa a lista de critérios.',
        fonte: 'OST 31–32; AIBA 56',
      },
      SACO_RETOS,
    ],
  },
];

// ---------------------------------------------------------------------------

export const MODULOS: Modulo[] = [
  {
    id: 'm0',
    numero: 0,
    titulo: 'Preparação da turma',
    resumo: 'Exame médico, equipamento e regras de sala antes do primeiro treino.',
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
    resumo: 'Guarda montada, passo nas 4 direções, deslocamentos e distância de combate.',
    referencia: 'semanas 1–2',
    conteudo: [
      {
        titulo: 'Guarda',
        itens: [
          { texto: 'Pé de trás girado 90–120°, paralelo ao da frente, meio passo atrás', fonte: 'OST 30' },
          { texto: 'Mão da frente na altura dos olhos; punho de trás no queixo', fonte: 'OST 30' },
          { texto: 'Corpo a 45°, joelhos flexionados, calcanhar de trás elevado', fonte: 'AIBA 34' },
        ],
      },
      {
        titulo: 'Passo e deslocamento',
        itens: [
          { texto: 'Passo plano nas 4 direções; o pé mais próximo da direção sai primeiro', fonte: 'AIBA 36–39' },
          { texto: 'Pés sempre na largura dos ombros', fonte: 'OST 30' },
          { texto: 'Cantos (Fig. 7), quadrado (Fig. 8) e círculo (Fig. 9), em linha e em duplas', fonte: 'OST 31' },
        ],
      },
      {
        titulo: 'Distância',
        itens: [
          { texto: 'Estudo da distância de combate na 1ª semana', fonte: 'RUS 73' },
          { texto: 'Posturas de distância longa e média', fonte: 'CUB 18' },
        ],
      },
    ],
    aulas: AULAS_M1,
    criterios: [
      { id: 'm1-guarda', texto: 'Guarda sem os erros da lista', fonte: 'AIBA 35–36' },
      { id: 'm1-pes', texto: 'Pés não se cruzam, não se juntam e não ficam na mesma linha', fonte: 'OST 31–32' },
      { id: 'm1-altura', texto: 'Centro de massa sem sobe e desce no passo', fonte: 'OST 31–32' },
      { id: 'm1-ficha', texto: 'Itens 1, 2 e 20 da ficha cubana (o PIPD não fixa nota mínima)', fonte: 'CUB 23–24' },
    ],
    erros: [
      'Pés largos demais',
      'Pés estreitos demais',
      'Calcanhares colados no chão',
      'Tronco ereto',
      'Queixo alto',
      'Anda sobre os calcanhares',
      'Peso mal dividido',
      'Pés cruzam ou se juntam',
      'Pés na mesma linha',
      'Sobe e desce no passo',
    ],
    origem: 'Listas de erros da AIBA e de Ostyanov e itens da ficha cubana. Usá-los como portão do módulo é síntese.',
  },
  {
    id: 'm2',
    numero: 2,
    titulo: 'Retos à cabeça, defesas e contra-ataques',
    resumo: 'Jab e direto, as defesas contra cada um, contra-ataques e as combinações 1-1 e 1-2.',
    referencia: 'semanas 2–9',
    conteudo: [
      {
        titulo: 'Golpes',
        itens: [
          { texto: 'Jab: parado → passo à frente → passo atrás e laterais. Depois o direto', fonte: 'AIBA 41' },
          { texto: 'Jab duplo (1-1) na sem. 5 e jab-direto (1-2) na sem. 11', fonte: 'RUS 73–74' },
          { texto: 'Finta de braço para preparar o ataque', fonte: 'CUB 21' },
        ],
      },
      {
        titulo: 'Defesas',
        itens: [
          { texto: 'Contra o jab: palma da mão de trás + passo atrás', fonte: 'RUS 73; CUB 20; AIBA 58' },
          { texto: 'Contra o jab: desvio (parry) e esquiva à direita', fonte: 'AIBA 62; RUS 73' },
          { texto: 'Contra o direto: bloqueio de ombro, giro do tronco, guarda fechada', fonte: 'AIBA 57, 61; CUB 21' },
        ],
      },
      {
        titulo: 'Contra-ataques',
        itens: [
          { texto: 'De riposta (depois da defesa) e de encontro (junto com o ataque)', fonte: 'CUB 17, 21; RUS 73' },
          { texto: 'Duas fileiras: nº 1 ataca, nº 2 defende e contra-ataca, mantendo a distância', fonte: 'OST 31–32' },
        ],
      },
    ],
    aulas: AULAS_M2,
    criterios: [
      { id: 'm2-golpes', texto: 'Jab e direto sem os erros da lista', fonte: 'AIBA 40' },
      { id: 'm2-defesas', texto: 'Defesas de olhos abertos, nem cedo nem tarde, voltando à guarda', fonte: 'AIBA 56' },
      { id: 'm2-contra', texto: 'Contra-ataque de riposta e de encontro com o jab', fonte: 'RUS 73; CUB 21' },
      { id: 'm2-comb', texto: 'Combinações 1-1 e 1-2 com a guarda voltando', fonte: 'RUS 73–74' },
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
    origem: 'Listas de erros da AIBA e itens da ficha cubana. Usá-los como portão do módulo é síntese.',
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
