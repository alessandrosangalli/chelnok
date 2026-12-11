import { REGRAS_COMPETICAO, REGRAS_SEGURANCA } from '@/programa/treino';
import { marcarSeguranca } from '@/data/estado';
import { useStore } from '@/data/store';
import { Cartao, Fonte, RotuloComplemento, Tela } from '@/ui';

export function Seguranca() {
  const { estado, mudar } = useStore();
  const base = REGRAS_SEGURANCA.filter((r) => !r.complemento);
  const compl = REGRAS_SEGURANCA.filter((r) => r.complemento);

  return (
    <Tela fluxo titulo="Segurança">
      <header className="page-head">
        <h1 className="title">Regras de segurança</h1>
        <p className="text small muted">
          Confira antes do primeiro treino. Só treina quem passou pelo exame médico, foi considerado apto e recebeu as
          instruções. <Fonte>RUS 39</Fonte>
        </p>
      </header>

      <Cartao>
        {base.map((r) => (
          <label key={r.id} className="check-row">
            <input
              type="checkbox"
              checked={!!estado.seguranca[r.id]}
              onChange={(e) => mudar((s) => marcarSeguranca(s, r.id, e.target.checked))}
            />
            <span>
              {r.texto} <Fonte>{r.fonte}</Fonte>
            </span>
          </label>
        ))}
      </Cartao>

      {compl.map((r) => (
        <Cartao key={r.id} plano>
          <div className="bloco-head">
            <span className="bold">Equipamento</span>
            <RotuloComplemento />
          </div>
          <label className="check-row">
            <input
              type="checkbox"
              checked={!!estado.seguranca[r.id]}
              onChange={(e) => mudar((s) => marcarSeguranca(s, r.id, e.target.checked))}
            />
            <span>
              {r.texto} <Fonte>{r.fonte}</Fonte>
            </span>
          </label>
        </Cartao>
      ))}

      <Cartao plano>
        <p className="section-label">Combate de treino</p>
        <p className="text small">
          Só participam alunos que conhecem as regras e já dominam as defesas básicas e a execução correta dos golpes.
          Iniciantes treinam a técnica nos aparelhos, sob sua orientação. <Fonte>RUS 39</Fonte>
        </p>
      </Cartao>

      <Cartao plano>
        <p className="section-label">Competição</p>
        <ul className="lista small">
          {REGRAS_COMPETICAO.map((r) => (
            <li key={r.texto}>
              {r.texto} <Fonte>{r.fonte}</Fonte>
            </li>
          ))}
        </ul>
      </Cartao>
    </Tela>
  );
}
