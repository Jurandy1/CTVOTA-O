import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { SiteLayout, PageHeader } from "@/components/passa5/site-chrome";
import { Panel, PendingBadge } from "@/components/passa5/primitives";
import { PLANOS, TRIAL, formatBRL } from "@/config/passa5";

export const Route = createFileRoute("/precos")({
  head: () => ({
    meta: [
      { title: "Preços — Passa5" },
      {
        name: "description",
        content:
          "Três planos por ciclo eleitoral: Essencial R$ 297, Campanha R$ 597 e Chapa R$ 1.297. 14 dias de teste sem cartão.",
      },
      { property: "og:title", content: "Preços — Passa5" },
      {
        property: "og:description",
        content:
          "Planos por ciclo eleitoral para candidatos a Conselheiro Tutelar de São Luís/MA.",
      },
    ],
  }),
  component: Precos,
});

function Precos() {
  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Planos"
        titulo="Um pagamento por ciclo eleitoral"
        descricao="Sem mensalidade escondida. O valor cobre o ciclo completo da campanha, com Pix, boleto ou cartão."
      />

      <div className="mx-auto max-w-6xl px-4 pb-16">
        <div className="grid gap-4 md:grid-cols-3">
          {PLANOS.map((p) => (
            <Panel
              key={p.id}
              className={p.destaque ? "border-border-strong" : undefined}
            >
              <div className="flex items-baseline justify-between">
                <h2 className="text-section font-semibold">{p.nome}</h2>
                {p.destaque ? (
                  <span className="rounded-md bg-secondary px-2 py-0.5 text-micro font-medium">
                    Mais usado
                  </span>
                ) : null}
              </div>
              <p data-numeric className="metric mt-3 text-[2rem] font-semibold">
                {formatBRL(p.preco)}
              </p>
              <p className="text-micro text-muted-foreground">
                por ciclo eleitoral · {p.integrantes}
              </p>
              <ul className="mt-4 space-y-2">
                {p.itens.map((i) => (
                  <li key={i} className="flex gap-2 text-body">
                    <Check className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                    <span>{i}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/criar-conta"
                className="mt-5 inline-flex h-12 w-full items-center justify-center rounded-md border border-border text-body font-medium transition-colors hover:bg-surface data-[destaque=true]:border-transparent data-[destaque=true]:bg-primary data-[destaque=true]:text-primary-foreground"
                data-destaque={p.destaque ? "true" : "false"}
              >
                Começar teste de {TRIAL.dias} dias
              </Link>
            </Panel>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <PendingBadge>Cobrança via Asaas — integração pendente</PendingBadge>
          <p className="text-micro text-muted-foreground">
            Após o teste, a conta entra em modo leitura. Nenhum dado é apagado
            automaticamente.
          </p>
        </div>
      </div>
    </SiteLayout>
  );
}
