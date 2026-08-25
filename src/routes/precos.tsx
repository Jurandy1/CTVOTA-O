import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout, PageHeader } from "@/components/passa5/site-chrome";
import { formatBRL, PERIODO_COBRANCA, PLANO_CAMPANHA } from "@/config/passa5";

export const Route = createFileRoute("/precos")({
  head: () => ({
    meta: [
      { title: "Preços — ContaVotos" },
      {
        name: "description",
        content: "Plano Campanha por R$ 30 por mês. Inclui tudo. 14 dias grátis, sem cartão.",
      },
    ],
  }),
  component: Precos,
});

function Precos() {
  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Preços"
        titulo="Um plano. Inclui tudo."
        descricao="R$ 30 por mês. Inclui o painel completo. 14 dias para testar, sem cartão."
      />

      <div className="mx-auto max-w-xl px-4 pb-20">
        <div className="panel p-8 text-center md:p-12">
          <p className="text-body font-medium text-ink">Campanha</p>
          <p data-numeric className="metric mt-4 text-hero font-semibold text-ink">
            {formatBRL(PLANO_CAMPANHA.preco)}
          </p>
          <p className="mt-2 text-body text-muted-foreground">{PERIODO_COBRANCA}</p>
          <ul className="mt-8 space-y-3 text-left text-body text-muted-foreground">
            {[
              "Painel de apoios e ritmo da campanha",
              "Mapa agregado por região",
              "Links individuais para a equipe",
              "Alertas e próxima melhor ação",
              "Relatórios e referência histórica de 2023",
            ].map((item) => (
              <li key={item} className="flex gap-2">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                {item}
              </li>
            ))}
          </ul>
          <Link to="/criar-conta" className="btn-ink mt-8 h-12 w-full">
            Começar minha campanha
          </Link>
          <p className="mt-4 text-micro text-muted-foreground">
            14 dias grátis · Sem cartão. Depois do teste a conta fica em modo
            leitura — nenhum dado é apagado.
          </p>
        </div>
      </div>
    </SiteLayout>
  );
}
