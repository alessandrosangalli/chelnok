// Auto-update do APK (só Android): lê o latest.json do Release mais recente,
// baixa o APK novo com progresso e abre o instalador do Android.
import { App as CapApp } from '@capacitor/app';
import { CapacitorHttp, registerPlugin } from '@capacitor/core';
import { Directory, Filesystem } from '@capacitor/filesystem';

import { isNative } from '@/platform';

import { isNewer, MANIFEST_URL, parseManifest, type Manifest } from './manifest';

// Plugin nativo do próprio app (android/.../ApkInstallerPlugin.java).
const ApkInstaller = registerPlugin<{ install(options: { path: string }): Promise<void> }>('ApkInstaller');

export async function installedVersionCode(): Promise<number | null> {
  if (!isNative) return null;
  const code = Number((await CapApp.getInfo()).build);
  return Number.isFinite(code) ? code : null;
}

export async function installedVersion(): Promise<string | null> {
  return isNative ? (await CapApp.getInfo()).version : null;
}

// Silencioso em qualquer falha (sem internet, GitHub fora do ar): tenta de novo depois.
export async function checkForUpdate(): Promise<Manifest | null> {
  if (!isNative) return null;
  try {
    // HTTP nativo: o download do GitHub não tem CORS para o WebView.
    const res = await CapacitorHttp.get({ url: MANIFEST_URL, responseType: 'json' });
    if (res.status !== 200) return null;
    const data: unknown = typeof res.data === 'string' ? JSON.parse(res.data) : res.data;
    const manifest = parseManifest(data);
    return manifest && isNewer(manifest, await installedVersionCode()) ? manifest : null;
  } catch {
    return null;
  }
}

export async function installUpdate(manifest: Manifest, onProgress: (fraction: number) => void): Promise<void> {
  const listener = await Filesystem.addListener('progress', (p) => {
    if (p.contentLength > 0) onProgress(p.bytes / p.contentLength);
  });
  try {
    const file = await Filesystem.downloadFile({
      url: manifest.apkUrl,
      path: 'chelnok-update.apk',
      directory: Directory.Cache,
      progress: true,
    });
    if (!file.path) throw new Error('Download falhou');
    onProgress(1);
    // Na primeira vez o Android pede para permitir instalar apps desta fonte.
    await ApkInstaller.install({ path: file.path });
  } finally {
    void listener.remove();
  }
}
