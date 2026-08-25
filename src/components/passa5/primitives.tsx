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
  return <section className={cn("panel min-w-0 p-5 md:p-6", className)}>{children}</section>;
}

export function SectionTitle({
  children,
  hint,
}: {
  children: ReactNode;
  hint?: string | undefined;
}) {
  return (
    <div className="mb-5 flex items-baseline justify-between gap-3">
      <h2 className="text-section font-semibold text-ink">{children}</h2>
      {hint ? (
        <span className="text-micro text-muted-foreground">{hint}</span>
      ) : null}
    </div>
  );
}

export function Label({ children }: { children: ReactNode }) {
  return (
    <span className="text-label font-medium tracking-wide text-muted-foreground">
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
        "metric font-semibold text-ink",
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

export function PageIntro({
  titulo,
  descricao,
  acao,
}: {
  titulo: string;
  descricao?: string | undefined;
  acao?: ReactNode | undefined;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="max-w-2xl">
        <h1 className="text-[1.75rem] leading-tight font-semibold tracking-tight text-ink md:text-title">
          {titulo}
        </h1>
        {descricao ? (
          <p className="mt-1.5 text-body text-muted-foreground">{descricao}</p>
        ) : null}
      </div>
      {acao}
    </div>
  );
}

export function KpiCard({
  valor,
  rotulo,
  detalhe,
  unidade,
  tom = "neutro",
  className,
}: {
  valor: string;
  rotulo: string;
  detalhe?: string | undefined;
  unidade?: string | undefined;
  tom?: "neutro" | "positivo" | "atencao";
  className?: string | undefined;
}) {
  return (
    <div className={cn("min-w-0 py-1", className)}>
      <p className="text-micro text-muted-foreground">{rotulo}</p>
      <p
        className={cn(
          "mt-2 flex items-baseline gap-1.5 leading-none",
          tom === "positivo" && "text-primary",
          tom === "atencao" && "text-ink",
          tom === "neutro" && "text-ink",
        )}
      >
        <span data-numeric className="metric text-[2rem] font-semibold tracking-tight">
          {valor}
        </span>
        {unidade ? (
          <span className="text-micro font-medium text-muted-foreground">{unidade}</span>
        ) : null}
      </p>
      {detalhe ? (
        <p
          className={cn(
            "mt-2 text-micro",
            tom === "positivo" ? "text-primary" : "text-muted-foreground",
          )}
        >
          {detalhe}
        </p>
      ) : null}
    </div>
  );
}

export function TransparencyNotice({ className }: { className?: string }) {
  return (
    <p
      className={cn(
        "text-micro leading-relaxed text-muted-foreground",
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
    <div className="panel flex flex-col items-start gap-2 border-dashed p-6">
      <h3 className="text-body font-semibold text-ink">{titulo}</h3>
      <p className="max-w-prose text-body text-muted-foreground">{descricao}</p>
      {acao ? <div className="pt-2">{acao}</div> : null}
    </div>
  );
}

export function PendingBadge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-2 px-2.5 py-1 text-micro text-muted-foreground">
      <span className="size-1.5 rounded-full bg-warning" aria-hidden />
      {children}
    </span>
  );
}

export function DemoBadge({ children }: { children?: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-2.5 py-1 text-micro font-medium text-accent-foreground">
      <span className="size-1.5 rounded-full bg-primary" aria-hidden />
      {children ?? "Prévia · dados de exemplo"}
    </span>
  );
}

export function BarRow({
  label,
  valor,
  pct,
  sub,
  rank,
}: {
  label: string;
  valor: string;
  pct: number;
  sub?: string | undefined;
  rank?: number | undefined;
}) {
  return (
    <div className="flex items-start gap-3 py-2.5">
      {rank != null ? (
        <span className="metric mt-0.5 w-5 shrink-0 text-micro text-muted-foreground">
          {rank}
        </span>
      ) : null}
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-3">
          <p className="truncate text-body font-medium text-ink">{label}</p>
          {valor ? (
            <span data-numeric className="metric text-body font-semibold text-ink">
              {valor}
            </span>
          ) : null}
        </div>
        {sub ? (
          <p className="mt-0.5 text-micro text-muted-foreground">{sub}</p>
        ) : null}
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface-2">
          <div
            className="h-full rounded-full bg-primary transition-[width] duration-500"
            style={{ width: `${Math.max(4, Math.min(100, pct))}%` }}
          />
        </div>
      </div>
    </div>
  );
}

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
      const y = 36 - ((v - min) / span) * 30 - 3;
      return `${x.toFixed(2)},${y.toFixed(2)}`;
    })
    .join(" ");
  const area = `0,40 ${pontos} 100,40`;
  return (
    <svg
      aria-hidden
      viewBox="0 0 100 40"
      preserveAspectRatio="none"
      className={cn("h-28 w-full", className)}
    >
      <polyline points={area} fill="color-mix(in srgb, var(--primary) 14%, transparent)" />
      <polyline
        points={pontos}
        fill="none"
        stroke="var(--primary)"
        strokeWidth="1.75"
        vectorEffect="non-scaling-stroke"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}
