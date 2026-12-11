import { ClipboardCheck, Play } from 'lucide-react';

import { modulo, proximoModulo } from '@/content/curriculo';
import { avancarModulo, minutosDaAula, montarAula, moduloPronto, situacaoCriterios, sugerirProxima } from '@/data/estado';
import { useStore } from '@/data/store';
import { ir } from '@/router';
import { Botao, Cartao, Linha, Logo, Tela } from '@/ui';
import { UpdateCard } from '@/update/UpdateCard';

import { dataCurta } from './formato';

export function Inicio() {
  const { estado, mudar } = useStore();
  const m = modulo(estado.moduloAtual);
  const proxima = sugerirProxima(estado);
  const pronto = moduloPronto(estado, m.id);
  const prox = proximoModulo(m.id);
  const situacao = situacaoCriterios(estado, m.id);
  const oks = Object.values(situacao).filter((v) => v === 'ok').length;
  const ultima = [...estado.aulas].sort((a, b) => b.data.localeCompare(a.data))[0];

  return (
    <Tela>
      <header className="brand">
        <Logo />
        <span className="heading">Chelnok</span>
      </header>

      <UpdateCard />

      <section className="hero">
        <p className="eyebrow light">
          Módulo {m.numero} · {m.referencia}
        </p>
        <h2 className="heading">{m.titulo}</h2>
        {proxima ? (
          <>
            <p>
              Próxima aula: <strong>{proxima.titulo}</strong> · {proxima.semanaRus} · {minutosDaAula(montarAula(proxima))} min
            </p>
            <Botao className="light" onClick={() => ir('aula', proxima.id)}>
              <Play size={18} /> Ver plano e começar
            </Botao>
          </>
        ) : (
          <>
            <p>Confira a preparação da turma antes da primeira aula.</p>
            <Botao className="light" onClick={() => ir('modulo', m.id)}>
              <ClipboardCheck size={18} /> Conferir preparação
            </Botao>
          </>
        )}
      </section>

      {m.criterios.length > 0 ? (
        <Linha
          titulo="Critérios de passagem"
          subtitulo={`${oks} de ${m.criterios.length} com a turma ok`}
          onClick={() => ir('modulo', m.id)}
        />
      ) : null}

      {pronto ? (
        <Cartao className="ready">
          <p className="text bold">A turma cumpriu os critérios do Módulo {m.numero}.</p>
          {prox ? (
            <>
              <p className="text small muted">
                Avançar é decisão sua. O próximo é o Módulo {modulo(prox).numero}: {modulo(prox).titulo}.
              </p>
              <Botao onClick={() => mudar(avancarModulo)}>Avançar para o Módulo {modulo(prox).numero}</Botao>
            </>
          ) : (
            <p className="text small muted">
              Este é o último módulo no app por enquanto. O Módulo 3 (retos ao corpo, séries e combate
              condicionado) entra na próxima versão.
            </p>
          )}
        </Cartao>
      ) : null}

      {ultima ? (
        <Linha
          titulo="Última aula"
          subtitulo={`${dataCurta(ultima.data)} · ${ultima.nota || 'sem anotação'}`}
          onClick={() => ir('registro', ultima.id)}
        />
      ) : null}
    </Tela>
  );
}
