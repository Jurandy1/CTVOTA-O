import { createFileRoute } from "@tanstack/react-router";
import {
  Panel,
  SectionTitle,
  BarRow,
  DemoBadge,
  TransparencyNotice,
} from "@/components/passa5/primitives";
import { formatInt } from "@/config/passa5";
import { DEMO_ALERTAS, DEMO_EQUIPE } from "@/data/demo-campanha";

export const Route = createFileRoute("/app/equipe")({
  head: () => ({
    meta: [
      { title: "Equipe da campanha — Passa5" },
      { name: "description", content: "Ranking agregado dos integrantes, ritmo por pessoa e alertas de atividade anormal." },
      { property: "og:title", content: "Equipe da campanha — Passa5" },
      { property: "og:description", content: "Ranking agregado dos integrantes, ritmo por pessoa e alertas de atividade anormal." },
    ],
  }),
  component: Page,
});

function Page() {
  const max = DEMO_EQUIPE[0]?.apoios ?? 1;
  const total = DEMO_EQUIPE.reduce((s, i) => s + i.apoios, 0);

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-section font-semibold">Equipe da campanha</h1>
          <p className="text-micro text-muted-foreground">
            {DEMO_EQUIPE.length} integrantes ativos · {formatInt(total)} apoios
            trazidos por links individuais
          </p>
        </div>
        <DemoBadge />
      </div>

      <Panel>
        <SectionTitle hint="ranking agregado">Integrantes</SectionTitle>
        <div className="divide-y divide-border">
          {DEMO_EQUIPE.map((i) => (
            <BarRow
              key={i.link_id}
              label={i.nome}
              sub={`${i.papel} · ${formatInt(i.cliques)} cliques · +${i.ritmo_7d} / 7 dias`}
              valor={formatInt(i.apoios)}
              pct={(i.apoios / max) * 100}
            />
          ))}
        </div>
      </Panel>

      <Panel>
        <SectionTitle>Atividade a verificar</SectionTitle>
        <ul className="divide-y divide-border">
          {DEMO_ALERTAS.map((a) => (
            <li key={a.tipo} className="py-3 first:pt-0 last:pb-0">
              <p className="text-body font-medium">{a.tipo}</p>
              <p className="text-micro text-muted-foreground">{a.detalhe}</p>
            </li>
          ))}
        </ul>
      </Panel>

      <TransparencyNotice />
    </div>
  );
}
