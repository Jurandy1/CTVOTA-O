import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout, PageHeader } from "@/components/passa5/site-chrome";
import { DashboardMockup } from "@/components/passa5/mockups";
import { TransparencyNotice } from "@/components/passa5/primitives";

export const Route = createFileRoute("/como-funciona")({
  head: () => ({
    meta: [
      { title: "Como funciona o ContaVotos" },
      {
        name: "description",
        content:
          "Crie sua campanha, convide a equipe e acompanhe os resultados com mapa, ranking e recomendações.",
      },
    ],
  }),
  component: ComoFunciona,
});

function ComoFunciona() {
  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Como funciona"
        titulo="Três passos para enxergar a campanha."
        descricao="Do cadastro ao painel: o ContaVotos organiza apoios declarados por região e por integrante — sem expor quem declarou."
      />

      <div className="mx-auto max-w-6xl px-4 pb-16">
        <ol className="grid gap-4 md:grid-cols-3">
          {[
            ["1", "Crie sua campanha", "Escolha o Conselho Tutelar e comece o teste de 14 dias, sem cartão."],
            ["2", "Convide sua equipe", "Cada pessoa recebe um link. Você vê de onde vem o apoio, nunca o nome do eleitor."],
            ["3", "Acompanhe os resultados", "Ritmo, mapa, ranking e uma próxima ação recomendada em um só lugar."],
          ].map(([n, t, d]) => (
            <li key={n} className="panel p-6">
              <p className="metric text-micro text-primary">{n}</p>
              <h2 className="mt-3 text-section font-semibold text-ink">{t}</h2>
              <p className="mt-2 text-body text-muted-foreground">{d}</p>
            </li>
          ))}
        </ol>

        <div className="mt-12">
          <DashboardMockup />
        </div>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link to="/criar-conta" className="btn-ink h-12 px-6">
            Começar minha campanha
          </Link>
          <Link to="/entrar" className="btn-ghost h-12 px-6">
            Ver demonstração
          </Link>
        </div>

        <TransparencyNotice className="mt-10" />
      </div>
    </SiteLayout>
  );
}
