import { createFileRoute, Link, Outlet, redirect, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import {
  LayoutDashboard,
  Map as MapIcon,
  Users,
  Link2,
  ListChecks,
  FileText,
  Settings,
  CircleHelp,
  Menu,
  X,
  LogOut,
} from "lucide-react";
import { encerrarSessao, sessaoAtiva } from "@/lib/auth";
import { DEMO_CAMPANHA } from "@/data/demo-campanha";
import { PRODUCT_MARK } from "@/config/passa5";
import { DemoBadge } from "@/components/passa5/primitives";

export const Route = createFileRoute("/app")({
  ssr: false,
  beforeLoad: () => {
    if (!sessaoAtiva()) {
      throw redirect({ to: "/entrar" });
    }
  },
  component: AppLayout,
});

const NAV = [
  { to: "/app", label: "Visão geral", icon: LayoutDashboard, exact: true },
  { to: "/app/apoios", label: "Apoios", icon: ListChecks },
  { to: "/app/mapa", label: "Mapa", icon: MapIcon },
  { to: "/app/equipe", label: "Equipe", icon: Users },
  { to: "/app/links", label: "Links", icon: Link2 },
  { to: "/app/relatorios", label: "Relatórios", icon: FileText },
] as const;

const NAV_FOOTER = [
  { to: "/app/config", label: "Configurações", icon: Settings },
  { to: "/duvidas", label: "Ajuda", icon: CircleHelp },
] as const;

const MOBILE_NAV = NAV.slice(0, 5);

function NavLink({
  to,
  label,
  icon: Icon,
  exact = false,
  onClick = () => {},
}: {
  to: string;
  label: string;
  icon: typeof LayoutDashboard;
  exact?: boolean;
  onClick?: () => void;
}) {
  return (
    <Link
      to={to}
      onClick={onClick}
      activeOptions={{ exact }}
      className="flex min-h-11 items-center gap-3 rounded-[10px] px-3 text-[0.9rem] text-sidebar-foreground/55 transition-colors hover:bg-white/[0.04] hover:text-white/90"
      activeProps={{
        className:
          "flex min-h-11 items-center gap-3 rounded-[10px] bg-white/[0.08] px-3 text-[0.9rem] font-medium text-white",
      }}
    >
      <Icon className="size-[1.05rem] shrink-0 opacity-90" />
      {label}
    </Link>
  );
}

function Sidebar({ onNavigate = () => {} }: { onNavigate?: () => void }) {
  return (
    <div className="flex h-full flex-col bg-sidebar text-sidebar-foreground">
      <div className="px-5 py-7">
        <Link to="/" className="text-[0.92rem] font-semibold tracking-[0.16em] text-white">
          {PRODUCT_MARK}
        </Link>
      </div>
      <nav className="flex flex-1 flex-col gap-1 px-3">
        {NAV.map((item) => (
          <NavLink key={item.to} {...item} onClick={onNavigate} />
        ))}
        <div className="my-5 mx-2 h-px bg-white/8" />
        {NAV_FOOTER.map((item) => (
          <NavLink key={item.to} {...item} onClick={onNavigate} />
        ))}
      </nav>
      <p className="px-5 py-5 text-[0.7rem] leading-relaxed text-white/35">
        Itaqui-Bacanga · São Luís/MA
      </p>
    </div>
  );
}

function AppLayout() {
  const navigate = useNavigate();
  const [menuAberto, setMenuAberto] = useState(false);

  function sair() {
    encerrarSessao();
    void navigate({ to: "/entrar" });
  }

  return (
    <div className="min-h-screen bg-background md:grid md:grid-cols-[15.75rem_minmax(0,1fr)]">
      <aside className="sticky top-0 hidden h-screen md:block">
        <Sidebar />
      </aside>

      {menuAberto ? (
        <div className="fixed inset-0 z-50 md:hidden">
          <button
            type="button"
            aria-label="Fechar menu"
            className="absolute inset-0 bg-ink/40"
            onClick={() => setMenuAberto(false)}
          />
          <div className="relative h-full w-72 max-w-[85vw]">
            <Sidebar onNavigate={() => setMenuAberto(false)} />
            <button
              type="button"
              aria-label="Fechar"
              onClick={() => setMenuAberto(false)}
              className="absolute top-4 right-3 inline-flex size-10 items-center justify-center rounded-lg text-white"
            >
              <X className="size-4" />
            </button>
          </div>
        </div>
      ) : null}

      <div className="flex min-w-0 flex-col">
        <header className="sticky top-0 z-40 border-b border-border bg-background">
          <div className="flex h-14 items-center justify-between gap-4 px-4 md:h-[4.25rem] md:px-8">
            <div className="flex min-w-0 items-center gap-3">
              <button
                type="button"
                aria-label="Abrir menu"
                onClick={() => setMenuAberto(true)}
                className="inline-flex size-10 items-center justify-center rounded-[10px] border border-border bg-card md:hidden"
              >
                <Menu className="size-4" />
              </button>
              <div className="hidden min-w-0 md:block">
                <p className="text-micro text-muted-foreground">{DEMO_CAMPANHA.area}</p>
              </div>
            </div>
            <div className="flex min-w-0 items-center gap-3 sm:gap-5">
              <div className="hidden items-center gap-2 lg:flex">
                <span className="size-1.5 rounded-full bg-primary" aria-hidden />
                <span className="text-micro text-ink">Operação normal</span>
              </div>
              <p className="hidden text-micro text-muted-foreground md:block">
                Atualizado há 8 min
              </p>
              <DemoBadge />
              <div className="hidden items-center gap-2 sm:flex">
                <span className="inline-flex size-8 items-center justify-center rounded-full bg-ink text-micro font-medium text-ink-foreground">
                  {DEMO_CAMPANHA.primeiro_nome.slice(0, 1)}
                </span>
                <span className="text-body text-ink">{DEMO_CAMPANHA.primeiro_nome}</span>
              </div>
              <button
                type="button"
                onClick={sair}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-[10px] px-2 text-body text-muted-foreground transition-colors hover:text-ink"
              >
                <LogOut className="size-4" />
                <span className="hidden sm:inline">Sair</span>
              </button>
            </div>
          </div>
        </header>

        <main className="mx-auto w-full min-w-0 max-w-6xl flex-1 px-4 py-6 pb-24 md:px-8 md:py-8 md:pb-12">
          <Outlet />
        </main>
      </div>

      <nav className="safe-bottom fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card md:hidden">
        <ul className="flex">
          {MOBILE_NAV.map((item) => (
            <li key={item.to} className="flex-1">
              <Link
                to={item.to}
                activeOptions={{ exact: "exact" in item && item.exact === true }}
                className="flex min-h-12 flex-col items-center justify-center gap-0.5 py-1.5 text-[0.65rem] text-muted-foreground"
                activeProps={{ className: "text-ink" }}
              >
                <item.icon className="size-4" />
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
