import { MODULOS } from '@/content/curriculo';
import { moduloPronto } from '@/data/estado';
import { useStore } from '@/data/store';
import { ir } from '@/router';
import { Linha, Tela } from '@/ui';

export function Curriculo() {
  const { estado } = useStore();
  const atual = MODULOS.findIndex((m) => m.id === estado.moduloAtual);

  return (
    <Tela titulo="Currículo" sobretitulo="Adultos iniciantes">
      <p className="text small muted">
        Base: escola russa. A ordem e as semanas seguem o plano do 1º ano do programa russo; Ostyanov detalha a
        técnica. AIBA e o programa cubano entram só como complemento. O avanço é por domínio: a semana é referência,
        não prazo.
      </p>
      {MODULOS.map((m, i) => {
        const status = estado.concluidos[m.id]
          ? 'concluído'
          : i === atual
            ? moduloPronto(estado, m.id)
              ? 'atual · pronto'
              : 'atual'
            : i < atual
              ? 'pulado'
              : 'próximo';
        return (
          <Linha
            key={m.id}
            titulo={`${m.numero}. ${m.titulo}`}
            subtitulo={`${m.referencia} · ${status}`}
            direita={i === atual ? <span className="badge">agora</span> : null}
            onClick={() => ir('modulo', m.id)}
          />
        );
      })}
      <p className="caption">Módulos 3 a 8 entram nas próximas versões.</p>
    </Tela>
  );
}
