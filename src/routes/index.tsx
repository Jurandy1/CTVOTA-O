import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/passa5/site-chrome";
import { DashboardMockup } from "@/components/passa5/mockups";
import { formatBRL, formatInt, PERIODO_COBRANCA, PLANO_CAMPANHA } from "@/config/passa5";
import { ALL_REFERENCE_LINES, DATASET_2023 } from "@/data/historico-2023";
import { TransparencyNotice } from "@/components/passa5/primitives";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ContaVotos — Inteligência de campanha para Conselho Tutelar" },
      {
        name: "description",
        content:
          "Saiba quantos apoios você já conquistou, onde sua campanha está crescendo e quais regiões precisam de mais atenção.",
      },
    ],
  }),
  component: Home,
});

const BENEFICIOS = [
  {
    t: "Acompanhe sua campanha",
    d: "Tenha uma visão clara do crescimento, do ritmo e da distância até a referência da sua área.",
  },
  {
    t: "Saiba onde agir",
    d: "Descubra quais regiões estão crescendo e onde a equipe precisa concentrar esforço.",
  },
  {
    t: "Organize sua equipe",
    d: "Entenda quem está trazendo mais apoios e como cada link está convertendo.",
  },
  {
    t: "Compartilhe links individuais",
    d: "Cada integrante recebe um link próprio. Você vê a origem, nunca a pessoa que declarou.",
  },
  {
    t: "Transforme dados em decisões",
    d: "Receba alertas e uma próxima ação recomendada — não só uma tabela de números.",
  },
];

function Home() {
  const linhas = [...ALL_REFERENCE_LINES].sort(
    (a, b) => b.linha_de_corte - a.linha_de_corte,
  );

  return (
    <SiteLayout>
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 pt-12 pb-8 md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] md:pt-20 md:pb-16">
        <div>
          <p className="text-label font-medium tracking-wide text-muted-foreground uppercase">
            São Luís/MA · Conselho Tutelar
          </p>
          <h1 className="mt-4 max-w-xl text-[2.35rem] leading-[1.08] font-semibold tracking-tight text-ink md:text-display">
            Sua campanha organizada para crescer.
          </h1>
          <p className="mt-5 max-w-lg text-lead text-muted-foreground">
            Saiba quantos apoios você já conquistou, onde sua campanha está
            crescendo e quais regiões precisam de mais atenção.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/criar-conta" className="btn-ink h-12 px-6">
              Começar minha campanha
            </Link>
            <Link to="/entrar" className="btn-ghost h-12 px-6">
              Ver demonstração
            </Link>
          </div>
          <p className="mt-4 text-micro text-muted-foreground">
            14 dias grátis · Sem cartão
          </p>
        </div>
        <DashboardMockup />
      </section>

      <section className="border-y border-border bg-card">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 md:grid-cols-3 lg:grid-cols-5">
          {BENEFICIOS.map((b) => (
            <div key={b.t}>
              <h2 className="text-body font-semibold text-ink">{b.t}</h2>
              <p className="mt-2 text-body text-muted-foreground">{b.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <p className="text-label font-medium tracking-wide text-muted-foreground uppercase">
          O produto
        </p>
        <h2 className="mt-2 max-w-2xl text-title font-semibold text-ink">
          O painel que transforma apoios em próxima ação.
        </h2>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {[
            ["428", "apoios já conquistados"],
            ["+37", "esta semana"],
            ["64%", "da referência de 2023"],
          ].map(([n, l]) => (
            <div key={l} className="panel p-6">
              <p data-numeric className="metric text-[2.4rem] font-semibold text-ink">
                {n}
              </p>
              <p className="mt-2 text-body text-muted-foreground">{l}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="panel p-6">
            <p className="text-micro text-muted-foreground">Onde cresce</p>
            <p className="mt-2 text-body font-medium text-ink">Anjo da Guarda · 84</p>
            <p className="text-body text-muted-foreground">Vila Embratel · 71</p>
          </div>
          <div className="panel p-6">
            <p className="text-micro text-muted-foreground">Quem traz apoios</p>
            <p className="mt-2 text-body font-medium text-ink">Raimunda Sousa · 96</p>
            <p className="text-body text-muted-foreground">+9 esta semana</p>
          </div>
        </div>
      </section>

      <section className="bg-ink text-ink-foreground">
        <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
          <h2 className="text-title font-semibold text-white">Como funciona</h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {[
              ["1", "Crie sua campanha", "Escolha sua área em São Luís e comece o teste em minutos."],
              ["2", "Convide sua equipe", "Cada integrante recebe um link próprio para captar apoios."],
              ["3", "Acompanhe os resultados", "Veja ritmo, mapa, ranking e a próxima melhor ação."],
            ].map(([n, t, d]) => (
              <li key={n}>
                <p className="metric text-micro text-primary">{n}</p>
                <h3 className="mt-3 text-section font-semibold text-white">{t}</h3>
                <p className="mt-2 text-body text-white/70">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <div className="panel mx-auto max-w-xl p-8 text-center md:p-12">
          <p className="text-label font-medium tracking-wide text-muted-foreground uppercase">
            Plano
          </p>
          <p data-numeric className="metric mt-4 text-hero font-semibold text-ink">
            {formatBRL(PLANO_CAMPANHA.preco)}
          </p>
          <p className="mt-2 text-body text-muted-foreground">{PERIODO_COBRANCA}</p>
          <p className="mt-5 text-body font-medium text-ink">Inclui tudo.</p>
          <p className="mt-2 text-body text-muted-foreground">
            Painel, mapa, equipe, links individuais, alertas e relatórios.
          </p>
          <Link to="/criar-conta" className="btn-ink mt-8 h-12 w-full">
            Começar minha campanha
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-section font-semibold text-ink">
            Linha de corte por área em 2023
          </h2>
          <span className="text-micro text-muted-foreground">
            Dataset {DATASET_2023.version}
          </span>
        </div>
        <div className="panel overflow-hidden p-0 md:p-0">
          <ul className="divide-y divide-border">
            {linhas.map((l) => (
              <li
                key={l.slug}
                className="flex flex-wrap items-baseline justify-between gap-2 px-5 py-3.5"
              >
                <span className="text-body font-medium text-ink">{l.area}</span>
                <span data-numeric className="metric text-body text-muted-foreground">
                  corte {formatInt(l.linha_de_corte)}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <TransparencyNotice className="mt-5" />
      </section>
    </SiteLayout>
  );
}
