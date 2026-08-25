import { createFileRoute, Link, Outlet, redirect, useNavigate } from "@tanstack/react-router";
import {
  Gauge,
  Map as MapIcon,
  Users,
  Link2,
  ListChecks,
  FileText,
  Settings,
} from "lucide-react";
import { encerrarSessao, sessaoAtiva } from "@/lib/auth";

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
  { to: "/app/radar", label: "Radar", icon: Gauge },
  { to: "/app/mapa", label: "Mapa", icon: MapIcon },
  { to: "/app/equipe", label: "Equipe", icon: Users },
  { to: "/app/links", label: "Links", icon: Link2 },
  { to: "/app/apoios", label: "Apoios", icon: ListChecks },
] as const;

const NAV_EXTRA = [
  { to: "/app/relatorios", label: "Relatórios", icon: FileText },
  { to: "/app/config", label: "Configurações", icon: Settings },
] as const;

function AppLayout() {
  const navigate = useNavigate();

  function sair() {
    encerrarSessao();
    void navigate({ to: "/entrar" });
  }

  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <header className="sticky top-0 z-40 border-b border-border bg-background">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
          <Link to="/" className="metric text-body font-semibold">
            Passa5
          </Link>
          <nav className="hidden items-center gap-5 md:flex">
            {[...NAV, ...NAV_EXTRA].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="text-body text-muted-foreground transition-colors hover:text-foreground"
                activeProps={{ className: "text-body text-foreground" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <span className="rounded-md border border-border px-2 py-1 text-micro text-muted-foreground">
              Teste
            </span>
            <button
              type="button"
              onClick={sair}
              className="text-body text-muted-foreground transition-colors hover:text-foreground"
            >
              Sair
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full min-w-0 max-w-6xl flex-1 overflow-x-hidden px-4 py-5 pb-24 md:pb-10">
        <Outlet />
      </main>

      <nav className="safe-bottom fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background md:hidden">
        <ul className="mx-auto flex max-w-6xl">
          {NAV.map((item) => (
            <li key={item.to} className="flex-1">
              <Link
                to={item.to}
                className="flex min-h-11 flex-col items-center justify-center gap-1 py-2 text-micro text-muted-foreground"
                activeProps={{ className: "text-foreground" }}
              >
                <item.icon className="size-5" />
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
