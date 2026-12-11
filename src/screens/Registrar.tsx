import { useState } from 'react';

import { SEMANAS, semana } from '@/programa/semanas';
import { CRITERIOS_TECNICA, type CriterioId } from '@/programa/treino';
import { registrarTreino, treinosDaSemana, type Avaliacao } from '@/data/estado';
import { useStore } from '@/data/store';
import { ir } from '@/router';
import { Botao, Cartao, Fonte, Tela } from '@/ui';

import { ROTULO } from './formato';

const OPCOES: Avaliacao[] = ['ok', 'parcial', 'nao'];

// Fim do treino: a avaliação técnica da turma pelos critérios do programa e uma nota.
export function Registrar({ param }: { param?: string }) {
  const { estado, mudar } = useStore();
  const n = Number(param);
  const [tecnica, setTecnica] = useState<Partial<Record<CriterioId, Avaliacao>>>({});
  const [nota, setNota] = useState('');

  if (!SEMANAS.some((s) => s.numero === n)) {
    return (
      <Tela fluxo titulo="Registrar treino">
        <p className="text">Semana não encontrada.</p>
      </Tela>
    );
  }
  const s = semana(n);
  const numero = treinosDaSemana(estado, n).length + 1;

  const salvar = () => {
    mudar((e) =>
      registrarTreino(e, { id: crypto.randomUUID(), data: new Date().toISOString(), semana: n, tecnica, nota: nota.trim() }),
    );
    ir('inicio', undefined, { substituir: true });
  };

  return (
    <Tela fluxo titulo="Registrar treino">
      <header className="page-head">
        <p className="eyebrow">
          Semana {n} · treino {numero}
        </p>
        <h1 className="title">Como a turma executou?</h1>
        <p className="text small muted">{s.tarefa}</p>
      </header>

      <p className="text small muted">
        A técnica é avaliada pelo treinador: clareza dos elementos, ausência de erros e ausência de tensão e rigidez
        excessivas. <Fonte>RUS 123, 125</Fonte> Marque só o que você observou.
      </p>

      {CRITERIOS_TECNICA.map((c) => (
        <Cartao key={c.id}>
          <p className="text bold">{c.texto}</p>
          <div className="segmented" role="group" aria-label={c.texto}>
            {OPCOES.map((o) => (
              <button
                key={o}
                type="button"
                className={`seg ${o}`}
                aria-pressed={tecnica[c.id] === o}
                onClick={() =>
                  setTecnica((prev) => {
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
        </Cartao>
      ))}

      <Cartao>
        <label className="section-label" htmlFor="nota">
          Anotação
        </label>
        <textarea
          id="nota"
          className="input"
          rows={3}
          placeholder="O que funcionou, o que corrigir, quem precisa de atenção"
          value={nota}
          onChange={(e) => setNota(e.target.value)}
        />
      </Cartao>

      <Botao onClick={salvar}>Salvar treino</Botao>
    </Tela>
  );
}
