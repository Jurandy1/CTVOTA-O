/**
 * MOCKUPS DE INTERFACE — apenas ilustração visual do produto.
 *
 * Todos os números destes componentes são DEMONSTRATIVOS e existem só para
 * mostrar a aparência da interface. Nunca representam dados reais de campanha,
 * nunca são apresentados como resultado e nunca vêm do backend.
 * Sempre acompanhados do rótulo "Exemplo de visualização".
 */

import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function ExampleTag({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 text-micro tracking-wide text-muted-foreground uppercase",
        className,
      )}
    >
      <span className="size-1 rounded-full bg-border-strong" aria-hidden />
      Exemplo de visualização
    </span>
  );
}

/** Moldura discreta de "janela do produto". */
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
        "overflow-hidden rounded-xl border border-border bg-card",
        className,
      )}
    >
      <div className="flex items-center gap-2 border-b border-border bg-surface px-3 py-2">
        <span className="size-1.5 rounded-full bg-border-strong" />
        <span className="metric text-micro text-muted-foreground">{titulo}</span>
      </div>
      <div className="p-3 sm:p-4">{children}</div>
    </figure>
  );
}

function Bar({ pct, tone = "ink" }: { pct: number; tone?: "ink" | "green" }) {
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-2">
      <div
        className={cn(
          "h-full rounded-full",
          tone === "green" ? "bg-success" : "bg-foreground",
        )}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

const SPARK = [8, 11, 10, 15, 19, 18, 24, 27, 31, 30, 38, 44];

export function Sparkline({ className }: { className?: string }) {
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
        stroke="currentColor"
        strokeWidth="1.25"
        vectorEffect="non-scaling-stroke"
        className="text-success"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const MAP_CELLS = [
  0, 1, 2, 1, 0, 0, 1, 3, 3, 2, 1, 0, 2, 3, 2, 1, 3, 1, 1, 2, 1, 0, 2, 1,
];

/** Mapa abstrato agregado: células, nunca pontos individuais. */
export function MiniMap({ className }: { className?: string }) {
  return (
    <div className={cn("grid grid-cols-6 gap-1", className)} aria-hidden>
      {MAP_CELLS.map((level, i) => (
        <span
          key={i}
          className={cn(
            "aspect-square rounded-sm",
            level === 0 && "bg-surface-2",
            level === 1 && "bg-success/25",
            level === 2 && "bg-success/50",
            level === 3 && "bg-success/80",
          )}
        />
      ))}
    </div>
  );
}

/** Mockup principal do radar, usado no hero. */
export function DashboardMockup({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "overflow-hidden rounded-xl border border-border bg-card",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3 border-b border-border bg-surface px-4 py-2.5">
        <span className="metric text-micro font-medium">Passa5 · Radar</span>
        <span className="text-micro text-muted-foreground">
          Itaqui-Bacanga
        </span>
      </div>

      <div className="grid gap-px bg-border sm:grid-cols-5">
        <div className="bg-card p-4 sm:col-span-3">
          <p className="text-micro tracking-wide text-muted-foreground uppercase">
            Apoios declarados
          </p>
          <p
            data-numeric
            className="metric mt-1 text-[2.75rem] leading-none font-semibold"
          >
            428
          </p>
          <div className="mt-4 space-y-2">
            <Bar pct={64} tone="green" />
            <div className="flex justify-between text-micro text-muted-foreground">
              <span>0</span>
              <span data-numeric className="metric">
                linha de corte 2023 · 672
              </span>
            </div>
          </div>
          <div className="mt-4 flex items-end justify-between gap-4">
            <div>
              <p className="text-micro tracking-wide text-muted-foreground uppercase">
                Ritmo
              </p>
              <p data-numeric className="metric text-body font-medium">
                +37 / 7 dias
              </p>
            </div>
            <Sparkline className="max-w-[55%]" />
          </div>

          <dl className="mt-4 grid grid-cols-4 gap-3 border-t border-border pt-4">
            {[
              ["Cliques", "1.204"],
              ["Iniciados", "612"],
              ["Enviados", "451"],
              ["Aceitos", "428"],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-micro text-muted-foreground">{k}</dt>
                <dd data-numeric className="metric text-body font-medium">
                  {v}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="grid gap-px bg-border sm:col-span-2">
          <div className="bg-card p-4">
            <p className="text-micro tracking-wide text-muted-foreground uppercase">
              Origem por região
            </p>
            <MiniMap className="mt-3" />
          </div>
          <div className="bg-card p-4">
            <p className="text-micro tracking-wide text-muted-foreground uppercase">
              Equipe
            </p>
            <ul className="mt-2 space-y-2">
              {[
                ["Link A", 96],
                ["Link K", 74],
                ["Link B", 58],
              ].map(([nome, valor]) => (
                <li key={String(nome)} className="flex items-center gap-2">
                  <span className="metric w-[3.75rem] shrink-0 text-micro text-muted-foreground">
                    {nome}
                  </span>
                  <Bar pct={Number(valor)} />
                  <span
                    data-numeric
                    className="metric w-6 shrink-0 text-right text-micro"
                  >
                    {valor}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Mockup do formulário público de apoio. */
export function FormMockup({ className }: { className?: string }) {
  return (
    <UiFrame titulo="passa5.app / a-7f2" className={className}>
      <div className="space-y-3">
        <div>
          <p className="text-micro tracking-wide text-muted-foreground uppercase">
            Bairro
          </p>
          <div className="mt-1 flex h-9 items-center rounded-md border border-border px-2.5 text-body">
            Vila Embratel
          </div>
        </div>
        <div>
          <p className="text-micro tracking-wide text-muted-foreground uppercase">
            Você pretende apoiar?
          </p>
          <div className="mt-1 grid grid-cols-3 gap-1.5">
            {["Sim", "Talvez", "Não decidi"].map((o, i) => (
              <span
                key={o}
                className={cn(
                  "flex h-9 items-center justify-center rounded-md border text-micro",
                  i === 0
                    ? "border-foreground bg-foreground text-background"
                    : "border-border text-muted-foreground",
                )}
              >
                {o}
              </span>
            ))}
          </div>
        </div>
        <p className="text-micro text-muted-foreground">
          Nome é opcional e não fica armazenado.
        </p>
      </div>
    </UiFrame>
  );
}

/** Barras de referência para a seção de projeção. */
export function ProjectionScale({
  label,
  marker,
  range,
}: {
  label: string;
  marker?: number | undefined;
  range?: [number, number] | undefined;
}) {
  return (
    <div className="py-4">
      <p className="text-micro tracking-wide text-muted-foreground uppercase">
        {label}
      </p>
      <div className="relative mt-3 h-px w-full bg-border-strong">
        {range ? (
          <span
            className="absolute -top-1 h-2 rounded-full bg-success/35"
            style={{ left: `${range[0]}%`, width: `${range[1] - range[0]}%` }}
          />
        ) : null}
        {typeof marker === "number" ? (
          <span
            className="absolute -top-[3px] size-1.75 -translate-x-1/2 rounded-full bg-foreground"
            style={{ left: `${marker}%` }}
          />
        ) : null}
      </div>
    </div>
  );
}
