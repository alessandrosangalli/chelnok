import { useEffect, useState } from 'react';

// Navegação pelo hash da URL (#/semana/3): o botão voltar do navegador e o do
// Android funcionam sem biblioteca de rotas. Cada rota aceita um parâmetro.
export type Nome = 'inicio' | 'programa' | 'diario' | 'ajustes' | 'semana' | 'treino' | 'registrar' | 'registro' | 'seguranca' | 'tecnica';

export type Rota = { nome: Nome; param?: string };

// Telas da barra de abas. Trocar de aba substitui o histórico (não empilha).
export const ABAS: Nome[] = ['inicio', 'programa', 'diario', 'ajustes'];

const NOMES: Nome[] = ['inicio', 'programa', 'diario', 'ajustes', 'semana', 'treino', 'registrar', 'registro', 'seguranca', 'tecnica'];

export function lerHash(hash: string): Rota {
  const [nome, param] = hash.replace(/^#\/?/, '').split('/');
  if (!nome || !(NOMES as string[]).includes(nome)) return { nome: 'inicio' };
  return param ? { nome: nome as Nome, param: decodeURIComponent(param) } : { nome: nome as Nome };
}

export function hashDe(rota: Rota): string {
  if (rota.nome === 'inicio') return '';
  return `#/${rota.nome}${rota.param ? `/${encodeURIComponent(rota.param)}` : ''}`;
}

const atual = (): Rota => (typeof location === 'undefined' ? { nome: 'inicio' } : lerHash(location.hash));
const chave = (r: Rota) => hashDe(r);

// Pilha interna para saber se há tela anterior dentro do app.
let pilha: string[] = [chave(atual())];

// Telas com subetapas registram um handler para o voltar do Android.
const handlers: (() => void)[] = [];

export function registrarVoltar(fn: () => void): () => void {
  handlers.push(fn);
  return () => {
    const i = handlers.lastIndexOf(fn);
    if (i !== -1) handlers.splice(i, 1);
  };
}

export function rodarVoltar(): boolean {
  const fn = handlers[handlers.length - 1];
  if (!fn) return false;
  fn();
  return true;
}

export function useRota(): Rota {
  const [rota, setRota] = useState(atual);
  useEffect(() => {
    const onChange = () => {
      const prox = atual();
      const k = chave(prox);
      if (pilha[pilha.length - 1] !== k) {
        if (pilha.length > 1 && pilha[pilha.length - 2] === k) pilha.pop();
        else pilha.push(k);
      }
      setRota(prox);
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return rota;
}

const base = () => `${location.pathname}${location.search}`;

function trocar(rota: Rota) {
  const h = hashDe(rota);
  history.replaceState(null, '', h || base());
  window.dispatchEvent(new HashChangeEvent('hashchange'));
}

export function ir(nome: Nome, param?: string, { substituir = false } = {}) {
  const rota: Rota = param ? { nome, param } : { nome };
  if (substituir) {
    pilha = [chave(rota)];
    trocar(rota);
  } else {
    if (pilha[pilha.length - 1] !== chave(rota)) pilha.push(chave(rota));
    location.hash = hashDe(rota) || '';
  }
}

// Voltar: de uma aba vai para o início; de um fluxo volta para a tela anterior.
export function voltar() {
  const rota = atual();
  if (rota.nome === 'inicio') return;
  if (ABAS.includes(rota.nome) && !rota.param) {
    ir('inicio', undefined, { substituir: true });
    return;
  }
  if (pilha.length > 1) {
    pilha.pop();
    trocar(lerHash(pilha[pilha.length - 1] ?? ''));
  } else {
    ir('inicio', undefined, { substituir: true });
  }
}

export function noInicio(): boolean {
  return atual().nome === 'inicio';
}
