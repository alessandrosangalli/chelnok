import { Play } from 'lucide-react';

import { SEMANAS, semana } from '@/programa/semanas';
import { complementosDaSemana } from '@/programa/treino';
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
  const comps = complementosDaSemana(n);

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
        <p className="section-label">Do que a semana nomeia</p>
        <ul className="lista small">
          <li>Sombra: {s.itens.sombra ? 'sim' : 'não'}</li>
          <li>Dupla com luvas: {s.itens.dupla.length ? 'sim' : 'não'}</li>
          <li>Combate condicionado: {s.itens.condicionado ? 'sim' : 'não'}</li>
          <li>Aparelhos: {s.itens.aparelhos ? 'sim' : 'não'}</li>
        </ul>
      </Cartao>

      {s.itens.testes ? (
        <Cartao className="aviso">
          <p className="text small">
            Semana de testes de controle de física geral. As normas do programa são para meninos; para adultos ele não traz
            normas, e o app não registra resultados. <Fonte>RUS 127–130</Fonte>
          </p>
        </Cartao>
      ) : null}

      {s.itens.condicionado ? (
        <Cartao className="aviso">
          <p className="text small">
            Combate condicionado: só para quem conhece as regras e já domina as defesas básicas e a execução correta dos
            golpes; capacete obrigatório; nunca sem você. <Fonte>RUS 39, 41</Fonte>
          </p>
        </Cartao>
      ) : null}

      {comps.length > 0 ? (
        <>
          <p className="section-label">Como executar</p>
          {comps.map((c) => {
            return (
              <Cartao key={c.id} plano>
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
          <p className="caption">
            O programa russo não descreve a execução; estes trechos vêm das outras fontes e não mudam nenhuma data nem a
            ordem do programa. Quais aparecem em cada semana é decisão do app, pelos termos da semana.
          </p>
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
