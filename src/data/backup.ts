import { Directory, Encoding, Filesystem } from '@capacitor/filesystem';

import { isNative } from '@/platform';

import type { Estado } from './estado';

const nomeDoArquivo = (agora = new Date()) => `chelnok-backup-${agora.toISOString().slice(0, 10)}.json`;

// Android: grava em Documentos/Chelnok. Navegador: baixa o arquivo.
// Devolve onde o arquivo ficou, para mostrar ao professor.
export async function exportarBackup(estado: Estado): Promise<string> {
  const nome = nomeDoArquivo();
  const json = JSON.stringify(estado, null, 2);
  if (isNative) {
    await Filesystem.writeFile({
      path: `Chelnok/${nome}`,
      data: json,
      directory: Directory.Documents,
      encoding: Encoding.UTF8,
      recursive: true,
    });
    return `Documentos/Chelnok/${nome}`;
  }
  const url = URL.createObjectURL(new Blob([json], { type: 'application/json' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = nome;
  a.click();
  URL.revokeObjectURL(url);
  return `Downloads/${nome}`;
}
