import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Panel,
  SectionTitle,
  Label,
  DemoBadge,
  TransparencyNotice,
} from "@/components/passa5/primitives";
import { Button } from "@/components/ui/button";
import { DEMO_CAMPANHA, DEMO_RELATORIOS } from "@/data/demo-campanha";
import {
  AREAS_CONSELHOS,
  areaPorSlug,
  bairrosDaArea,
  subregioesDaArea,
} from "@/data/areas-bairros";

export const Route = createFileRoute("/app/relatorios")({
  head: () => ({
    meta: [
      { title: "Relatórios da campanha — Passa5" },
      { name: "description", content: "Relatórios agregados por área do Conselho Tutelar, período, região e equipe, com exportação nos planos Campanha e Chapa." },
      { property: "og:title", content: "Relatórios da campanha — Passa5" },
      { property: "og:description", content: "Relatórios agregados por área do Conselho Tutelar, período, região e equipe." },
    ],
  }),
  component: Page,
});

function Page() {
  const [areaSlug, setAreaSlug] = useState<string>(DEMO_CAMPANHA.area_slug);
  const area = areaPorSlug(areaSlug);
  const bairros = bairrosDaArea(areaSlug);
  const subregioes = subregioesDaArea(areaSlug);
  const daCampanha = areaSlug === DEMO_CAMPANHA.area_slug;

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-section font-semibold">Relatórios da campanha</h1>
          <p className="text-micro text-muted-foreground">
            Exportação incluída no plano {DEMO_CAMPANHA.plano}.
          </p>
        </div>
        <DemoBadge />
      </div>

      <Panel>
        <SectionTitle hint="área do Conselho Tutelar">Filtrar por área</SectionTitle>
        <div className="grid gap-1.5 sm:max-w-md">
          <Label>Área eleitoral</Label>
          <select
            aria-label="Área eleitoral do relatório"
            value={areaSlug}
            onChange={(e) => setAreaSlug(e.target.value)}
            className="h-11 rounded-md border border-input bg-background px-3 text-body"
          >
            {AREAS_CONSELHOS.map((a) => (
              <option key={a.slug} value={a.slug}>
                {a.area}
              </option>
            ))}
          </select>
        </div>
        <p className="mt-3 text-body">
          {area?.nome_oficial} — <span data-numeric className="metric font-medium">{bairros.length}</span>{" "}
          bairros na área de abrangência
          {subregioes.length
            ? `, organizados em ${subregioes.length} subregiões (${subregioes.join(", ")})`
            : ""}
          .
        </p>
        {!daCampanha ? (
          <p className="mt-2 text-micro text-muted-foreground">
            Sua campanha está cadastrada em {DEMO_CAMPANHA.area}. Outras áreas
            servem apenas para consultar a abrangência oficial — não há apoios seus
            fora da sua área.
          </p>
        ) : null}
        <details className="mt-4">
          <summary className="cursor-pointer text-body font-medium">
            Ver bairros desta área
          </summary>
          <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1">
            {bairros.map((b) => (
              <li key={`${b.chave}-${b.subregiao ?? ""}`} className="text-micro text-muted-foreground">
                {b.nome}
                {b.subregiao ? ` (${b.subregiao})` : ""}
              </li>
            ))}
          </ul>
        </details>
        <p className="mt-3 text-micro text-muted-foreground">
          Fonte da abrangência: Lei Municipal nº 5.961/2015, Anexo II (republicado
          na errata do Edital nº 01/CMDCA/2023).
        </p>
      </Panel>

      <Panel>
        <SectionTitle hint="somente agregados">Disponíveis</SectionTitle>
        <ul className="divide-y divide-border">
          {DEMO_RELATORIOS.map((r) => (
            <li
              key={r.nome}
              className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
            >
              <div>
                <p className="text-body font-medium">{r.nome}</p>
                <p className="text-micro text-muted-foreground">{r.detalhe}</p>
              </div>
              <Button variant="outline" size="sm" disabled>
                Exportar
              </Button>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-micro text-muted-foreground">
          Relatórios sempre no recorte de {area?.area}. A exportação real depende do
          backend da campanha.
        </p>
      </Panel>

      <TransparencyNotice />
    </div>
  );
}
