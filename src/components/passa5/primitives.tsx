import { cn } from "@/lib/utils";
import { TRANSPARENCY_NOTICE } from "@/config/passa5";
import type { ReactNode } from "react";

export function Panel({
  className,
  children,
}: {
  className?: string | undefined;
  children: ReactNode;
}) {
  return <section className={cn("panel min-w-0 p-4 md:p-5", className)}>{children}</section>;
}

export function SectionTitle({
  children,
  hint,
}: {
  children: ReactNode;
  hint?: string | undefined;
}) {
  return (
    <div className="mb-3 flex items-baseline justify-between gap-3">
      <h2 className="text-section font-semibold">{children}</h2>
      {hint ? (
        <span className="text-micro text-muted-foreground">{hint}</span>
      ) : null}
    </div>
  );
}

export function Label({ children }: { children: ReactNode }) {
  return (
    <span className="text-label font-medium tracking-wide text-muted-foreground uppercase">
      {children}
    </span>
  );
}

export function Metric({
  value,
  suffix,
  size = "md",
}: {
  value: string | number;
  suffix?: string | undefined;
  size?: "md" | "lg";
}) {
  return (
    <span
      data-numeric
      className={cn(
        "metric font-semibold",
        size === "lg" ? "text-hero" : "text-[1.75rem] leading-tight",
      )}
    >
      {value}
      {suffix ? (
        <span className="ml-1 text-label font-medium text-muted-foreground">
          {suffix}
        </span>
      ) : null}
    </span>
  );
}

export function TransparencyNotice({ className }: { className?: string }) {
  return (
    <p
      className={cn(
        "border-l-2 border-border-strong pl-3 text-micro text-muted-foreground",
        className,
      )}
    >
      {TRANSPARENCY_NOTICE}
    </p>
  );
}

export function EmptyState({
  titulo,
  descricao,
  acao,
}: {
  titulo: string;
  descricao: string;
  acao?: ReactNode | undefined;
}) {
  return (
    <div className="panel flex flex-col items-start gap-2 border-dashed p-5">
      <h3 className="text-body font-semibold">{titulo}</h3>
      <p className="max-w-prose text-body text-muted-foreground">{descricao}</p>
      {acao ? <div className="pt-2">{acao}</div> : null}
    </div>
  );
}

export function PendingBadge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-2 py-1 text-micro text-muted-foreground">
      <span className="size-1.5 rounded-full bg-warning" aria-hidden />
      {children}
    </span>
  );
}

/** Selo obrigatório em qualquer tela alimentada por dados de demonstração. */
export function DemoBadge({ children }: { children?: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-2 py-1 text-micro text-muted-foreground">
      <span className="size-1.5 rounded-full bg-success" aria-hidden />
      {children ?? "Prévia · dados de exemplo"}
    </span>
  );
}

/** Linha horizontal com rótulo, barra proporcional e valor. */
export function BarRow({
  label,
  valor,
  pct,
  sub,
}: {
  label: string;
  valor: string;
  pct: number;
  sub?: string | undefined;
}) {
  return (
    <div className="grid grid-cols-[minmax(6rem,1.2fr)_1.6fr_auto] items-center gap-3 py-2">
      <div className="min-w-0">
        <p className="text-body">{label}</p>
        {sub ? (
          <p className="truncate text-micro text-muted-foreground">{sub}</p>
        ) : null}
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-surface-2">
        <div
          className="h-full rounded-full bg-success"
          style={{ width: `${Math.max(2, Math.min(100, pct))}%` }}
        />
      </div>
      <span data-numeric className="metric text-body font-medium tabular-nums">
        {valor}
      </span>
    </div>
  );
}

/** Sparkline SVG simples para séries curtas. */
export function TrendLine({
  serie,
  className,
}: {
  serie: number[];
  className?: string;
}) {
  const max = Math.max(...serie, 1);
  const min = Math.min(...serie);
  const span = Math.max(max - min, 1);
  const pontos = serie
    .map((v, i) => {
      const x = (i / (serie.length - 1)) * 100;
      const y = 30 - ((v - min) / span) * 26 - 2;
      return `${x.toFixed(2)},${y.toFixed(2)}`;
    })
    .join(" ");
  return (
    <svg
      aria-hidden
      viewBox="0 0 100 30"
      preserveAspectRatio="none"
      className={cn("h-10 w-full", className)}
    >
      <polyline
        points={pontos}
        fill="none"
        stroke="var(--success)"
        strokeWidth="1.25"
        vectorEffect="non-scaling-stroke"
        strokeLinejoin="round"
      />
    </svg>
  );
}
