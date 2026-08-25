import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout, PageHeader } from "@/components/passa5/site-chrome";
import { Panel, Label, TransparencyNotice } from "@/components/passa5/primitives";
import { ALL_REFERENCE_LINES, DATASET_2023 } from "@/data/historico-2023";
import { formatInt } from "@/config/passa5";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Passa5 — Inteligência de campanha para Conselho Tutelar" },
      {
        name: "description",
        content:
          "Meça apoios declarados por área em São Luís/MA e compare com a linha de corte histórica de 2023. Links por integrante, painel agregado e privacidade por padrão.",
      },
      {
        property: "og:title",
        content: "Passa5 — Inteligência de campanha para Conselho Tutelar",
      },
      {
        property: "og:description",
        content:
          "Apoios declarados por área, ritmo semanal e distância até a referência histórica de 2023 em São Luís/MA.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  const linhas = [...ALL_REFERENCE_LINES].sort(
    (a, b) => b.linha_de_corte - a.linha_de_corte,
  );

  return (
    <SiteLayout>
      <PageHeader
        eyebrow="São Luís/MA · Conselho Tutelar"
        titulo="Quantos apoios você já tem — e quanto falta para a linha de corte da sua área"
        descricao="O Passa5 organiza os apoios declarados da sua campanha por período, origem e região, e compara o que você mede hoje com o resultado de 2023 na sua área."
      />

      <div className="mx-auto max-w-6xl px-4">
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            to="/criar-conta"
            className="inline-flex h-12 items-center justify-center rounded-md bg-primary px-5 text-body font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Criar minha campanha
          </Link>
          <Link
            to="/como-funciona"
            className="inline-flex h-12 items-center justify-center rounded-md border border-border px-5 text-body font-medium transition-colors hover:bg-surface"
          >
            Ver como funciona
          </Link>
        </div>
        <p className="mt-3 text-micro text-muted-foreground">
          14 dias de teste, sem cartão. Depois do teste a conta fica em modo
          leitura — nenhum dado é apagado.
        </p>
      </div>

      <section className="mx-auto mt-12 max-w-6xl px-4">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              t: "Um link para cada integrante",
              d: "Cada pessoa da equipe recebe um link próprio. Você vê de onde vem cada apoio declarado, sem saber quem declarou.",
            },
            {
              t: "Comparação com 2023",
              d: "A linha de corte, a linha de suplência e o teto de referência da sua área vêm do resultado oficial publicado em 2023.",
            },
            {
              t: "Privacidade por padrão",
              d: "Nome do eleitor é opcional e não fica guardado. CPF serve só para evitar duplicidade e nunca é mostrado à campanha.",
            },
          ].map((c) => (
            <Panel key={c.t}>
              <h2 className="text-body font-semibold">{c.t}</h2>
              <p className="mt-2 text-body text-muted-foreground">{c.d}</p>
            </Panel>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-12 max-w-6xl px-4 pb-16">
        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-section font-semibold">
            Linha de corte por área em 2023
          </h2>
          <span className="text-micro text-muted-foreground">
            Dataset {DATASET_2023.version} · {DATASET_2023.source_document}
          </span>
        </div>

        <div className="panel overflow-hidden">
          <div className="hidden grid-cols-[1.6fr_repeat(3,0.8fr)] gap-3 border-b border-border px-4 py-2.5 md:grid">
            <Label>Área</Label>
            <Label>Linha de corte</Label>
            <Label>Suplência</Label>
            <Label>Teto</Label>
          </div>
          <ul className="divide-y divide-border">
            {linhas.map((l) => (
              <li
                key={l.slug}
                className="grid grid-cols-2 gap-2 px-4 py-3 md:grid-cols-[1.6fr_repeat(3,0.8fr)] md:gap-3"
              >
                <span className="col-span-2 text-body font-medium md:col-span-1">
                  {l.area}
                </span>
                <span className="text-body">
                  <span className="md:hidden">
                    <Label>Corte</Label>{" "}
                  </span>
                  <span data-numeric className="metric">
                    {formatInt(l.linha_de_corte)}
                  </span>
                </span>
                <span className="text-body text-muted-foreground">
                  <span className="md:hidden">
                    <Label>Suplência</Label>{" "}
                  </span>
                  <span data-numeric className="metric">
                    {formatInt(l.linha_de_suplencia)}
                  </span>
                </span>
                <span className="text-body text-muted-foreground">
                  <span className="md:hidden">
                    <Label>Teto</Label>{" "}
                  </span>
                  <span data-numeric className="metric">
                    {formatInt(l.teto_de_referencia)}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <TransparencyNotice className="mt-4" />
      </section>
    </SiteLayout>
  );
}
