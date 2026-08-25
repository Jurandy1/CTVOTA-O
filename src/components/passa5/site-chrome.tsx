import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import type { ReactNode } from "react";

const NAV = [
  { to: "/como-funciona", label: "Como funciona" },
  { to: "/precos", label: "Preços" },
  { to: "/duvidas", label: "Dúvidas" },
  { to: "/contato", label: "Contato" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-none">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2">
          <span className="metric text-body font-semibold tracking-tight">
            Passa5
          </span>
          <span className="hidden text-micro text-muted-foreground sm:inline">
            São Luís/MA
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-body text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "text-body text-foreground" }}
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/entrar"
            className="text-body text-muted-foreground transition-colors hover:text-foreground"
          >
            Entrar
          </Link>
          <Link
            to="/criar-conta"
            className="inline-flex h-9 items-center rounded-md bg-primary px-3.5 text-body font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Criar campanha
          </Link>
        </nav>

        <button
          type="button"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex size-11 items-center justify-center rounded-md border border-border md:hidden"
        >
          {open ? <X className="size-4" /> : <Menu className="size-4" />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-border md:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col px-4 py-2">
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
              className="mt-2 inline-flex h-12 items-center justify-center rounded-md bg-primary text-body font-medium text-primary-foreground"
            >
              Criar campanha
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex flex-col gap-6 md:flex-row md:justify-between">
          <div className="max-w-sm">
            <p className="metric text-body font-semibold">Passa5</p>
            <p className="mt-2 text-body text-muted-foreground">
              Ferramenta comercial independente de inteligência de campanha para
              candidatos a Conselheiro Tutelar de São Luís/MA. Não é pesquisa
              eleitoral registrada e não representa a apuração oficial.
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
        <p className="mt-8 text-micro text-muted-foreground">
          Referências históricas: Resolução nº 115/CMDCA/2023, Diário Oficial de
          São Luís, Edição nº 494/XLIII, 25/10/2023.
        </p>
      </div>
    </footer>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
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
    <div className="mx-auto max-w-6xl px-4 pt-10 pb-6 md:pt-14">
      {eyebrow ? (
        <p className="text-label font-medium tracking-wide text-muted-foreground uppercase">
          {eyebrow}
        </p>
      ) : null}
      <h1 className="mt-2 text-[2rem] leading-tight font-semibold tracking-tight md:text-hero">
        {titulo}
      </h1>
      {descricao ? (
        <p className="mt-3 max-w-2xl text-body text-muted-foreground">
          {descricao}
        </p>
      ) : null}
    </div>
  );
}
