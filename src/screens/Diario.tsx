import { aulaModelo, modulo } from '@/content/curriculo';
import { apagarAula } from '@/data/estado';
import { useStore } from '@/data/store';
import { ir, voltar } from '@/router';
import { Botao, Cartao, Linha, Tela } from '@/ui';

import { dataCurta, dataLonga, ROTULO } from './formato';

export function Diario() {
  const { estado } = useStore();
  const aulas = [...estado.aulas].sort((a, b) => b.data.localeCompare(a.data));

  return (
    <Tela titulo="Diário" sobretitulo={`${aulas.length} ${aulas.length === 1 ? 'aula' : 'aulas'}`}>
      {aulas.length === 0 ? (
        <p className="text muted">As aulas que você registrar aparecem aqui.</p>
      ) : (
        aulas.map((a) => (
          <Linha
            key={a.id}
            titulo={aulaModelo(a.modeloId)?.titulo ?? a.modeloId}
            subtitulo={`${dataCurta(a.data)} · Módulo ${modulo(a.modulo).numero}${a.nota ? ` · ${a.nota}` : ''}`}
            onClick={() => ir('registro', a.id)}
          />
        ))
      )}
    </Tela>
  );
}

export function Registro({ param }: { param?: string }) {
  const { estado, mudar } = useStore();
  const a = estado.aulas.find((x) => x.id === param);
  if (!a) {
    return (
      <Tela fluxo titulo="Aula">
        <p className="text">Aula não encontrada.</p>
      </Tela>
    );
  }
  const m = modulo(a.modulo);
  const marcados = m.criterios.filter((c) => a.criterios[c.id]);

  return (
    <Tela fluxo titulo={`Módulo ${m.numero}`}>
      <header className="page-head">
        <p className="eyebrow">{dataLonga(a.data)}</p>
        <h1 className="title">{aulaModelo(a.modeloId)?.titulo ?? a.modeloId}</h1>
      </header>
      {a.nota ? (
        <Cartao plano>
          <p className="text">{a.nota}</p>
        </Cartao>
      ) : null}
      <Cartao>
        <p className="section-label">Critérios</p>
        {marcados.length === 0 ? <p className="text small muted">Nenhum critério marcado nesta aula.</p> : null}
        {marcados.map((c) => (
          <div key={c.id} className="crit-row">
            <span>{c.texto}</span>
            <span className={`status ${a.criterios[c.id]}`}>{ROTULO[a.criterios[c.id]!]}</span>
          </div>
        ))}
      </Cartao>
      {a.erros.length > 0 ? (
        <Cartao>
          <p className="section-label">Erros vistos</p>
          <ul className="lista">
            {a.erros.map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ul>
        </Cartao>
      ) : null}
      <Botao
        tipo="perigo"
        onClick={() => {
          if (!confirm('Apagar o registro desta aula?')) return;
          mudar((s) => apagarAula(s, a.id));
          voltar();
        }}>
        Apagar registro
      </Botao>
    </Tela>
  );
}
