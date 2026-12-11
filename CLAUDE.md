# Chelnok — regras para o Claude

## Regra principal: nada inventado

O conteúdo deste app (semanas, treinos, blocos, minutos, textos, critérios, regras) vem das fontes primárias. Inventar conteúdo e apresentá-lo como se viesse da fonte é um erro inadmissível.

- **Sempre buscar a fonte primária**, não resumos. Os PDFs estão em `~/Downloads`:
  - Programa russo (fonte principal, decide tudo o que define): `tpsp-box-enp.pdf`. Da p. 21 em diante, a página impressa é a do PDF menos 1.
  - Ostyanov (complemento): `Teaching and Training Boxers_ ... Ostyanov ....pdf` (e o original russo `Обучение и тренировка боксеров{Остьянов В.Н.}...pdf`).
  - AIBA (complemento): `AIBA-COACHES-MANUAL.pdf`.
  - Programa cubano (complemento): `748504126-Programa-Integral-Boxeo-Cubano.pdf`.
  - Extraia o texto com `pdftotext -layout` e leia a página citada antes de escrever ou mudar qualquer conteúdo.
  - O PDF do Ostyanov em inglês tem camada de texto ruim em algumas páginas: refaça o OCR da página (`pdftoppm -r 300` + `tesseract -l eng`) e compare as duas leituras antes de traduzir. O original russo é só imagem.
- **Toda afirmação traz a fonte e a página** (`[RUS 73]`). Página que não foi conferida no PDF não pode ser citada como exata.
- **Programa russo decide.** OST, AIBA e CUB só entram onde o programa russo não diz nada, sempre com o rótulo "Complemento". Se contradizem o programa russo, vale o programa russo.
- **Quando for realmente preciso decidir algo que a fonte não fixa** (por exemplo, dividir os minutos da semana entre blocos, a ordem dos blocos, a duração dos rounds), isso tem que aparecer explícito no app como **"Decisão do app"**, com o motivo, e nunca citado como se fosse da fonte. Prefira deixar a decisão ao professor e dizer que a fonte não fixa.
- **Onde a fonte dá tempo mas não dá conteúdo**, o app diz isso; não preenche com conteúdo inventado.
- **Nada de conteúdo genérico aplicado a todas as semanas** sem conferir se cada semana permite (ex.: golpes nos aparelhos antes da semana em que o golpe é ensinado).
- Antes de publicar uma mudança de conteúdo, confira cada item novo contra o PDF e diga ao usuário o que foi conferido e o que não foi.

## Projeto

Ver `README.md`: stack, como rodar, gerar o APK e publicar versões.
