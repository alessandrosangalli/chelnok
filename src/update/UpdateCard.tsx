import { useEffect, useState } from 'react';

import { Botao, Cartao } from '@/ui';

import type { Manifest } from './manifest';
import { checkForUpdate, installUpdate } from './updater';

// Aviso de versão nova na tela inicial (só no Android). Some se não houver.
export function UpdateCard() {
  const [update, setUpdate] = useState<Manifest | null>(null);
  const [progress, setProgress] = useState<number | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    void checkForUpdate().then(setUpdate);
  }, []);

  if (!update) return null;
  const busy = progress !== null;

  return (
    <Cartao>
      <p className="text bold">Nova versão disponível ({update.version})</p>
      {update.notes ? <p className="text muted">{update.notes}</p> : null}
      {busy ? (
        <div className="progress-bar" role="progressbar" aria-valuenow={Math.round(progress * 100)}>
          <div style={{ width: `${Math.round(progress * 100)}%` }} />
        </div>
      ) : null}
      {failed ? <p className="text small muted">Não foi possível baixar agora. Verifique a internet e tente de novo.</p> : null}
      <Botao
        disabled={busy}
        onClick={async () => {
          setFailed(false);
          setProgress(0);
          try {
            await installUpdate(update, setProgress);
          } catch {
            setFailed(true);
          } finally {
            setProgress(null);
          }
        }}>
        {busy ? `Baixando... ${Math.round((progress ?? 0) * 100)}%` : failed ? 'Tentar de novo' : 'Atualizar'}
      </Botao>
    </Cartao>
  );
}
