import { Play, ShieldCheck } from 'lucide-react';

import { semana, TOTAL_SEMANAS_ANO1, ULTIMA_SEMANA_NO_APP } from '@/programa/semanas';
import { TREINOS_POR_SEMANA } from '@/programa/treino';
import { avancarSemana, proximoTreino, segurancaCompleta, semanaCompleta, treinosDaSemana } from '@/data/estado';
import { useStore } from '@/data/store';
import { ir } from '@/router';
import { Botao, Cartao, Fonte, Linha, Logo, Tela } from '@/ui';
import { UpdateCard } from '@/update/UpdateCard';

import { dataCurta } from './formato';

export function Inicio() {
  const { estado, mudar } = useStore();
  const s = semana(estado.semanaAtual);
  const feitos = treinosDaSemana(estado, s.numero).length;
  const completa = semanaCompleta(estado);
  const ultima = [...estado.treinos].sort((a, b) => b.data.localeCompare(a.data))[0];

  return (
    <Tela>
      <header className="brand">
        <Logo />
        <span className="heading">Chelnok</span>
      </header>

      <UpdateCard />

      {!segurancaCompleta(estado) ? (
        <Linha
          Icone={ShieldCheck}
          titulo="Confira as regras de segurança"
          subtitulo="Antes do primeiro treino: exame médico, sala, capacete, regras da turma"
          onClick={() => ir('seguranca')}
        />
      ) : null}

      <section className="hero">
        <p className="eyebrow light">
          1º ano · Seção {s.secao} · Semana {s.numero} de {TOTAL_SEMANAS_ANO1}
        </p>
        <h2 className="heading">{s.tarefa}</h2>
        {s.repeteDe ? <p className="small">O programa manda repetir a semana {s.repeteDe}.</p> : null}
        <p>
          Treino {completa ? feitos + 1 : proximoTreino(estado)} · {feitos} de {TREINOS_POR_SEMANA} feitos nesta semana
        </p>
        <Botao className="light" onClick={() => ir('treino', String(s.numero))}>
          <Play size={18} /> Ver treino e começar
        </Botao>
      </section>

      {s.combateCondicionado ? (
        <Cartao className="aviso">
          <p className="text small">
            Semana com combate condicionado: só para quem conhece as regras e já domina as defesas básicas e a execução
            correta dos golpes, sempre de capacete e com você presente. <Fonte>RUS 39, 41</Fonte>
          </p>
        </Cartao>
      ) : null}

      {completa ? (
        <Cartao className="ready">
          <p className="text bold">A semana {s.numero} já teve {feitos} treinos.</p>
          {s.numero < ULTIMA_SEMANA_NO_APP ? (
            <>
              <p className="text small muted">Passar para a semana {s.numero + 1} ou repetir esta é decisão sua.</p>
              <Botao onClick={() => mudar(avancarSemana)}>Ir para a semana {s.numero + 1}</Botao>
            </>
          ) : (
            <p className="text small muted">
              Esta é a última semana da Seção I. As semanas 19 a 46 entram na próxima versão do app.
            </p>
          )}
        </Cartao>
      ) : null}

      <Linha titulo={`Semana ${s.numero}`} subtitulo="Exercícios, tarefa e complementos" onClick={() => ir('semana', String(s.numero))} />

      {ultima ? (
        <Linha
          titulo="Último treino"
          subtitulo={`${dataCurta(ultima.data)} · semana ${ultima.semana}${ultima.nota ? ` · ${ultima.nota}` : ''}`}
          onClick={() => ir('registro', ultima.id)}
        />
      ) : null}
    </Tela>
  );
}
