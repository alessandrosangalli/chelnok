import { isNewer, parseManifest, RELEASES_REPO } from '../manifest';

const apkUrl = `https://github.com/${RELEASES_REPO}/releases/download/v0.2.0/chelnok-0.2.0.apk`;

describe('parseManifest', () => {
  it('aceita um manifesto válido', () => {
    expect(parseManifest({ version: '0.2.0', versionCode: 5, apkUrl, notes: 'ok' })).toEqual({
      version: '0.2.0',
      versionCode: 5,
      apkUrl,
      notes: 'ok',
    });
  });

  it('recusa APK fora do repositório de Releases', () => {
    expect(parseManifest({ version: '1', versionCode: 5, apkUrl: 'https://exemplo.com/x.apk' })).toBeNull();
  });

  it('recusa campos faltando', () => {
    expect(parseManifest({ version: '1', apkUrl })).toBeNull();
    expect(parseManifest(null)).toBeNull();
  });
});

describe('isNewer', () => {
  const m = { version: '0.2.0', versionCode: 5, apkUrl };
  it('só atualiza para versionCode maior', () => {
    expect(isNewer(m, 4)).toBe(true);
    expect(isNewer(m, 5)).toBe(false);
    expect(isNewer(m, 6)).toBe(false);
  });
  it('não atualiza sem saber a versão instalada', () => {
    expect(isNewer(m, null)).toBe(false);
  });
});
