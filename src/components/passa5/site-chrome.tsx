import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import type { ReactNode } from "react";
import { PRODUCT_MARK } from "@/config/passa5";

const NAV = [
  { to: "/como-funciona", label: "Como funciona" },
  { to: "/precos", label: "Preços" },
  { to: "/duvidas", label: "Dúvidas" },
  { to: "/contato", label: "Contato" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link to="/" className="text-[0.85rem] font-semibold tracking-[0.16em] text-ink">
          {PRODUCT_MARK}
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-body text-muted-foreground transition-colors hover:text-ink"
              activeProps={{ className: "text-body text-ink" }}
            >
              {item.label}
            </Link>
          ))}
          <Link to="/entrar" className="text-body text-muted-foreground hover:text-ink">
            Entrar
          </Link>
          <Link to="/criar-conta" className="btn-ink h-10">
            Começar
          </Link>
        </nav>

        <button
          type="button"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex size-11 items-center justify-center rounded-xl border border-border bg-card md:hidden"
        >
          {open ? <X className="size-4" /> : <Menu className="size-4" />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-border md:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col px-4 py-3">
            {[...NAV, { to: "/entrar", label: "Entrar" } as const].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="flex min-h-11 items-center text-body text-muted-foreground"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/criar-conta"
              onClick={() => setOpen(false)}
              className="btn-ink mt-2"
            >
              Começar minha campanha
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex flex-col gap-8 md:flex-row md:justify-between">
          <div className="max-w-sm">
            <p className="text-[0.85rem] font-semibold tracking-[0.16em] text-ink">
              {PRODUCT_MARK}
            </p>
            <p className="mt-3 text-body text-muted-foreground">
              Ferramenta de inteligência e gestão para campanhas de Conselho
              Tutelar.
            </p>
          </div>
          <nav className="flex flex-col gap-2 text-body text-muted-foreground">
            <Link to="/como-funciona">Como funciona</Link>
            <Link to="/precos">Preços</Link>
            <Link to="/duvidas">Dúvidas</Link>
            <Link to="/privacidade">Privacidade</Link>
            <Link to="/termos">Termos</Link>
            <Link to="/contato">Contato</Link>
          </nav>
        </div>
        <p className="mt-10 text-micro text-muted-foreground">
          Os números representam apoios declarados voluntariamente. Não constituem
          pesquisa eleitoral registrada e não representam a apuração oficial.
        </p>
      </div>
    </footer>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}

export function PageHeader({
  eyebrow,
  titulo,
  descricao,
}: {
  eyebrow?: string | undefined;
  titulo: string;
  descricao?: string | undefined;
}) {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-12 pb-8 md:pt-16">
      {eyebrow ? (
        <p className="text-label font-medium tracking-wide text-muted-foreground uppercase">
          {eyebrow}
        </p>
      ) : null}
      <h1 className="mt-2 max-w-3xl text-[2.1rem] leading-tight font-semibold tracking-tight text-ink md:text-hero">
        {titulo}
      </h1>
      {descricao ? (
        <p className="mt-4 max-w-2xl text-lead text-muted-foreground">
          {descricao}
        </p>
      ) : null}
    </div>
  );
}
