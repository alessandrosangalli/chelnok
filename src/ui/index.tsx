import { ArrowLeft, BookOpen, ChevronRight, House, NotebookPen, Settings, type LucideIcon } from 'lucide-react';
import { useEffect, type ButtonHTMLAttributes, type ReactNode } from 'react';

import { ehBase } from '@/programa/treino';
import { ABAS, ir, registrarVoltar, voltar, type Nome } from '@/router';

// Tela de aba: título grande, sem voltar. Tela de fluxo: barra com voltar.
export function Tela({
  titulo,
  sobretitulo,
  fluxo,
  aoVoltar,
  children,
}: {
  titulo?: string;
  sobretitulo?: string;
  fluxo?: boolean;
  aoVoltar?: () => void;
  children: ReactNode;
}) {
  useEffect(() => {
    if (!aoVoltar) return;
    return registrarVoltar(aoVoltar);
  }, [aoVoltar]);

  return (
    <main className={fluxo ? 'screen' : 'screen with-tabs'}>
      {fluxo ? (
        <header className="topbar">
          <button type="button" className="icon-button" onClick={aoVoltar ?? voltar} aria-label="Voltar">
            <ArrowLeft size={22} />
          </button>
          {titulo ? <h1>{titulo}</h1> : null}
        </header>
      ) : titulo ? (
        <header className="page-head">
          {sobretitulo ? <p className="eyebrow">{sobretitulo}</p> : null}
          <h1 className="title">{titulo}</h1>
        </header>
      ) : null}
      {children}
    </main>
  );
}

const INFO_ABA: Record<string, { rotulo: string; Icone: LucideIcon }> = {
  inicio: { rotulo: 'Início', Icone: House },
  programa: { rotulo: 'Programa', Icone: BookOpen },
  diario: { rotulo: 'Diário', Icone: NotebookPen },
  ajustes: { rotulo: 'Ajustes', Icone: Settings },
};

export function BarraDeAbas({ nome }: { nome: Nome }) {
  if (!ABAS.includes(nome)) return null;
  return (
    <div className="tabbar">
      <nav aria-label="Navegação principal">
        {ABAS.map((aba) => {
          const { rotulo, Icone } = INFO_ABA[aba]!;
          const ativa = aba === nome;
          return (
            <button
              key={aba}
              className="tab"
              aria-current={ativa ? 'page' : undefined}
              onClick={() => !ativa && ir(aba, undefined, { substituir: true })}>
              <span className="tab-icon">
                <Icone size={20} strokeWidth={ativa ? 2.4 : 2} />
              </span>
              {rotulo}
            </button>
          );
        })}
      </nav>
    </div>
  );
}

export function Cartao({ children, plano, className }: { children: ReactNode; plano?: boolean; className?: string }) {
  return <section className={`card${plano ? ' flat' : ''}${className ? ` ${className}` : ''}`}>{children}</section>;
}

type BotaoProps = ButtonHTMLAttributes<HTMLButtonElement> & { tipo?: 'primario' | 'suave' | 'perigo' };

export function Botao({ tipo = 'primario', className, ...rest }: BotaoProps) {
  const v = tipo === 'primario' ? '' : tipo === 'suave' ? ' soft' : ' danger-soft';
  return <button type="button" className={`button${v}${className ? ` ${className}` : ''}`} {...rest} />;
}

export function Linha({
  Icone,
  titulo,
  subtitulo,
  direita,
  onClick,
}: {
  Icone?: LucideIcon;
  titulo: string;
  subtitulo?: string;
  direita?: ReactNode;
  onClick: () => void;
}) {
  return (
    <button type="button" className="list-row" onClick={onClick}>
      {Icone ? (
        <span className="row-icon">
          <Icone size={20} />
        </span>
      ) : null}
      <span className="row-text">
        <span className="bold">{titulo}</span>
        {subtitulo ? <span className="small muted">{subtitulo}</span> : null}
      </span>
      {direita}
      <ChevronRight size={20} className="chevron" />
    </button>
  );
}

export function Chip({ rotulo, marcado, onClick }: { rotulo: string; marcado: boolean; onClick: () => void }) {
  return (
    <button type="button" className="chip" aria-pressed={marcado} onClick={onClick}>
      {rotulo}
    </button>
  );
}

// Fonte com o programa russo em destaque; só complemento em cinza.
export function Fonte({ children }: { children: string }) {
  const base = ehBase(children);
  return (
    <span className={base ? 'fonte base' : 'fonte'} title={base ? 'Programa russo' : 'Complemento'}>
      [{children}]
    </span>
  );
}

export function RotuloComplemento() {
  return <span className="tag-compl">Complemento</span>;
}

export function Logo({ className = 'logo' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 512 512" aria-hidden="true">
      <rect width="512" height="512" rx="128" fill="#C8372D" />
      {/* duas setas em vaivém: "челнок", a lançadeira, o passo de ir e voltar */}
      <g fill="none" stroke="#fff" strokeWidth="40" strokeLinecap="round" strokeLinejoin="round">
        <path d="M136 196h228M304 136l60 60-60 60" />
        <path d="M376 316H148M208 256l-60 60 60 60" />
      </g>
    </svg>
  );
}
