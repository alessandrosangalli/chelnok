import { App as CapApp } from '@capacitor/app';
import { useEffect } from 'react';

import { StoreProvider } from '@/data/store';
import { isNative } from '@/platform';
import { noInicio, rodarVoltar, useRota, voltar, type Nome } from '@/router';
import { Ajustes } from '@/screens/Ajustes';
import { Diario, Registro } from '@/screens/Diario';
import { Ficha } from '@/screens/Ficha';
import { Inicio } from '@/screens/Inicio';
import { Programa } from '@/screens/Programa';
import { Registrar } from '@/screens/Registrar';
import { Seguranca } from '@/screens/Seguranca';
import { Semana } from '@/screens/Semana';
import { Treino } from '@/screens/Treino';
import { BarraDeAbas } from '@/ui';

const TELAS: Record<Nome, (p: { param?: string }) => React.JSX.Element> = {
  inicio: Inicio,
  programa: Programa,
  diario: Diario,
  ajustes: Ajustes,
  semana: Semana,
  treino: Treino,
  registrar: Registrar,
  registro: Registro,
  seguranca: Seguranca,
  tecnica: Ficha,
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
