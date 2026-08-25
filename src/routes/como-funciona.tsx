import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/passa5/site-chrome";
import { TransparencyNotice } from "@/components/passa5/primitives";
import {
  DashboardMockup,
  ExampleTag,
  FormMockup,
  MiniMap,
  ProjectionScale,
  Sparkline,
  UiFrame,
} from "@/components/passa5/mockups";
import {
  MIN_SAMPLE_FOR_PROJECTION,
  SMALL_GROUP_SUPPRESSION,
} from "@/config/passa5";

export const Route = createFileRoute("/como-funciona")({
  head: () => ({
    meta: [
      { title: "Como funciona o Passa5" },
      {
        name: "description",
        content:
          "Do link público ao painel: como o Passa5 registra apoios declarados, agrega por região e compara o ritmo com a referência histórica da sua área.",
      },
      { property: "og:title", content: "Como funciona o Passa5" },
      {
        property: "og:description",
        content:
          "Link por integrante, apoios agregados, comparação com 2023 e faixa estimada com amostra mínima.",
      },
    ],
  }),
  component: ComoFunciona,
});

const ETAPAS = [
  {
    t: "Crie sua campanha",
    d: "Escolha sua área e configure sua campanha.",
  },
  {
    t: "Compartilhe seus links",
    d: "Cada campanha recebe um link público e cada integrante recebe seu próprio link.",
  },
  {
    t: "Registre os apoios",
    d: "O eleitor responde em poucos segundos e o sistema registra o apoio de forma agregada.",
  },
  {
    t: "Acompanhe o ritmo",
    d: "O candidato acompanha evolução, equipe, origem dos apoios e referência histórica.",
  },
];

const FLUXO = [
  { t: "Link", d: "público ou individual" },
  { t: "Apoio declarado", d: "com consentimento" },
  { t: "Área / bairro", d: "agregado, nunca individual" },
  { t: "Painel", d: "ritmo e referência" },
];

const PRIVACIDADE = [
  [
    "Nome e CPF nunca ficam armazenados",
    "São pedidos para confirmar que é uma pessoa real, mas não entram no banco de dados nem em relatório algum.",
  ],
  ["Tudo é agregado", "O painel mostra contagens, não pessoas."],
  [
    "Nenhuma exposição individual",
    "O candidato nunca vê quem declarou apoio.",
  ],
  [
    "Concentrações pequenas ficam ocultas",
    `Regiões com menos de ${SMALL_GROUP_SUPPRESSION} apoios elegíveis não exibem métrica.`,
  ],
  [
    "CPF vira só um código, uma vez",
    "Serve exclusivamente para impedir apoio duplicado na mesma campanha — o número em si nunca é salvo, nem exibido ao candidato.",
  ],
];

