// Sinais do modo aula: bipe, vibração e tela sempre acesa.

let ctx: AudioContext | null = null;

function audio(): AudioContext | null {
  if (typeof AudioContext === 'undefined') return null;
  ctx ??= new AudioContext();
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

// Precisa ser chamado num toque do professor para o navegador liberar o som.
export function liberarSom() {
  audio();
}

export function bipe(vezes = 1, freq = 880) {
  const c = audio();
  if (c) {
    for (let i = 0; i < vezes; i++) {
      const t = c.currentTime + i * 0.35;
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.6, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.25);
      osc.connect(gain).connect(c.destination);
      osc.start(t);
      osc.stop(t + 0.3);
    }
  }
  navigator.vibrate?.(Array.from({ length: vezes }, () => [200, 150]).flat());
}

type Trava = { release(): Promise<void> };

// Mantém a tela acesa enquanto o modo aula estiver aberto.
export async function manterTelaAcesa(): Promise<() => void> {
  try {
    const nav = navigator as Navigator & { wakeLock?: { request(t: 'screen'): Promise<Trava> } };
    const trava = await nav.wakeLock?.request('screen');
    return () => void trava?.release();
  } catch {
    return () => {};
  }
}
