import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';

import { bipe, liberarSom, manterTelaAcesa } from '@/aula/sinal';
import { formatar, momento, type Momento } from '@/aula/timer';
import { aulaModelo, LEMBRETES_DE_SALA, modulo, VOLUME_RUS } from '@/content/curriculo';
import type { Bloco, Parte } from '@/content/types';
import { minutosDaAula, montarAula, proporcoes, segundosDoBloco } from '@/data/estado';
import { ir } from '@/router';
import { Botao, Cartao, Fonte, Tela } from '@/ui';

import { minutos } from './formato';

const PARTES: { parte: Parte; titulo: string }[] = [
  { parte: 'preparatoria', titulo: 'Parte preparatória' },
  { parte: 'principal', titulo: 'Parte principal' },
  { parte: 'final', titulo: 'Parte final' },
];

function duracao(b: Bloco): string {
  if (b.rounds) {
    const { n, trabalho, descanso } = b.rounds;
    return `${n} × ${formatar(trabalho)} · intervalo ${formatar(descanso)}`;
  }
  return minutos(segundosDoBloco(b));
}

export function Aula({ param }: { param?: string }) {
  const modelo = param ? aulaModelo(param) : undefined;
  const [emAula, setEmAula] = useState(false);
  const sair = useCallback(() => setEmAula(false), []);

  if (!modelo) {
    return (
      <Tela fluxo titulo="Aula">
        <p className="text">Aula não encontrada.</p>
      </Tela>
    );
  }
  const blocos = montarAula(modelo);
  const m = modulo(modelo.modulo);

  if (emAula) return <ModoAula blocos={blocos} modeloId={modelo.id} aoSair={sair} />;

  return (
    <Tela fluxo titulo={`Módulo ${m.numero} · plano da aula`}>
      <header className="page-head">
        <h1 className="title">{modelo.titulo}</h1>
        <p className="text muted">{modelo.objetivo}</p>
        <p className="caption">
          Plano russo do 1º ano: {modelo.semanaRus} · cerca de {minutosDaAula(blocos)} min
        </p>
      </header>

      <Cartao plano>
        <p className="section-label">Distribuição da aula</p>
        {proporcoes(blocos).map((p) => (
          <div key={p.rotulo} className="prop-row">
            <div className="prop-head">
              <span className="small">{p.rotulo}</span>
              <span className="small muted">
                {Math.round(p.pct)}% <span className="caption">(alvo {p.min}–{p.max}%)</span>
              </span>
            </div>
            <div className="prop-track">
              <div className="prop-alvo" style={{ left: `${p.min}%`, width: `${p.max - p.min}%` }} />
              <div className={p.dentro ? 'prop-fill' : 'prop-fill fora'} style={{ width: `${Math.min(100, p.pct)}%` }} />
            </div>
          </div>
        ))}
        <p className="caption">
          Proporções do 1º ano do programa russo <Fonte>RUS 24–25</Fonte>. {VOLUME_RUS.texto} <Fonte>{VOLUME_RUS.fonte}</Fonte>.
        </p>
      </Cartao>

      <Cartao plano>
        <p className="section-label">Em toda aula</p>
        <ul className="lista">
          {LEMBRETES_DE_SALA.map((l) => (
            <li key={l.texto}>
              {l.texto} <Fonte>{l.fonte}</Fonte>
            </li>
          ))}
        </ul>
      </Cartao>

      {PARTES.map(({ parte, titulo }) => (
        <section key={parte} className="parte">
          <p className="section-label">{titulo}</p>
          {blocos
            .filter((b) => b.parte === parte)
            .map((b) => (
              <Cartao key={b.id}>
                <div className="bloco-head">
                  <span className="bold">{b.titulo}</span>
                  <span className="caption">{duracao(b)}</span>
                </div>
                <p className="text small">
                  {b.como} <Fonte>{b.fonte}</Fonte>
                </p>
                {b.dicas ? (
                  <ul className="lista small muted">
                    {b.dicas.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                ) : null}
              </Cartao>
            ))}
        </section>
      ))}

      <div className="sticky-actions">
        <Botao
          onClick={() => {
            liberarSom();
            setEmAula(true);
          }}>
          <Play size={18} /> Começar a aula
        </Botao>
      </div>
    </Tela>
  );
}

// ---------------------------------------------------------------------------
// Modo aula: um bloco por vez, timer grande, bipe e vibração nas trocas.
// ---------------------------------------------------------------------------

function useCronometro(rodando: boolean, zerarEm: unknown) {
  const [decorrido, setDecorrido] = useState(0);
  const base = useRef(0); // segundos acumulados antes do último play
  const inicio = useRef<number | null>(null);

  useEffect(() => {
    base.current = 0;
    inicio.current = null;
    setDecorrido(0);
  }, [zerarEm]);

  useEffect(() => {
    if (!rodando) {
      if (inicio.current !== null) base.current += (Date.now() - inicio.current) / 1000;
      inicio.current = null;
      return;
    }
    inicio.current = Date.now();
    const id = setInterval(() => {
      setDecorrido(base.current + (Date.now() - (inicio.current ?? Date.now())) / 1000);
    }, 250);
    return () => clearInterval(id);
  }, [rodando]);

  const zerar = () => {
    base.current = 0;
    inicio.current = rodando ? Date.now() : null;
    setDecorrido(0);
  };
  return { decorrido, zerar };
}

function ModoAula({ blocos, modeloId, aoSair }: { blocos: Bloco[]; modeloId: string; aoSair: () => void }) {
  const [i, setI] = useState(0);
  const [rodando, setRodando] = useState(false);
  const bloco = blocos[i]!;
  const { decorrido, zerar } = useCronometro(rodando, i);
  const agora = momento(bloco, decorrido);
  const anterior = useRef<Momento>(agora);

  useEffect(() => {
    let soltar = () => {};
    void manterTelaAcesa().then((f) => (soltar = f));
    return () => soltar();
  }, []);

  // Sinais: 1 bipe no início de cada round, 2 no intervalo, 3 no fim do bloco.
  useEffect(() => {
    const a = anterior.current;
    anterior.current = agora;
    if (!rodando) return;
    if (agora.fase === 'fim' && a.fase !== 'fim') {
      bipe(3, 660);
      setRodando(false);
    } else if (agora.fase === 'descanso' && a.fase === 'trabalho') bipe(2, 660);
    else if (agora.fase === 'trabalho' && a.fase === 'descanso') bipe(1);
  }, [agora, rodando]);

  const irPara = (n: number) => {
    setRodando(false);
    setI(Math.max(0, Math.min(blocos.length - 1, n)));
  };
  const ultimo = i === blocos.length - 1;
  const proximo = blocos[i + 1];

  const rotuloFase =
    agora.fase === 'fim' ? 'Terminou' : agora.fase === 'descanso' ? 'Intervalo' : bloco.rounds ? 'Trabalho' : 'Tempo';

  return (
    <Tela fluxo titulo={`Bloco ${i + 1} de ${blocos.length}`} aoVoltar={aoSair}>
      <div className="progresso-aula" aria-hidden="true">
        {blocos.map((b, k) => (
          <span key={b.id} className={k < i ? 'feito' : k === i ? 'atual' : ''} />
        ))}
      </div>

      <section className={`timer-card fase-${agora.fase}`}>
        <p className="eyebrow">{rotuloFase}</p>
        <p className="timer-num" aria-live="off">
          {formatar(agora.restante)}
        </p>
        {bloco.rounds ? (
          <p className="text bold">
            Round {agora.round} de {agora.total}
          </p>
        ) : null}
        <div className="timer-controls">
          <button
            type="button"
            className="round-button"
            aria-label="Zerar"
            onClick={() => {
              zerar();
            }}>
            <RotateCcw size={22} />
          </button>
          <button
            type="button"
            className="round-button big"
            aria-label={rodando ? 'Pausar' : 'Iniciar'}
            onClick={() => {
              liberarSom();
              if (!rodando && (decorrido === 0 || agora.fase === 'fim')) bipe(1);
              if (agora.fase === 'fim') zerar();
              setRodando(!rodando);
            }}>
            {rodando ? <Pause size={30} /> : <Play size={30} />}
          </button>
          <span className="round-spacer" />
        </div>
      </section>

      <Cartao>
        <p className="heading">{bloco.titulo}</p>
        <p className="text">
          {bloco.como} <Fonte>{bloco.fonte}</Fonte>
        </p>
        {bloco.dicas ? (
          <ul className="dicas">
            {bloco.dicas.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        ) : null}
      </Cartao>

      {proximo ? <p className="caption">Depois: {proximo.titulo}</p> : null}

      <div className="row push-bottom">
        <Botao tipo="suave" disabled={i === 0} onClick={() => irPara(i - 1)}>
          <ChevronLeft size={18} /> Anterior
        </Botao>
        {ultimo ? (
          <Botao onClick={() => ir('registrar', modeloId, { substituir: true })}>Registrar a aula</Botao>
        ) : (
          <Botao onClick={() => irPara(i + 1)}>
            Próximo <ChevronRight size={18} />
          </Botao>
        )}
      </div>
      {!ultimo ? (
        <button type="button" className="inline-link center" onClick={() => ir('registrar', modeloId, { substituir: true })}>
          Encerrar e registrar agora
        </button>
      ) : null}
    </Tela>
  );
}
