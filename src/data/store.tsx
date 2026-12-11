import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';

import { ESTADO_INICIAL, lerBackup, type Estado } from './estado';

// Tudo fica no aparelho: um único JSON no localStorage (no Android, dentro do
// WebView do app). O volume é pequeno: algumas centenas de aulas por ano.
const CHAVE = 'chelnok:estado';

type KeyValue = Pick<Storage, 'getItem' | 'setItem'>;

export function carregar(kv: KeyValue = localStorage): Estado {
  const raw = kv.getItem(CHAVE);
  return (raw && lerBackup(raw)) || ESTADO_INICIAL;
}

export function salvar(estado: Estado, kv: KeyValue = localStorage) {
  kv.setItem(CHAVE, JSON.stringify(estado));
}

type Store = {
  estado: Estado;
  mudar: (fn: (e: Estado) => Estado) => void;
};

const Ctx = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [estado, setEstado] = useState(() => carregar());
  const mudar = useCallback((fn: (e: Estado) => Estado) => {
    setEstado((e) => {
      const novo = fn(e);
      salvar(novo);
      return novo;
    });
  }, []);
  return <Ctx.Provider value={{ estado, mudar }}>{children}</Ctx.Provider>;
}

export function useStore(): Store {
  const s = useContext(Ctx);
  if (!s) throw new Error('useStore fora do StoreProvider');
  return s;
}
