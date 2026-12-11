import { Check } from 'lucide-react';

import { CHECKLIST_M0, MODULOS, modulo, proximoModulo } from '@/content/curriculo';
import type { ModuloId } from '@/content/types';
import {
  avancarModulo,
  errosFrequentes,
  escolherModulo,
  marcarChecklist,
  minutosDaAula,
  montarAula,
  moduloPronto,
  situacaoCriterios,
} from '@/data/estado';
import { useStore } from '@/data/store';
import { ir } from '@/router';
import { Botao, Cartao, Fonte, Linha, Tela } from '@/ui';

import { ROTULO } from './formato';

export function Modulo({ param }: { param?: string }) {
  const { estado, mudar } = useStore();
  const id = (MODULOS.some((m) => m.id === param) ? param : estado.moduloAtual) as ModuloId;
  const m = modulo(id);
  const atual = estado.moduloAtual === id;
  const situacao = situacaoCriterios(estado, id);
  const erros = errosFrequentes(estado, id);
  const pronto = moduloPronto(estado, id);
  const prox = proximoModulo(id);

  return (
    <Tela fluxo titulo={`Módulo ${m.numero}`}>
      <header className="page-head">
        <p className="eyebrow">Referência: {m.referencia}</p>
        <h1 className="title">{m.titulo}</h1>
        <p className="text muted">{m.resumo}</p>
      </header>

      {id === 'm0' ? (
        <Cartao>
          <p className="section-label">Antes da primeira aula</p>
          {CHECKLIST_M0.map((item) => (
            <label key={item.id} className="check-row">
              <input
                type="checkbox"
                checked={!!estado.checklistM0[item.id]}
                onChange={(e) => mudar((s) => marcarChecklist(s, item.id, e.target.checked))}
              />
              <span>
                {item.texto} <Fonte>{item.fonte}</Fonte>
              </span>
            </label>
          ))}
        </Cartao>
      ) : (
        m.conteudo.map((sec) => (
          <Cartao key={sec.titulo} plano>
            <p className="section-label">{sec.titulo}</p>
            <ul className="lista">
              {sec.itens.map((it) => (
                <li key={it.texto}>
                  {it.texto} <Fonte>{it.fonte}</Fonte>
                </li>
              ))}
            </ul>
          </Cartao>
        ))
      )}

      {m.aulas.length > 0 ? (
        <>
          <p className="section-label">Aulas do módulo</p>
          {m.aulas.map((a, i) => {
            const vezes = estado.aulas.filter((x) => x.modeloId === a.id).length;
            return (
              <Linha
                key={a.id}
                titulo={`${i + 1}. ${a.titulo}`}
                subtitulo={`${a.semanaRus} · ${minutosDaAula(montarAula(a))} min · ${vezes === 0 ? 'ainda não dada' : `dada ${vezes}×`}`}
                onClick={() => ir('aula', a.id)}
              />
            );
          })}
        </>
      ) : null}

      {m.criterios.length > 0 ? (
        <Cartao>
          <p className="section-label">Critérios de passagem</p>
          {m.criterios.map((c) => {
            const v = situacao[c.id];
            return (
              <div key={c.id} className="crit-row">
                <span>
                  {c.texto} <Fonte>{c.fonte}</Fonte>
                </span>
                <span className={`status ${v ?? 'vazio'}`}>{v ? ROTULO[v] : 'sem marca'}</span>
              </div>
            );
          })}
          <p className="caption">Vale a marca mais recente de cada critério. {m.origem}</p>
        </Cartao>
      ) : (
        <p className="caption">{m.origem}</p>
      )}

      {erros.length > 0 ? (
        <Cartao plano>
          <p className="section-label">Erros mais vistos nas últimas aulas</p>
          <ul className="lista">
            {erros.slice(0, 5).map((e) => (
              <li key={e.erro}>
                {e.erro} <span className="muted">· {e.vezes}×</span>
              </li>
            ))}
          </ul>
        </Cartao>
      ) : null}

      {atual && pronto && prox ? (
        <Botao onClick={() => mudar(avancarModulo)}>
          <Check size={18} /> Avançar para o Módulo {modulo(prox).numero}
        </Botao>
      ) : null}
      {!atual ? (
        <Botao tipo="suave" onClick={() => mudar((s) => escolherModulo(s, id))}>
          Trabalhar neste módulo agora
        </Botao>
      ) : null}
    </Tela>
  );
}
