import { createFileRoute } from "@tanstack/react-router";
import {
  Panel,
  SectionTitle,
  Label,
  DemoBadge,
  TransparencyNotice,
} from "@/components/passa5/primitives";
import { formatInt } from "@/config/passa5";
import { DEMO_EQUIPE, DEMO_LINK_PUBLICO } from "@/data/demo-campanha";

export const Route = createFileRoute("/app/links")({
  head: () => ({
    meta: [
      { title: "Links da campanha — Passa5" },
      { name: "description", content: "Link público da campanha e links individuais por integrante, com QR code e acompanhamento de funil." },
      { property: "og:title", content: "Links da campanha — Passa5" },
      { property: "og:description", content: "Link público da campanha e links individuais por integrante, com QR code e acompanhamento de funil." },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-section font-semibold">Links da campanha</h1>
          <p className="text-micro text-muted-foreground">
            Identificadores não sequenciais, um por integrante.
          </p>
        </div>
        <DemoBadge />
      </div>

      <Panel>
        <SectionTitle hint="aberto a qualquer pessoa">Link público</SectionTitle>
        <p data-numeric className="metric text-body">
          passa5.app/a/{DEMO_LINK_PUBLICO.link_id}
        </p>
        <div className="mt-3 grid grid-cols-2 gap-3 border-t border-border pt-3 sm:grid-cols-4">
          <div>
            <Label>Cliques</Label>
            <p data-numeric className="metric text-body font-medium">
              {formatInt(DEMO_LINK_PUBLICO.cliques)}
            </p>
          </div>
          <div>
            <Label>Apoios aceitos</Label>
            <p data-numeric className="metric text-body font-medium">
              {formatInt(DEMO_LINK_PUBLICO.apoios)}
            </p>
          </div>
        </div>
      </Panel>

      <Panel>
        <SectionTitle hint="um por integrante">Links individuais</SectionTitle>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[34rem] text-body">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 font-medium">Integrante</th>
                <th className="py-2 font-medium">Link</th>
                <th className="py-2 text-right font-medium">Cliques</th>
                <th className="py-2 text-right font-medium">Apoios</th>
              </tr>
            </thead>
            <tbody>
              {DEMO_EQUIPE.map((i) => (
                <tr key={i.link_id} className="border-b border-border last:border-0">
                  <td className="py-2">{i.nome}</td>
                  <td data-numeric className="metric py-2 text-micro text-muted-foreground">
                    /a/{i.link_id}
                  </td>
                  <td data-numeric className="metric py-2 text-right tabular-nums">
                    {formatInt(i.cliques)}
                  </td>
                  <td data-numeric className="metric py-2 text-right font-medium tabular-nums">
                    {formatInt(i.apoios)}
                  </td>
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
