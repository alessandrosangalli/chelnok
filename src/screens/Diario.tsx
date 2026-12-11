import { semana } from '@/programa/semanas';
import { CRITERIOS_TECNICA } from '@/programa/treino';
import { apagarTreino } from '@/data/estado';
import { useStore } from '@/data/store';
import { ir, voltar } from '@/router';
import { Botao, Cartao, Linha, Tela } from '@/ui';

import { dataCurta, dataLonga, ROTULO } from './formato';

export function Diario() {
  const { estado } = useStore();
  const treinos = [...estado.treinos].sort((a, b) => b.data.localeCompare(a.data));

  return (
    <Tela titulo="Diário" sobretitulo={`${treinos.length} ${treinos.length === 1 ? 'treino' : 'treinos'}`}>
      {treinos.length === 0 ? (
        <p className="text muted">Os treinos que você registrar aparecem aqui.</p>
      ) : (
        treinos.map((t) => (
          <Linha
            key={t.id}
            titulo={`Semana ${t.semana}`}
            subtitulo={`${dataCurta(t.data)}${t.nota ? ` · ${t.nota}` : ''}`}
            onClick={() => ir('registro', t.id)}
          />
        ))
      )}
    </Tela>
  );
}

export function Registro({ param }: { param?: string }) {
  const { estado, mudar } = useStore();
  const t = estado.treinos.find((x) => x.id === param);
  if (!t) {
    return (
      <Tela fluxo titulo="Treino">
        <p className="text">Treino não encontrado.</p>
      </Tela>
    );
  }
  const marcados = CRITERIOS_TECNICA.filter((c) => t.tecnica[c.id]);

  return (
    <Tela fluxo titulo={`Semana ${t.semana}`}>
      <header className="page-head">
        <p className="eyebrow">{dataLonga(t.data)}</p>
        <h1 className="title">{semana(t.semana).tarefa}</h1>
      </header>
      {t.nota ? (
        <Cartao plano>
          <p className="text">{t.nota}</p>
        </Cartao>
      ) : null}
      <Cartao>
        <p className="section-label">Técnica</p>
        {marcados.length === 0 ? <p className="text small muted">Nada marcado neste treino.</p> : null}
        {marcados.map((c) => (
          <div key={c.id} className="crit-row">
            <span>{c.texto}</span>
            <span className={`status ${t.tecnica[c.id]}`}>{ROTULO[t.tecnica[c.id]!]}</span>
          </div>
        ))}
      </Cartao>
      <Botao
        tipo="perigo"
        onClick={() => {
          if (!confirm('Apagar o registro deste treino?')) return;
          mudar((e) => apagarTreino(e, t.id));
          voltar();
        }}>
        Apagar registro
      </Botao>
    </Tela>
  );
}
