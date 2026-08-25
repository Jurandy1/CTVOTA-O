import { createFileRoute } from "@tanstack/react-router";
import {
  Panel,
  SectionTitle,
  Label,
  DemoBadge,
  TransparencyNotice,
} from "@/components/passa5/primitives";
import { formatInt } from "@/config/passa5";
import { DEMO_APOIOS, DEMO_APOIOS_RECENTES } from "@/data/demo-campanha";

export const Route = createFileRoute("/app/apoios")({
  head: () => ({
    meta: [
      { title: "Apoios declarados — Passa5" },
      { name: "description", content: "Lista agregada de apoios declarados por período, origem e região — sempre sem dados identificáveis." },
      { property: "og:title", content: "Apoios declarados — Passa5" },
      { property: "og:description", content: "Lista agregada de apoios declarados por período, origem e região — sempre sem dados identificáveis." },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-section font-semibold">Apoios declarados</h1>
          <p className="text-micro text-muted-foreground">
            Nome e CPF nunca são exibidos nesta tela.
          </p>
        </div>
        <DemoBadge />
      </div>

      <Panel>
        <SectionTitle>Resumo</SectionTitle>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            ["Aceitos", DEMO_APOIOS.aceitos],
            ["Em revisão", DEMO_APOIOS.em_revisao],
            ["Descartados", DEMO_APOIOS.descartados],
            ["Ritmo 7 dias", DEMO_APOIOS.ritmo_7d],
          ].map(([k, v]) => (
            <div key={String(k)}>
              <Label>{k}</Label>
              <p data-numeric className="metric mt-1 text-body font-semibold">
                {formatInt(Number(v))}
              </p>
            </div>
          ))}
        </div>
      </Panel>

      <Panel>
        <SectionTitle hint="registros agregados">Mais recentes</SectionTitle>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[36rem] text-body">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 font-medium">Quando</th>
                <th className="py-2 font-medium">Origem</th>
                <th className="py-2 font-medium">Bairro</th>
                <th className="py-2 font-medium">Intenção</th>
                <th className="py-2 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {DEMO_APOIOS_RECENTES.map((a, idx) => (
                <tr
                  key={`${a.quando}-${idx}`}
                  className="border-b border-border last:border-0"
                >
                  <td className="py-2 text-muted-foreground">{a.quando}</td>
                  <td className="py-2">{a.origem}</td>
                  <td className="py-2">{a.bairro}</td>
                  <td className="py-2">{a.intencao}</td>
                  <td className="py-2 text-muted-foreground">{a.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>

      <TransparencyNotice />
    </div>
  );
}
