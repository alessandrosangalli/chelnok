import { Download, Upload } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

import { exportarBackup } from '@/data/backup';
import { formatar } from '@/aula/timer';
import { ajustarTimer, lerBackup } from '@/data/estado';
import { useStore } from '@/data/store';
import { isNative } from '@/platform';
import { Botao, Cartao, Chip, Tela } from '@/ui';
import { UpdateCard } from '@/update/UpdateCard';
import { installedVersion } from '@/update/updater';

export function Ajustes() {
  const { estado, mudar } = useStore();
  const [msg, setMsg] = useState<string | null>(null);
  const [versao, setVersao] = useState<string | null>(null);
  const arquivo = useRef<HTMLInputElement>(null);

  useEffect(() => {
    void installedVersion().then(setVersao);
  }, []);

  return (
    <Tela titulo="Ajustes">
      <UpdateCard />

      <Cartao>
        <p className="section-label">Timer dos rounds</p>
        <p className="text small muted">
          O programa não fixa a duração dos rounds. Isto é ajuste seu, usado na sombra, nas duplas e nos aparelhos.
        </p>
        <p className="text small bold">Trabalho</p>
        <div className="row">
          {[60, 120, 180].map((t) => (
            <Chip
              key={t}
              rotulo={formatar(t)}
              marcado={estado.timer.trabalho === t}
              onClick={() => mudar((e) => ajustarTimer(e, { ...e.timer, trabalho: t }))}
            />
          ))}
        </div>
        <p className="text small bold">Intervalo</p>
        <div className="row">
          {[30, 45, 60].map((t) => (
            <Chip
              key={t}
              rotulo={formatar(t)}
              marcado={estado.timer.descanso === t}
              onClick={() => mudar((e) => ajustarTimer(e, { ...e.timer, descanso: t }))}
            />
          ))}
        </div>
      </Cartao>

      <Cartao>
        <p className="section-label">Backup</p>
        <p className="text small muted">
          Os dados ficam só neste aparelho. Exporte de vez em quando e guarde o arquivo em outro lugar.
        </p>
        <Botao
          tipo="suave"
          onClick={async () => {
            try {
              setMsg(`Backup salvo em ${await exportarBackup(estado)}`);
            } catch {
              setMsg('Não foi possível salvar o backup.');
            }
          }}>
          <Download size={18} /> Exportar backup
        </Botao>
        <Botao tipo="suave" onClick={() => arquivo.current?.click()}>
          <Upload size={18} /> Importar backup
        </Botao>
        <input
          ref={arquivo}
          type="file"
          accept="application/json,.json"
          hidden
          onChange={async (e) => {
            const f = e.target.files?.[0];
            e.target.value = '';
            if (!f) return;
            const novo = lerBackup(await f.text());
            if (!novo) {
              setMsg('Esse arquivo não é um backup do Chelnok.');
              return;
            }
            if (!confirm(`Substituir os dados deste aparelho pelo backup (${novo.treinos.length} treinos)?`)) return;
            mudar(() => novo);
            setMsg('Backup importado.');
          }}
        />
        {msg ? <p className="text small">{msg}</p> : null}
      </Cartao>

      <Cartao plano>
        <p className="section-label">Fonte principal</p>
        <ul className="lista small">
          <li>
            <span className="fonte base">RUS</span> Korzhenevsky e Kurguzov, programa-modelo russo da etapa de preparação
            inicial (Moscou, 2021). Decide duração, carga, ordem, semanas, testes e regras
          </li>
        </ul>
        <p className="section-label">Complemento</p>
        <p className="text small muted">Só onde o programa russo não diz nada. Se contradizem o programa, vale o programa.</p>
        <ul className="lista small">
          <li>
            <span className="fonte">OST</span> Ostyanov, <i>Teaching and Training Boxers</i> (2020; original russo, 2011)
          </li>
          <li>
            <span className="fonte">AIBA</span> <i>AIBA Coaches Manual</i> (2010)
          </li>
          <li>
            <span className="fonte">CUB</span> Comisión Nacional de Boxeo, <i>PIPD Boxeo</i> (Cuba, 2016)
          </li>
        </ul>
        <p className="caption">Números entre colchetes são as páginas impressas. Em vermelho, o programa russo.</p>
      </Cartao>

      <p className="caption center">Chelnok {isNative ? (versao ?? '') : '(versão web)'}</p>
    </Tela>
  );
}
