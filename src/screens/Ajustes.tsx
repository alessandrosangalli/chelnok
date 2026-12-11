import { Download, Upload } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

import { exportarBackup } from '@/data/backup';
import { lerBackup } from '@/data/estado';
import { useStore } from '@/data/store';
import { isNative } from '@/platform';
import { Botao, Cartao, Tela } from '@/ui';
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
            if (!confirm(`Substituir os dados deste aparelho pelo backup (${novo.aulas.length} aulas)?`)) return;
            mudar(() => novo);
            setMsg('Backup importado.');
          }}
        />
        {msg ? <p className="text small">{msg}</p> : null}
      </Cartao>

      <Cartao plano>
        <p className="section-label">Fontes</p>
        <ul className="lista small">
          <li>
            <b>OST</b> Ostyanov, <i>Teaching and Training Boxers</i> (2020)
          </li>
          <li>
            <b>RUS</b> Korzhenevsky e Kurguzov, programa-modelo russo da etapa inicial (2021)
          </li>
          <li>
            <b>CUB</b> Comisión Nacional de Boxeo, <i>PIPD Boxeo</i> (Cuba, 2016)
          </li>
          <li>
            <b>AIBA</b> <i>AIBA Coaches Manual</i> (2010)
          </li>
        </ul>
        <p className="caption">Números entre colchetes são as páginas impressas. "síntese" é decisão de desenho do app.</p>
      </Cartao>

      <p className="caption center">Chelnok {isNative ? (versao ?? '') : '(versão web)'}</p>
    </Tela>
  );
}
