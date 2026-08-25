import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Crosshair } from "lucide-react";
import {
  BarRow,
  PageIntro,
  Panel,
  SectionTitle,
  TransparencyNotice,
} from "@/components/passa5/primitives";
import { MapaCampanha, type CamadasMapa } from "@/components/passa5/mapa-real";
import { SMALL_GROUP_SUPPRESSION, formatInt } from "@/config/passa5";
import { DEMO_CAMPANHA } from "@/data/demo-campanha";
import {
  DEMO_PRIORITARIAS,
  DEMO_REGIOES,
  DEMO_REGIOES_SEM_AMOSTRA,
  DEMO_REGIOES_VISIVEIS,
  type RegiaoDemo,
} from "@/data/demo-mapa";

export const Route = createFileRoute("/app/mapa")({
  head: () => ({
    meta: [
      { title: "Distribuição territorial — ContaVotos" },
      {
        name: "description",
        content: "Veja onde a candidatura está avançando, sempre por região e nunca por pessoa.",
      },
    ],
  }),
  component: Page,
});

type Periodo = "todos" | "7d" | "30d" | "crescimento" | "prioritarias";

const PERIODOS: { id: Periodo; label: string }[] = [
  { id: "todos", label: "Todos" },
  { id: "7d", label: "Últimos 7 dias" },
  { id: "30d", label: "Últimos 30 dias" },
  { id: "crescimento", label: "Só quem cresceu" },
  { id: "prioritarias", label: "Regiões prioritárias" },
];

function Page() {
  const [periodo, setPeriodo] = useState<Periodo>("todos");
  const [camadas] = useState<CamadasMapa>({
    apoios: true,
    crescimento: true,
    regioes: true,
  });
  const [recentrar, setRecentrar] = useState(0);

  const regioes = useMemo(() => {
    const base: RegiaoDemo[] = DEMO_REGIOES.map((r) => {
      if (periodo === "7d") {
        return { ...r, apoios: r.ritmo_7d, visivel: r.ritmo_7d >= SMALL_GROUP_SUPPRESSION };
      }
      if (periodo === "30d") {
        return { ...r, apoios: r.apoios_30d, visivel: r.apoios_30d >= SMALL_GROUP_SUPPRESSION };
      }
      return r;
    });
    if (periodo === "crescimento") return base.filter((r) => r.ritmo_7d >= 3);
    if (periodo === "prioritarias") return base.filter((r) => DEMO_PRIORITARIAS.includes(r.id));
    return base;
  }, [periodo]);

  const max = DEMO_REGIOES_VISIVEIS[0]?.apoios ?? 1;
  const top = DEMO_REGIOES_VISIVEIS.slice(0, 3);

  return (
    <div className="grid gap-8">
      <PageIntro
        titulo="Distribuição territorial"
        descricao="Veja onde a candidatura está avançando — sempre por região, nunca por pessoa."
      />

      <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
        {PERIODOS.map((p) => {
          const ativo = periodo === p.id;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => setPeriodo(p.id)}
              aria-pressed={ativo}
              className={
                "min-h-10 shrink-0 rounded-full px-4 text-body transition-colors " +
                (ativo
                  ? "bg-ink text-ink-foreground"
                  : "bg-card text-muted-foreground ring-1 ring-border hover:text-ink")
              }
            >
              {p.label}
            </button>
          );
        })}
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_19rem]">
        <div className="relative">
          <MapaCampanha
            regioes={regioes}
            areaSlug={DEMO_CAMPANHA.area_slug}
            camadas={camadas}
            recentrarKey={recentrar}
            className="h-[62vh] min-h-[22rem] w-full lg:h-[68vh]"
            descricao={`Mapa de ${DEMO_CAMPANHA.area}. ${DEMO_REGIOES_VISIVEIS.length} regiões com apoios visíveis.`}
          />
          <button
            type="button"
            onClick={() => setRecentrar((n) => n + 1)}
            className="absolute top-3 left-3 inline-flex min-h-10 items-center gap-2 rounded-full bg-card px-3 text-body shadow-panel"
          >
            <Crosshair className="size-4" aria-hidden />
            Minha área
          </button>
        </div>

        <Panel>
          <SectionTitle>Regiões prioritárias</SectionTitle>
          <ul className="grid gap-4">
            {top.map((r) => (
              <li key={r.id}>
                <div className="flex items-baseline justify-between gap-3">
                  <p className="text-body font-medium text-ink">
                    {r.nome}
                  </p>
                  <p data-numeric className="metric text-body font-semibold text-ink">
                    {formatInt(r.apoios)}
                  </p>
                </div>
                <p className="mt-1 text-micro text-muted-foreground">
                  +{r.ritmo_7d} esta semana
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-micro text-muted-foreground">
            Cada círculo é uma região inteira — nunca uma pessoa ou um endereço.
          </p>
        </Panel>
      </div>

      <Panel>
        <SectionTitle hint="mesmo dado do mapa, em lista">
          Desempenho territorial
        </SectionTitle>
        <div>
          {DEMO_REGIOES_VISIVEIS.map((r) => (
            <BarRow
              key={r.id}
              label={r.nome}
              sub={`${formatInt(r.apoios)} apoios · +${r.ritmo_7d} esta semana`}
              valor=""
              pct={(r.apoios / max) * 100}
            />
          ))}
        </div>
        <p className="mt-4 text-micro text-muted-foreground">
          {DEMO_REGIOES_SEM_AMOSTRA.length} regiões com menos de {SMALL_GROUP_SUPPRESSION}{" "}
          apoios aparecem no mapa sem número, para proteger quem declarou apoio.
        </p>
      </Panel>

      <TransparencyNotice />
    </div>
  );
}
