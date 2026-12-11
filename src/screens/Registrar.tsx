import { useState } from 'react';

import { aulaModelo, modulo } from '@/content/curriculo';
import { registrarAula, situacaoCriterios, type Avaliacao } from '@/data/estado';
import { useStore } from '@/data/store';
import { ir } from '@/router';
import { Botao, Cartao, Chip, Fonte, Tela } from '@/ui';

import { ROTULO } from './formato';

const OPCOES: Avaliacao[] = ['ok', 'parcial', 'nao'];

// Fim da aula: como a turma está em cada critério, os erros vistos e uma nota.
export function Registrar({ param }: { param?: string }) {
  const { estado, mudar } = useStore();
  const modelo = param ? aulaModelo(param) : undefined;
  const [criterios, setCriterios] = useState<Record<string, Avaliacao>>({});
  const [erros, setErros] = useState<string[]>([]);
  const [nota, setNota] = useState('');

  if (!modelo) {
    return (
      <Tela fluxo titulo="Registrar aula">
        <p className="text">Aula não encontrada.</p>
      </Tela>
    );
  }
  const m = modulo(modelo.modulo);
  const anterior = situacaoCriterios(estado, m.id);

  const salvar = () => {
    mudar((s) =>
      registrarAula(s, {
        id: crypto.randomUUID(),
        data: new Date().toISOString(),
        modulo: m.id,
        modeloId: modelo.id,
        criterios,
        erros,
        nota: nota.trim(),
      }),
    );
    ir('inicio', undefined, { substituir: true });
  };

  return (
    <Tela fluxo titulo="Registrar aula">
      <header className="page-head">
        <p className="eyebrow">
          Módulo {m.numero} · {modelo.titulo}
        </p>
        <h1 className="title">Como a turma foi?</h1>
        <p className="text small muted">Marque só o que você observou hoje. O que ficar em branco mantém a marca anterior.</p>
      </header>

      {m.criterios.map((c) => (
        <Cartao key={c.id}>
          <p className="text">
            {c.texto} <Fonte>{c.fonte}</Fonte>
          </p>
          <div className="segmented" role="group" aria-label={c.texto}>
            {OPCOES.map((o) => (
              <button
                key={o}
                type="button"
                className={`seg ${o}`}
                aria-pressed={criterios[c.id] === o}
                onClick={() =>
                  setCriterios((prev) => {
                    const novo = { ...prev };
                    if (novo[c.id] === o) delete novo[c.id];
                    else novo[c.id] = o;
                    return novo;
                  })
                }>
                {ROTULO[o]}
              </button>
            ))}
          </div>
          {anterior[c.id] ? <p className="caption">Antes: {ROTULO[anterior[c.id]!]}</p> : null}
        </Cartao>
      ))}

      <Cartao>
        <p className="section-label">Erros que mais apareceram</p>
        <div className="row">
          {m.erros.map((e) => (
            <Chip
              key={e}
              rotulo={e}
              marcado={erros.includes(e)}
              onClick={() => setErros((p) => (p.includes(e) ? p.filter((x) => x !== e) : [...p, e]))}
            />
          ))}
        </div>
      </Cartao>

      <Cartao>
        <label className="section-label" htmlFor="nota">
          Anotação
        </label>
        <textarea
          id="nota"
          className="input"
          rows={3}
          placeholder="O que funcionou, o que mudar, quem precisa de atenção"
          value={nota}
          onChange={(e) => setNota(e.target.value)}
        />
      </Cartao>

      <Botao onClick={salvar}>Salvar aula</Botao>
    </Tela>
  );
}
