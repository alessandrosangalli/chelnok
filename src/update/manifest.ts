// Auto-update do APK: o workflow publica, junto de cada APK, um `latest.json`
// no Release mais recente. O app compara o `versionCode` dele com o instalado.

// Repositório onde ficam os Releases públicos com o APK e o latest.json.
export const RELEASES_REPO = 'alessandrosangalli/chelnok-releases';
export const MANIFEST_URL = `https://github.com/${RELEASES_REPO}/releases/latest/download/latest.json`;
const APK_PREFIX = `https://github.com/${RELEASES_REPO}/releases/download/`;

export type Manifest = { version: string; versionCode: number; apkUrl: string; notes?: string };

export function parseManifest(data: unknown): Manifest | null {
  if (!data || typeof data !== 'object') return null;
  const m = data as Record<string, unknown>;
  if (typeof m.version !== 'string' || typeof m.versionCode !== 'number' || typeof m.apkUrl !== 'string') return null;
  // Só aceita APK do próprio repositório de Releases. O Android ainda confere
  // se a assinatura do APK novo é a mesma do app instalado.
  if (!m.apkUrl.startsWith(APK_PREFIX) || !m.apkUrl.endsWith('.apk')) return null;
  return {
    version: m.version,
    versionCode: m.versionCode,
    apkUrl: m.apkUrl,
    notes: typeof m.notes === 'string' ? m.notes : undefined,
  };
}

export function isNewer(manifest: Manifest, installedCode: number | null): boolean {
  return installedCode !== null && Number.isFinite(installedCode) && manifest.versionCode > installedCode;
}
