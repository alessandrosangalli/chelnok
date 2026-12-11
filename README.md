# Chelnok

App Android para o professor aplicar o programa-modelo russo de boxe da etapa de preparação inicial (Korzhenevsky e Kurguzov, 2021) com adultos iniciantes. Só o professor usa. O nome vem de "челнок" (lançadeira), o passo de vaivém.

- **Stack:** React + Vite dentro do Android com Capacitor, no mesmo padrão do Tidewise. A versão web serve para desenvolvimento e testes.
- **Dados:** só no aparelho (um JSON no `localStorage` do app). Sem login e sem servidor. Backup manual em Ajustes (exporta para `Documentos/Chelnok`).
- **Auto-update:** o app consulta o `latest.json` da última versão e instala o APK novo por dentro dele.

## Fontes

Segue o documento "Currículo de boxe: versão com base no programa russo". O **programa russo (RUS) decide** duração, carga, ordem dos conteúdos, semanas, testes e regras. Ostyanov (OST), AIBA e o PIPD cubano (CUB) só complementam onde o programa russo não diz nada, sempre com o rótulo "Complemento"; quando contradizem o programa, vale o programa. Nada é inventado: o conteúdo vem do original russo (`~/Downloads/tpsp-box-enp.pdf`), não de resumos. O que o programa não fixa aparece no app como **Decisão do app**, e onde a Tabela 12 dá minutos mas a semana não diz o conteúdo, o bloco diz isso em vez de preencher. As regras completas para quem mexer no conteúdo estão em [CLAUDE.md](CLAUDE.md).

## O que o app cobre

1º ano, Seção I (setembro a dezembro): semanas 1 a 18 do plano semanal [RUS 73–80], só golpes retos, com as semanas "= sem. N" repetindo a semana indicada.

- **Semana a semana:** tarefa e exercícios da semana, complementos de execução e avisos (testes de física geral nas sem. 1 e 17; combate condicionado nas sem. 11, 13, 15 e 18).
- **Treino:** um por dia de treino (4 por semana). Cada bloco usa só o que a semana nomeia no original [RUS 73–75]; os minutos são os da Tabela 12 do 1º ano divididos por 4 (cerca de 67 min), nas partes preparatória, principal e final [RUS 35–36, 60]. A divisão e a ordem dos blocos são decisões do app, marcadas na tela. Testes garantem que cada linha da tabela bate e que a semana 1 não tem golpe nem dupla inventados.
- **Modo treino:** um bloco por vez, timer com rounds (duração ajustada pelo professor), bipe, vibração e tela sempre acesa.
- **Registro:** avaliação técnica da turma nos três critérios do programa (clareza na execução dos elementos, ausência de erros, ausência de tensão e rigidez) [RUS 125] e uma anotação. Depois de 4 treinos, o app sugere a próxima semana; a decisão é do professor.
- **Fichas técnicas:** 21 fichas (guarda, passos, distância, cada reto, duplos, defesas, contra-golpes, duas fileiras, combate condicionado) com como executar, erros, exercícios e as tarefas em dupla numeradas de Ostyanov [OST 30–42, 56–66; AIBA 34–71]. São complemento: o programa russo só nomeia as técnicas. Divergências com o programa russo e o que as fontes não cobrem aparecem na ficha. Cada semana lista as suas fichas, e no modo treino elas abrem por cima sem parar o timer.
- **Segurança e competição:** regras do programa [RUS 7, 17, 28, 31, 39–41], com equipamento como complemento.

O conteúdo fica em `src/programa/` (`semanas.ts`, `treino.ts`), com a fonte e a página de cada item.

## Rodar

```bash
npm install
npm run dev        # http://localhost:8081
npm test
npm run typecheck
```

## Gerar o APK

O APK é gerado no GitHub Actions (`.github/workflows/apk.yml`):

- **Teste:** aba Actions → APK → Run workflow. O APK fica nos artefatos do run.
- **Versão:** `git tag -a v0.2.0 -m "o que mudou" && git push --tags`. O APK e o `latest.json` são publicados nos Releases deste repositório, e o app instalado oferece a atualização. A mensagem da tag vira a nota da versão.

A assinatura usa uma chave fixa (`android/chelnok-debug.keystore`, a chave de debug pública do React Native), para cada APK instalar por cima do anterior.

Ícone e abertura: fontes em `assets/`, gerados com `npx @capacitor/assets generate --android`.

## Estrutura

| Pasta | Conteúdo |
| --- | --- |
| `src/programa/` | programa russo: semanas, treino pela Tabela 12, segurança, teoria, complementos; `tecnicas.ts` com as fichas técnicas |
| `src/data/` | estado, regras (semana atual, treinos, avanço), armazenamento e backup |
| `src/aula/` | timer de rounds e sinais (bipe, vibração, tela acesa) |
| `src/screens/` | início, programa, semana, treino, registrar, diário, segurança, ajustes |
| `src/update/` | auto-update do APK |
| `android/` | projeto Android do Capacitor, com o plugin `ApkInstaller` |