function ComoFunciona() {
  return (
    <SiteLayout>
      {/* HERO */}
      <section className="mx-auto max-w-6xl px-4 pt-12 pb-14 md:pt-20 md:pb-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-micro font-medium tracking-[0.14em] text-muted-foreground uppercase">
              Como funciona
            </p>
            <h1 className="mt-5 text-[2.25rem] leading-[1.04] font-semibold tracking-[-0.03em] text-balance md:text-display">
              Do primeiro apoio ao mapa da sua campanha.
            </h1>
            <p className="mt-6 max-w-xl text-lead text-muted-foreground">
              O Passa5 transforma os apoios declarados que chegam pelos seus
              links em uma visão clara de onde sua campanha está, de onde vêm os
              apoios e como seu ritmo se compara à referência histórica da sua
              área.
            </p>
            <div className="mt-8 flex flex-col gap-2.5 sm:flex-row">
              <Link
                to="/criar-conta"
                className="inline-flex h-12 items-center justify-center rounded-md bg-primary px-6 text-body font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                Criar minha campanha
              </Link>
              <Link
                to="/precos"
                className="inline-flex h-12 items-center justify-center rounded-md border border-border-strong px-6 text-body font-medium transition-colors hover:bg-surface"
              >
                Ver preços
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <DashboardMockup />
            <ExampleTag className="mt-3" />
          </div>
        </div>
      </section>

      {/* ETAPAS — sem numeração visual */}
      <section className="border-t border-border bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-14 md:py-20">
          <h2 className="max-w-lg text-title font-semibold text-balance md:text-hero">
            Quatro movimentos, do link ao painel.
          </h2>

          <ol className="mt-10 grid gap-y-9 md:grid-cols-4 md:gap-x-8">
            {ETAPAS.map((e) => (
              <li key={e.t} className="relative">
                <div
                  className="mb-4 flex items-center gap-2 md:mb-5"
                  aria-hidden
                >
                  <span className="size-1.5 shrink-0 rounded-full bg-foreground" />
                  <span className="h-px flex-1 bg-border-strong" />
                </div>
                <h3 className="text-body font-semibold">{e.t}</h3>
                <p className="mt-2 max-w-xs text-body text-muted-foreground">
                  {e.d}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FLUXO */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-6xl px-4 py-14 md:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
            <div className="lg:col-span-5">
              <h2 className="text-title font-semibold text-balance md:text-hero">
                Seu link vira informação útil.
              </h2>
              <p className="mt-5 max-w-md text-body text-muted-foreground">
                O caminho é sempre o mesmo, e cada etapa reduz o detalhe: o que
                chega como resposta individual sai como número de região.
              </p>

              <ol className="mt-8">
                {FLUXO.map((f, i) => (
                  <li key={f.t} className="flex gap-4">
                    <div
                      className="flex flex-col items-center pt-1.5"
                      aria-hidden
                    >
                      <span className="size-1.5 rounded-full bg-foreground" />
                      {i < FLUXO.length - 1 ? (
                        <span className="my-1 w-px flex-1 bg-border-strong" />
                      ) : null}
                    </div>
                    <div className={i < FLUXO.length - 1 ? "pb-6" : ""}>
                      <p className="text-body font-medium">{f.t}</p>
                      <p className="text-body text-muted-foreground">{f.d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="lg:col-span-7">
              <div className="grid items-start gap-4 sm:grid-cols-2">
                <FormMockup />
                <UiFrame titulo="Passa5 · Origem agregada">
                  <MiniMap />
                  <div className="mt-3 flex items-center justify-between text-micro text-muted-foreground">
                    <span>Menos apoios</span>
                    <span>Mais apoios</span>
                  </div>
                </UiFrame>
              </div>
              <ExampleTag className="mt-3" />
            </div>
          </div>
        </div>
      </section>

      {/* O QUE O PASSA5 MOSTRA */}
      <section className="border-t border-border bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-14 md:py-20">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="text-title font-semibold md:text-hero">
              O que o Passa5 mostra.
            </h2>
            <ExampleTag />
          </div>

          <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
            <article>
              <h3 className="text-body font-semibold">
                Quantos apoios você tem
              </h3>
              <p
                data-numeric
                className="metric mt-4 text-[3rem] leading-none font-semibold"
              >
                428
              </p>
              <p className="mt-4 border-t border-border pt-4 text-body text-muted-foreground">
                Apoios declarados que passaram pelas regras internas de
                qualidade. Não é voto confirmado.
              </p>
            </article>

            <article>
              <h3 className="text-body font-semibold">De onde eles vêm</h3>
              <div className="mt-4">
                <MiniMap />
              </div>
              <p className="mt-4 border-t border-border pt-4 text-body text-muted-foreground">
                Distribuição agregada por região da sua área, com supressão de
                grupos pequenos.
              </p>
            </article>

            <article>
              <h3 className="text-body font-semibold">
                Como sua campanha está evoluindo
              </h3>
              <div className="mt-4 flex h-[4.5rem] items-end">
                <Sparkline className="h-16" />
              </div>
              <p className="mt-4 border-t border-border pt-4 text-body text-muted-foreground">
                Ritmo de 7 e 30 dias para comparar períodos e ajustar o esforço
                da equipe.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* PROJEÇÃO */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-6xl px-4 py-14 md:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <h2 className="text-title font-semibold text-balance md:text-hero">
                Não é um palpite. É uma referência para orientar sua campanha.
              </h2>
              <p className="mt-5 max-w-md text-body text-muted-foreground">
                O Passa5 compara os apoios declarados com referências históricas
                da área. Quando houver amostra suficiente, apresenta uma faixa
                estimada, nunca um número único.
              </p>
              <p className="mt-4 max-w-md text-body text-muted-foreground">
                A faixa só aparece a partir de {MIN_SAMPLE_FOR_PROJECTION}{" "}
                apoios declarados, sempre com o rótulo de qualidade da amostra.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="divide-y divide-border border-y border-border">
                <ProjectionScale label="Apoios declarados" marker={46} />
                <ProjectionScale label="Referência histórica" marker={72} />
                <ProjectionScale label="Faixa estimada" range={[52, 78]} />
              </div>
              <ExampleTag className="mt-3" />
            </div>
          </div>
        </div>
      </section>

      {/* PRIVACIDADE */}
      <section className="border-t border-border bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-14 md:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              <h2 className="text-title font-semibold text-balance">
                Privacidade faz parte do produto.
              </h2>
              <p className="mt-4 text-body text-muted-foreground">
                As regras abaixo não são configuráveis: elas valem para toda
                campanha na plataforma.
              </p>
            </div>

            <dl className="lg:col-span-8">
              {PRIVACIDADE.map(([t, d], i) => (
                <div
                  key={t}
                  className={
                    i === 0
                      ? "grid gap-1 py-4 sm:grid-cols-5 sm:gap-6"
                      : "grid gap-1 border-t border-border py-4 sm:grid-cols-5 sm:gap-6"
                  }
                >
                  <dt className="text-body font-medium sm:col-span-2">{t}</dt>
                  <dd className="text-body text-muted-foreground sm:col-span-3">
                    {d}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <TransparencyNotice className="mt-10" />
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
          <div className="max-w-2xl">
            <h2 className="text-[1.875rem] leading-tight font-semibold tracking-[-0.03em] text-balance md:text-hero">
              Saiba onde sua campanha está.
            </h2>
            <p className="mt-5 text-lead text-muted-foreground">
              Comece a registrar seus apoios e acompanhe sua evolução desde o
              primeiro dia.
            </p>
            <div className="mt-8 flex flex-col gap-2.5 sm:flex-row">
              <Link
                to="/criar-conta"
                className="inline-flex h-12 items-center justify-center rounded-md bg-primary px-6 text-body font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                Criar minha campanha
              </Link>
              <Link
                to="/precos"
                className="inline-flex h-12 items-center justify-center rounded-md border border-border-strong px-6 text-body font-medium transition-colors hover:bg-surface"
              >
                Conhecer os planos
              </Link>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
