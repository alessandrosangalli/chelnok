import { BookOpen, ShieldCheck } from 'lucide-react';

import { SECOES, SEMANAS, semana } from '@/programa/semanas';
import { CARGA_ANO1, TABELA_12, TEMAS_TEORICOS } from '@/programa/treino';
import { FICHAS } from '@/programa/tecnicas';
import { treinosDaSemana } from '@/data/estado';
import { useStore } from '@/data/store';
import { ir } from '@/router';
import { Cartao, Fonte, Linha, Tela } from '@/ui';

export function Programa() {
  const { estado } = useStore();

  return (
    <Tela titulo="Programa" sobretitulo="Programa-modelo russo · etapa inicial">
      <p className="text small muted">
        O programa russo decide duração, carga, ordem dos conteúdos e semanas. As outras fontes só complementam onde
        ele não diz nada, sempre com o rótulo Complemento.
      </p>

      <Cartao plano>
        <p className="section-label">1º ano</p>
        <p className="text small">
          {CARGA_ANO1.texto}. <Fonte>{CARGA_ANO1.fonte}</Fonte>
        </p>
        <p className="text small">Sem periodização na etapa inicial: a própria etapa é o período preparatório. <Fonte>RUS 15</Fonte></p>
      </Cartao>

      {SECOES.map((sec) => (
        <section key={sec.id} className="parte">
          <p className="section-label">
            Seção {sec.id} · {sec.meses} · {sec.semanas}
          </p>
          <Cartao plano>
            <p className="text small">
              {sec.conteudo} <Fonte>{sec.fonte}</Fonte>
            </p>
            <p className="text small muted">Atenção: {sec.atencao}</p>
          </Cartao>
          {sec.id === 'I' ? (
            SEMANAS.map((x) => {
              const s = semana(x.numero);
              const n = treinosDaSemana(estado, s.numero).length;
              return (
                <Linha
                  key={s.numero}
                  titulo={`Semana ${s.numero}${s.repeteDe ? ` (= sem. ${s.repeteDe})` : ''}`}
                  subtitulo={`${s.tarefa}${n ? ` · ${n} treino${n > 1 ? 's' : ''}` : ''}`}
                  direita={s.numero === estado.semanaAtual ? <span className="badge">agora</span> : null}
                  onClick={() => ir('semana', String(s.numero))}
                />
              );
            })
          ) : (
            <p className="caption">As semanas da Seção II entram na próxima versão do app.</p>
          )}
        </section>
      ))}

      <Cartao plano>
        <p className="section-label">Volume semanal do 1º ano (Tabela 12)</p>
        {TABELA_12.map((l) => (
          <div key={l.categoria} className="crit-row">
            <span className="small">{l.rotulo}</span>
            <span className="small bold">{l.minSemana} min</span>
          </div>
        ))}
        <p className="caption">
          O app divide cada linha por 4 treinos. <Fonte>RUS 60–61</Fonte>
        </p>
      </Cartao>

      <Cartao plano>
        <p className="section-label">Temas da preparação teórica</p>
        <ul className="lista small">
          {TEMAS_TEORICOS.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <p className="caption">
          Dados durante o treino e em aulas teóricas próprias. <Fonte>RUS 89–91</Fonte>
        </p>
      </Cartao>

      <p className="section-label">Fichas técnicas</p>
      <p className="caption">
        Como executar, erros, exercícios e tarefas em dupla de cada técnica das semanas 1–18. Complemento de Ostyanov e
        da AIBA; o programa russo só nomeia as técnicas.
      </p>
      {FICHAS.map((f) => (
        <Linha key={f.id} Icone={BookOpen} titulo={f.titulo} subtitulo={f.noPrograma} onClick={() => ir('tecnica', f.id)} />
      ))}

      <Linha Icone={ShieldCheck} titulo="Segurança e competição" subtitulo="Regras do programa" onClick={() => ir('seguranca')} />
    </Tela>
  );
}
