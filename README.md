# Chelnok

App Android para o professor aplicar o currículo de boxe consolidado (fontes: Ostyanov, programa-modelo russo, PIPD cubano e manual da AIBA) com adultos iniciantes. Só o professor usa. O nome vem de "челнок" (lançadeira), o passo de vaivém.

- **Stack:** React + Vite dentro do Android com Capacitor, no mesmo padrão do Tidewise. A versão web serve para desenvolvimento e testes.
- **Dados:** só no aparelho (um JSON no `localStorage` do app). Sem login e sem servidor. Backup manual em Ajustes (exporta para `Documentos/Chelnok`).
- **Auto-update:** o app consulta o `latest.json` da última versão e instala o APK novo por dentro dele.

## V1

Módulos 0 a 2 do currículo:

| Módulo | Conteúdo |
| --- | --- |
| 0 | Preparação da turma: exame médico, equipamento, regras de sala |
| 1 | Guarda, passo plano e distância (4 aulas) |
| 2 | Retos à cabeça, defesas, contra-ataques, 1-1 e 1-2 (6 aulas) |

Cada aula tem parte preparatória, principal (do módulo), física geral e final. No modo aula: um bloco por vez, timer de rounds com bipe e vibração, tela sempre acesa. No fim, o professor marca como a turma está em cada critério de passagem (ok, parcial, ainda não) e os erros mais vistos. Quando todos os critérios estão ok, o app sugere avançar de módulo; a decisão é do professor.

O conteúdo fica em `src/content/curriculo.ts`, com a fonte e a página de cada item. "síntese" marca decisões de desenho do app.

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
- **Versão:** `git tag -a v0.2.0 -m "o que mudou" && git push --tags`. O APK e o `latest.json` são publicados no repositório público `alessandrosangalli/chelnok-releases` (variável `RELEASES_REPO`, token no secret `RELEASES_TOKEN`), e o app instalado oferece a atualização.

A assinatura usa uma chave fixa (`android/chelnok-debug.keystore`, a chave de debug pública do React Native), para cada APK instalar por cima do anterior.

Ícone e abertura: fontes em `assets/`, gerados com `npx @capacitor/assets generate --android`.

## Estrutura

| Pasta | Conteúdo |
| --- | --- |
| `src/content/` | currículo: módulos, aulas, blocos, critérios, erros |
| `src/data/` | estado, regras (próxima aula, critérios, avanço), armazenamento e backup |
| `src/aula/` | timer de rounds e sinais (bipe, vibração, tela acesa) |
| `src/screens/` | início, currículo, módulo, aula, registrar, diário, ajustes |
| `src/update/` | auto-update do APK |
| `android/` | projeto Android do Capacitor, com o plugin `ApkInstaller` |
