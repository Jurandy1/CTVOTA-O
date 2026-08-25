/**
 * MOCKUPS DE INTERFACE — ilustração visual do produto na landing.
 */

import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function ExampleTag({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 text-micro text-muted-foreground",
        className,
      )}
    >
      <span className="size-1.5 rounded-full bg-primary" aria-hidden />
      Exemplo de visualização
    </span>
  );
}

export function UiFrame({
  titulo,
  children,
  className,
}: {
  titulo: string;
  children: ReactNode;
  className?: string | undefined;
}) {
  return (
    <figure
      aria-hidden
      className={cn(
        "overflow-hidden rounded-2xl border border-border bg-card shadow-raised",
        className,
      )}
    >
      <div className="flex items-center gap-2 border-b border-border bg-surface px-4 py-2.5">
        <span className="size-2 rounded-full bg-border-strong" />
        <span className="size-2 rounded-full bg-border-strong" />
        <span className="size-2 rounded-full bg-border-strong" />
        <span className="ml-2 text-micro text-muted-foreground">{titulo}</span>
      </div>
      <div className="p-4 sm:p-5">{children}</div>
    </figure>
  );
}

export function Sparkline({ className }: { className?: string }) {
  const SPARK = [8, 11, 10, 15, 19, 18, 24, 27, 31, 30, 38, 44];
  const max = Math.max(...SPARK);
  const pts = SPARK.map((v, i) => {
    const x = (i / (SPARK.length - 1)) * 100;
    const y = 30 - (v / max) * 27;
    return `${x},${y}`;
  }).join(" ");

  return (
    <svg
      viewBox="0 0 100 32"
      preserveAspectRatio="none"
      className={cn("h-10 w-full", className)}
      aria-hidden
    >
      <polyline
        points={pts}
        fill="none"
        stroke="var(--primary)"
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MiniMap({ className }: { className?: string }) {
  const MAP_CELLS = [
    0, 1, 2, 1, 0, 0, 1, 3, 3, 2, 1, 0, 2, 3, 2, 1, 3, 1, 1, 2, 1, 0, 2, 1,
  ];
  return (
    <div className={cn("grid grid-cols-6 gap-1", className)} aria-hidden>
      {MAP_CELLS.map((level, i) => (
        <span
          key={i}
          className={cn(
            "aspect-square rounded-sm",
            level === 0 && "bg-surface-2",
            level === 1 && "bg-primary/20",
            level === 2 && "bg-primary/50",
            level === 3 && "bg-primary",
          )}
        />
      ))}
    </div>
  );
}

export function DashboardMockup({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "overflow-hidden rounded-2xl border border-border bg-card shadow-raised",
        className,
      )}
    >
      <div className="flex items-center gap-2 border-b border-border bg-surface px-4 py-2.5">
        <span className="size-2 rounded-full bg-border-strong" />
        <span className="size-2 rounded-full bg-border-strong" />
        <span className="size-2 rounded-full bg-border-strong" />
        <span className="ml-2 text-micro text-muted-foreground">
          passa5.app / visão geral
        </span>
      </div>

      <div className="grid gap-4 bg-background p-4 sm:p-5">
        <div>
          <p className="text-body font-semibold text-ink">Olá, Raimunda</p>
          <p className="text-micro text-muted-foreground">Sua campanha está avançando.</p>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {[
            ["428", "Apoios"],
            ["+37", "7 dias"],
            ["64%", "Referência"],
            ["244", "Faltam"],
          ].map(([n, l]) => (
            <div key={l} className="rounded-xl bg-card p-3 ring-1 ring-border">
              <p data-numeric className="metric text-xl font-semibold text-ink">
                {n}
              </p>
              <p className="mt-1 text-micro text-muted-foreground">{l}</p>
            </div>
          ))}
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl bg-card p-3 ring-1 ring-border">
            <p className="text-micro text-muted-foreground">Regiões</p>
            <ul className="mt-2 space-y-1.5 text-micro">
              <li className="flex justify-between">
                <span>Anjo da Guarda</span>
                <span data-numeric className="metric font-medium">84</span>
              </li>
              <li className="flex justify-between">
                <span>Vila Embratel</span>
                <span data-numeric className="metric font-medium">71</span>
              </li>
              <li className="flex justify-between">
                <span>Sá Viana</span>
                <span data-numeric className="metric font-medium">58</span>
              </li>
            </ul>
          </div>
          <div className="rounded-xl bg-card p-3 ring-1 ring-border">
            <p className="text-micro text-muted-foreground">Equipe</p>
            <p className="mt-2 text-body font-medium text-ink">Raimunda Sousa</p>
            <p className="text-micro text-muted-foreground">96 apoios · +9 esta semana</p>
            <Sparkline className="mt-3" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function FormMockup({ className }: { className?: string }) {
  return (
    <UiFrame titulo="passa5.app / a-7f2" className={className}>
      <div className="space-y-3">
        <div>
          <p className="text-micro text-muted-foreground">Bairro</p>
          <div className="mt-1 flex h-10 items-center rounded-xl border border-border px-3 text-body">
            Vila Embratel
          </div>
        </div>
        <p className="text-micro text-muted-foreground">
          Nome é opcional e não fica armazenado.
        </p>
      </div>
    </UiFrame>
  );
}

export function ProjectionScale({
  label,
}: {
  label: string;
  marker?: number | undefined;
  range?: [number, number] | undefined;
}) {
  return (
    <div className="py-4">
      <p className="text-micro text-muted-foreground">{label}</p>
      <div className="relative mt-3 h-1.5 w-full overflow-hidden rounded-full bg-surface-2">
        <span className="absolute inset-y-0 left-0 w-[64%] rounded-full bg-primary" />
      </div>
    </div>
  );
}
