import { X } from 'lucide-react';
import { useState, type ReactNode } from 'react';

import { ficha, fichasDaSemana, semanasDaFicha, type Ficha as TFicha } from '@/programa/tecnicas';
import { ir } from '@/router';
import { Fonte, RotuloComplemento, Tela } from '@/ui';

function Secao({ titulo, aberta, children }: { titulo: string; aberta?: boolean; children: ReactNode }) {
  return (
    <details className="secao" open={aberta}>
      <summary>{titulo}</summary>
      <div className="secao-corpo">{children}</div>
    </details>
  );
}

// O conteúdo da ficha, usado na tela própria e por cima do modo treino.
export function FichaConteudo({ f, compacta }: { f: TFicha; compacta?: boolean }) {
  return (
    <div className="ficha">
      <p className="text small muted">
        No programa russo: {f.noPrograma}. O programa só nomeia a técnica; o detalhamento abaixo é{' '}
        <RotuloComplemento /> de Ostyanov e da AIBA, conferido nas páginas citadas.
      </p>

      {f.divergencias?.map((d) => (
        <div key={d} className="ficha-alerta">
          <span className="bold">Divergência com o programa russo.</span> {d}
        </div>
      ))}

      {f.semFonte ? <div className="ficha-sem">{f.semFonte}</div> : null}

      {f.execucao.length > 0 ? (
        <Secao titulo="Como executar" aberta>
          {f.execucao.map((e) => (
            <div key={e.fonte} className="fonte-bloco">
              <p className="fonte-titulo">
                <Fonte>{e.fonte}</Fonte>
              </p>
              <ol className="passos">
                {e.passos.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ol>
              {e.nota ? <p className="caption">{e.nota}</p> : null}
            </div>
          ))}
        </Secao>
      ) : null}

      {f.erros.length > 0 ? (
        <Secao titulo={`Erros a corrigir (${f.erros.length})`} aberta={!compacta}>
          <ul className="lista small">
            {f.erros.map((e) => (
              <li key={e.texto}>
                {e.texto} <Fonte>{e.fonte}</Fonte>
              </li>
            ))}
          </ul>
        </Secao>
      ) : null}

      {f.exercicios.length > 0 ? (
        <Secao titulo="Exercícios e ordem de ensino" aberta={!compacta}>
          <ul className="lista small">
            {f.exercicios.map((e) => (
              <li key={e.texto}>
                {e.texto} <Fonte>{e.fonte}</Fonte>
              </li>
            ))}
          </ul>
        </Secao>
      ) : null}

      {f.tarefas ? (
        <Secao titulo={`Tarefas em dupla, duas fileiras (${f.tarefas.itens.length})`} aberta>
          <ul className="tarefas">
            {f.tarefas.itens.map((t) => (
              <li key={t.numero}>
                <span className="tarefa-num">{t.numero}</span>
                <span>{t.texto}</span>
              </li>
            ))}
          </ul>
          {f.tarefas.nota ? <p className="caption">{f.tarefas.nota}</p> : null}
          <p className="caption">
            Numeração de Ostyanov. Depois das primeiras tarefas, todo ataque e defesa é combinado com deslocamentos à
            frente, atrás e para os lados. <Fonte>{f.tarefas.fonte}</Fonte>
          </p>
        </Secao>
      ) : null}
    </div>
  );
}

export function Ficha({ param }: { param?: string }) {
  const f = param ? ficha(param) : undefined;
  if (!f) {
    return (
      <Tela fluxo titulo="Técnica">
        <p className="text">Técnica não encontrada.</p>
      </Tela>
    );
  }
  const semanas = semanasDaFicha(f.id);
  return (
    <Tela fluxo titulo="Ficha técnica">
      <header className="page-head">
        <h1 className="title">{f.titulo}</h1>
        {semanas.length ? (
          <p className="caption">
            Aparece nas semanas {semanas.join(', ')} (ligação feita pelo app a partir dos termos de cada semana).
          </p>
        ) : null}
      </header>
      <FichaConteudo f={f} />
    </Tela>
  );
}

// Chips com as fichas de uma semana.
export function ChipsFichas({ semana, aoAbrir }: { semana: number; aoAbrir?: (id: string) => void }) {
  const fs = fichasDaSemana(semana);
  if (!fs.length) return null;
  return (
    <div className="chips-fichas">
      {fs.map((f) => (
        <button key={f.id} type="button" className="chip-ficha" onClick={() => (aoAbrir ? aoAbrir(f.id) : ir('tecnica', f.id))}>
          {f.titulo}
        </button>
      ))}
    </div>
  );
}

// Folha por cima do modo treino: escolher a ficha e ler sem sair do treino.
export function FolhaFichas({ semana, aoFechar }: { semana: number; aoFechar: () => void }) {
  const [aberta, setAberta] = useState<string | null>(null);
  const f = aberta ? ficha(aberta) : undefined;
  return (
    <div className="folha-fundo" role="dialog" aria-modal="true" aria-label="Fichas técnicas">
      <div className="folha">
        <div className="folha-topo">
          {f ? (
            <button type="button" className="inline-link" onClick={() => setAberta(null)}>
              ← Técnicas da semana
            </button>
          ) : (
            <span className="bold">Técnicas da semana {semana}</span>
          )}
          <button type="button" className="icon-button" aria-label="Fechar" onClick={aoFechar}>
            <X size={22} />
          </button>
        </div>
        <div className="folha-corpo">
          {f ? (
            <>
              <h2 className="heading">{f.titulo}</h2>
              <FichaConteudo f={f} compacta />
            </>
          ) : (
            <>
              <ChipsFichas semana={semana} aoAbrir={setAberta} />
              <p className="caption">O timer continua rodando enquanto você lê.</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
