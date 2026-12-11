import { BookOpen, ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';

import { bipe, liberarSom, manterTelaAcesa } from '@/aula/sinal';
import { formatar, momento, type Momento } from '@/aula/timer';
import { SEMANAS, semana } from '@/programa/semanas';
import { CARGA_ANO1, DECISOES_DO_TREINO, montarTreino } from '@/programa/treino';
import type { Bloco, Parte } from '@/programa/types';
import { distribuicao, minutosPlanejados, proximoTreino } from '@/data/estado';
import { useStore } from '@/data/store';
import { ChipsFichas, FolhaFichas } from '@/screens/Ficha';
import { ir } from '@/router';
import { Botao, Cartao, Fonte, Tela } from '@/ui';

const PARTES: { parte: Parte; titulo: string }[] = [
  { parte: 'preparatoria', titulo: 'Parte preparatória' },
  { parte: 'principal', titulo: 'Parte principal' },
  { parte: 'final', titulo: 'Parte final' },
];

const fmtMin = (m: number) => `${String(m).replace('.', ',')} min`;

function duracao(b: Bloco): string {
  if (b.rounds) {
    const { n, trabalho, descanso } = b.rounds;
    return `${fmtMin(b.min)} · ${n} × ${formatar(trabalho)}, intervalo ${formatar(descanso)}`;
  }
  return fmtMin(b.min);
}

export function Treino({ param }: { param?: string }) {
  const { estado } = useStore();
  const [emAula, setEmAula] = useState(false);
  const sair = useCallback(() => setEmAula(false), []);
  const n = Number(param);

  if (!SEMANAS.some((s) => s.numero === n)) {
    return (
      <Tela fluxo titulo="Treino">
        <p className="text">Semana não encontrada.</p>
      </Tela>
    );
  }
  const s = semana(n);
  const blocos = montarTreino(n, estado.timer);
  const numTreino = n === estado.semanaAtual ? proximoTreino(estado) : null;

  if (emAula) return <ModoAula blocos={blocos} semana={n} aoSair={sair} />;

  return (
    <Tela fluxo titulo={`Semana ${n} · treino${numTreino ? ` ${numTreino}` : ''}`}>
      <header className="page-head">
        <p className="eyebrow">
          1º ano · Seção {s.secao} · cerca de {Math.round(minutosPlanejados(blocos))} min
        </p>
        <h1 className="title">{s.tarefa}</h1>
      </header>

      <Cartao plano>
        <p className="section-label">Distribuição do treino (Tabela 12)</p>
        {distribuicao(blocos).map((l) => (
          <div key={l.categoria} className="crit-row">
            <span className="small">{l.rotulo}</span>
            <span className="small bold nowrap">
              {fmtMin(l.min)} <span className="caption">/ {fmtMin(l.alvo)}</span>
            </span>
          </div>
        ))}
        <p className="caption">
          Neste treino / minutos semanais da linha divididos por 4 (decisão do app). <Fonte>RUS 60</Fonte> {CARGA_ANO1.texto}.{' '}
          <Fonte>{CARGA_ANO1.fonte}</Fonte>
        </p>
      </Cartao>

      {PARTES.map(({ parte, titulo }) => (
        <section key={parte} className="parte">
          <p className="section-label">{titulo}</p>
          {blocos
            .filter((b) => b.parte === parte)
            .map((b) => (
              <Cartao key={b.id} className={b.semConteudo ? 'sem-conteudo' : undefined}>
                <div className="bloco-head">
                  <span className="bold">{b.titulo}</span>
                  <span className="caption">{duracao(b)}</span>
                </div>
                {b.semConteudo ? <span className="tag-sem">A fonte não diz o conteúdo nesta semana</span> : null}
                <p className="text small">
                  {b.como} <Fonte>{b.fonte}</Fonte>
                </p>
                {['escola', 'duplas', 'aparelhos'].includes(b.id) && !b.semConteudo ? <ChipsFichas semana={n} /> : null}
                {b.decisao ? (
                  <p className="decisao">
                    <span className="tag-decisao">Decisão do app</span> {b.decisao}
                  </p>
                ) : null}
              </Cartao>
            ))}
        </section>
      ))}

      <Cartao plano>
        <p className="section-label">
          <span className="tag-decisao">Decisão do app</span> O que a fonte não fixa
        </p>
        <ul className="lista small">
          {DECISOES_DO_TREINO.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
        <p className="caption">
          Rounds agora: {formatar(estado.timer.trabalho)} de trabalho e {formatar(estado.timer.descanso)} de intervalo.
        </p>
      </Cartao>

      <div className="sticky-actions">
        <Botao
          onClick={() => {
            liberarSom();
            setEmAula(true);
          }}>
          <Play size={18} /> Começar o treino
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

function ModoAula({ blocos, semana, aoSair }: { blocos: Bloco[]; semana: number; aoSair: () => void }) {
  const [i, setI] = useState(0);
  const [fichasAbertas, setFichasAbertas] = useState(false);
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
        {bloco.semConteudo ? <span className="tag-sem">A fonte não diz o conteúdo nesta semana</span> : null}
        <p className="text">
          {bloco.como} <Fonte>{bloco.fonte}</Fonte>
        </p>
      </Cartao>

      {['escola', 'duplas', 'aparelhos'].includes(bloco.id) ? (
        <Botao tipo="suave" onClick={() => setFichasAbertas(true)}>
          <BookOpen size={18} /> Fichas técnicas da semana
        </Botao>
      ) : null}

      {proximo ? <p className="caption">Depois: {proximo.titulo}</p> : null}

      {fichasAbertas ? <FolhaFichas semana={semana} aoFechar={() => setFichasAbertas(false)} /> : null}

      <div className="row push-bottom">
        <Botao tipo="suave" disabled={i === 0} onClick={() => irPara(i - 1)}>
          <ChevronLeft size={18} /> Anterior
        </Botao>
        {ultimo ? (
          <Botao onClick={() => ir('registrar', String(semana), { substituir: true })}>Registrar o treino</Botao>
        ) : (
          <Botao onClick={() => irPara(i + 1)}>
            Próximo <ChevronRight size={18} />
          </Botao>
        )}
      </div>
      {!ultimo ? (
        <button type="button" className="inline-link center" onClick={() => ir('registrar', String(semana), { substituir: true })}>
          Encerrar e registrar agora
        </button>
      ) : null}
    </Tela>
  );
}
