import { Play } from 'lucide-react';

import { SEMANAS, semana } from '@/programa/semanas';
import { complemento } from '@/programa/treino';
import { irParaSemana, treinosDaSemana } from '@/data/estado';
import { useStore } from '@/data/store';
import { ir } from '@/router';
import { Botao, Cartao, Fonte, RotuloComplemento, Tela } from '@/ui';

export function Semana({ param }: { param?: string }) {
  const { estado, mudar } = useStore();
  const n = Number(param);
  if (!SEMANAS.some((s) => s.numero === n)) {
    return (
      <Tela fluxo titulo="Semana">
        <p className="text">Semana não encontrada.</p>
      </Tela>
    );
  }
  const s = semana(n);
  const atual = estado.semanaAtual === n;
  const feitos = treinosDaSemana(estado, n).length;

  return (
    <Tela fluxo titulo={`1º ano · Seção ${s.secao}`}>
      <header className="page-head">
        <p className="eyebrow">
          Semana {n}
          {s.repeteDe ? ` · repete a semana ${s.repeteDe}` : ''} · {feitos} treino{feitos === 1 ? '' : 's'} registrado
          {feitos === 1 ? '' : 's'}
        </p>
        <h1 className="title">{s.tarefa}</h1>
      </header>

      <Cartao>
        <p className="section-label">Tarefa da semana</p>
        <p className="text">
          {s.tarefa} <Fonte>{s.fonte}</Fonte>
        </p>
        <p className="section-label">Exercícios principais</p>
        <p className="text">{s.exercicios}</p>
        <p className="caption">
          Em quase toda semana o programa repete deslocamentos, sombra, aparelhos e trabalho em dupla com luvas.
        </p>
      </Cartao>

      {s.testes ? (
        <Cartao className="aviso">
          <p className="text small">
            Semana de testes de física geral. As normas do programa são para meninos; o app não registra resultados.{' '}
            <Fonte>RUS 73–80</Fonte>
          </p>
        </Cartao>
      ) : null}

      {s.combateCondicionado ? (
        <Cartao className="aviso">
          <p className="text small">
            Combate condicionado: só para quem conhece as regras e já domina as defesas básicas e a execução correta dos
            golpes; capacete obrigatório; nunca sem você. <Fonte>RUS 39, 41</Fonte>
          </p>
        </Cartao>
      ) : null}

      {s.complementos.length > 0 ? (
        <>
          <p className="section-label">Como executar</p>
          {s.complementos.map((id) => {
            const c = complemento(id);
            if (!c) return null;
            return (
              <Cartao key={id} plano>
                <div className="bloco-head">
                  <span className="bold">{c.titulo}</span>
                  <RotuloComplemento />
                </div>
                <p className="text small">
                  {c.texto} <Fonte>{c.fonte}</Fonte>
                </p>
              </Cartao>
            );
          })}
          <p className="caption">Os complementos não mudam nenhuma data nem a ordem do programa.</p>
        </>
      ) : null}

      <div className="sticky-actions">
        {atual ? (
          <Botao onClick={() => ir('treino', String(n))}>
            <Play size={18} /> Ver treino
          </Botao>
        ) : (
          <Botao tipo="suave" onClick={() => mudar((e) => irParaSemana(e, n))}>
            Trabalhar nesta semana agora
          </Botao>
        )}
      </div>
    </Tela>
  );
}
