import { App as CapApp } from '@capacitor/app';
import { useEffect } from 'react';

import { StoreProvider } from '@/data/store';
import { isNative } from '@/platform';
import { noInicio, rodarVoltar, useRota, voltar, type Nome } from '@/router';
import { Ajustes } from '@/screens/Ajustes';
import { Aula } from '@/screens/Aula';
import { Curriculo } from '@/screens/Curriculo';
import { Diario, Registro } from '@/screens/Diario';
import { Inicio } from '@/screens/Inicio';
import { Modulo } from '@/screens/Modulo';
import { Registrar } from '@/screens/Registrar';
import { BarraDeAbas } from '@/ui';

const TELAS: Record<Nome, (p: { param?: string }) => React.JSX.Element> = {
  inicio: Inicio,
  curriculo: Curriculo,
  diario: Diario,
  ajustes: Ajustes,
  modulo: Modulo,
  aula: Aula,
  registrar: Registrar,
  registro: Registro,
};

// Botão voltar do Android: respeita subetapas abertas, volta uma tela; no início, fecha o app.
function useVoltarAndroid() {
  useEffect(() => {
    if (!isNative) return;
    const sub = CapApp.addListener('backButton', () => {
      if (rodarVoltar()) return;
      if (noInicio()) void CapApp.exitApp();
      else voltar();
    });
    return () => void sub.then((s) => s.remove());
  }, []);
}

export function App() {
  useVoltarAndroid();
  const rota = useRota();
  const Tela = TELAS[rota.nome];
  return (
    <StoreProvider>
      <Tela key={`${rota.nome}/${rota.param ?? ''}`} param={rota.param} />
      <BarraDeAbas nome={rota.nome} />
    </StoreProvider>
  );
}
