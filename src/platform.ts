import { Capacitor } from '@capacitor/core';

// True dentro do app Android; false no navegador (versão de testes).
export const isNative = Capacitor.isNativePlatform();
