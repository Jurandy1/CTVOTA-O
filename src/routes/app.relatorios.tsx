import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  KpiCard,
  PageIntro,
  Panel,
  SectionTitle,
  TrendLine,
  TransparencyNotice,
} from "@/components/passa5/primitives";
import { formatInt } from "@/config/passa5";
import { referenceLines } from "@/data/historico-2023";
import {
  DEMO_APOIOS,
  DEMO_CAMPANHA,
  DEMO_EQUIPE,
  DEMO_FUNIL,
  DEMO_SERIE_30D,
} from "@/data/demo-campanha";
import { DEMO_REGIOES_VISIVEIS } from "@/data/demo-mapa";
import {
  equipeAtiva,
  formatDecimal,
  registrosHoje,
  ritmoDiario,
  variacaoSemanalPct,
} from "@/lib/operacao";

export const Route = createFileRoute("/app/relatorios")({
  head: () => ({
    meta: [
      { title: "Inteligência da candidatura — ContaVotos" },
      {
        name: "description",
        content:
          "Entenda o desempenho, a evolução e os pontos de atenção da sua operação.",
      },
    ],
  }),
  component: Page,
});

function Page() {
  const [periodo, setPeriodo] = useState("30d");
  const referencia = referenceLines(DEMO_CAMPANHA.area_slug);
  const alvo = referencia?.linha_de_corte ?? 672;
  const pctAlvo = Math.min(100, Math.round((DEMO_APOIOS.aceitos / alvo) * 100));
  const variacao = variacaoSemanalPct();
  const crescimento = [...DEMO_REGIOES_VISIVEIS].sort((a, b) => b.ritmo_7d - a.ritmo_7d).slice(0, 3);
  const acompanhar = [...DEMO_REGIOES_VISIVEIS]
    .filter((r) => r.ritmo_7d <= 3 && r.apoios >= 20)
    .sort((a, b) => a.ritmo_7d - b.ritmo_7d)
    .slice(0, 3);
  const maxFunil = DEMO_FUNIL[0]?.valor ?? 1;
  const semanaApoios = DEMO_APOIOS.ritmo_7d;
  const semanaAnterior = Math.max(1, Math.round(semanaApoios / (1 + variacao / 100)));

  return (
    <div className="grid gap-10">
      <PageIntro
        titulo="Inteligência da candidatura"
        descricao="Entenda o desempenho, a evolução e os pontos de atenção da sua operação."
        acao={
          <div className="flex gap-2">
            {[
              { id: "7d", label: "7 dias" },
              { id: "30d", label: "30 dias" },
              { id: "ciclo", label: "Ciclo" },
            ].map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setPeriodo(p.id)}
                className={
                  "h-10 rounded-full px-4 text-body " +
                  (periodo === p.id
                    ? "bg-ink text-ink-foreground"
                    : "text-muted-foreground ring-1 ring-border")
                }
              >
                {p.label}
              </button>
            ))}
          </div>
        }
      />

      <section>
        <h2 className="mb-4 text-section font-semibold text-ink">Desempenho geral</h2>
        <Panel className="grid grid-cols-2 gap-6 xl:grid-cols-4 xl:gap-0 xl:divide-x xl:divide-border">
        <KpiCard
          className="xl:px-6 xl:first:pl-0"
          rotulo="Apoios confirmados"
          valor={formatInt(DEMO_APOIOS.aceitos)}
        />
        <KpiCard
          className="xl:px-6"
          rotulo="Últimos 30 dias"
          valor={`+${formatInt(DEMO_APOIOS.ritmo_30d)}`}
          tom="positivo"
        />
        <KpiCard
          className="xl:px-6"
          rotulo="Novos registros hoje"
          valor={formatInt(registrosHoje())}
        />
        <KpiCard
          className="xl:px-6 xl:last:pr-0"
          rotulo="Da referência"
          valor={`${pctAlvo}%`}
          detalhe={`${formatInt(DEMO_APOIOS.aceitos)} de ${formatInt(alvo)}`}
        />
      </Panel>
      </section>

      <Panel>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <SectionTitle>Evolução dos apoios</SectionTitle>
            <p className="mb-4 -mt-3 text-body text-muted-foreground">
              {periodo === "7d"
                ? `${formatInt(DEMO_APOIOS.ritmo_7d)} apoios nos últimos 7 dias · média ${formatDecimal(ritmoDiario())}/dia`
                : `${formatInt(DEMO_APOIOS.ritmo_30d)} apoios nos últimos 30 dias`}
            </p>
          </div>
          <p className="mb-5 text-micro font-medium text-primary">
            {variacao >= 0 ? "+" : ""}
            {variacao}% vs. período anterior
          </p>
        </div>
        <TrendLine className="h-32" serie={DEMO_SERIE_30D} />
      </Panel>

      <div className="grid gap-10 md:grid-cols-2">
        <section>
          <h2 className="text-section font-semibold text-ink">Regiões em crescimento</h2>
          <ul className="mt-4 divide-y divide-border border-y border-border">
            {crescimento.map((r) => (
              <li key={r.id} className="flex items-baseline justify-between py-3">
                <span className="text-body text-ink">{r.nome}</span>
                <span data-numeric className="metric text-body font-medium text-primary">
                  +{r.ritmo_7d}
                </span>
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2 className="text-section font-semibold text-ink">Regiões para acompanhar</h2>
          <ul className="mt-4 divide-y divide-border border-y border-border">
            {acompanhar.map((r) => (
              <li key={r.id} className="flex items-baseline justify-between py-3">
                <span className="text-body text-ink">{r.nome}</span>
                <span data-numeric className="metric text-body font-medium text-muted-foreground">
                  +{r.ritmo_7d}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <Panel>
        <SectionTitle>Esta semana × semana anterior</SectionTitle>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              t: "Apoios",
              atual: semanaApoios,
              anterior: semanaAnterior,
            },
            {
              t: "Registros",
              atual: DEMO_EQUIPE.reduce((s, p) => s + p.ritmo_7d, 0),
              anterior: Math.max(1, Math.round(DEMO_EQUIPE.reduce((s, p) => s + p.ritmo_7d, 0) / 1.11)),
            },
            {
              t: "Equipe ativa",
              atual: equipeAtiva(),
              anterior: Math.max(1, equipeAtiva() - 1),
            },
            {
              t: "Regiões ativas",
              atual: DEMO_REGIOES_VISIVEIS.filter((r) => r.ritmo_7d > 0).length,
              anterior: DEMO_REGIOES_VISIVEIS.filter((r) => r.ritmo_7d > 1).length,
            },
          ].map((item) => {
            const pct = Math.round(((item.atual - item.anterior) / item.anterior) * 100);
            return (
              <div key={item.t}>
                <p className="text-micro text-muted-foreground">{item.t}</p>
                <p data-numeric className="metric mt-1 text-body font-medium text-ink">
                  {item.atual} vs {item.anterior}
                </p>
                <p className="mt-1 text-micro text-primary">
                  {pct >= 0 ? "+" : ""}
                  {pct}%
                </p>
              </div>
            );
          })}
        </div>
      </Panel>

      <Panel>
        <SectionTitle>Jornada dos registros</SectionTitle>
        <ol className="mt-1">
          {DEMO_FUNIL.map((etapa, i) => {
            const proximo = DEMO_FUNIL[i + 1];
            const passagem =
              proximo && etapa.valor > 0
                ? Math.round((proximo.valor / etapa.valor) * 100)
                : null;
            const rotulo =
              etapa.etapa === "Cliques no link" ? "Cliques nos links" : etapa.etapa;
            return (
              <li key={etapa.etapa}>
                <div className="flex items-center gap-4 py-2.5">
                  <span className="metric w-5 text-micro text-muted-foreground">{i + 1}</span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="text-body text-ink">{rotulo}</p>
                      <p data-numeric className="metric text-body font-semibold text-ink">
                        {formatInt(etapa.valor)}
                      </p>
                    </div>
                    <div className="mt-2 h-1 overflow-hidden rounded-full bg-surface-2">
                      <div
                        className="h-full rounded-full bg-primary"
                        style={{ width: `${(etapa.valor / maxFunil) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
                {passagem != null ? (
                  <p className="py-1 pl-9 text-micro text-muted-foreground">
                    {passagem}% seguiram para a próxima etapa
                  </p>
                ) : null}
              </li>
            );
          })}
        </ol>
      </Panel>

      <section className="max-w-2xl">
        <h2 className="text-section font-semibold text-ink">Referência histórica</h2>
        <p className="mt-3 text-body text-muted-foreground">
          A linha de corte de 2023 em {DEMO_CAMPANHA.area} foi {formatInt(alvo)} votos.
          Sua candidatura registrou {formatInt(DEMO_APOIOS.aceitos)} apoios declarados
          ({pctAlvo}%).
        </p>
        <p className="mt-3 text-micro text-muted-foreground">
          Esta referência representa um parâmetro histórico de acompanhamento e não
          uma previsão de resultado eleitoral.
        </p>
      </section>

      <TransparencyNotice />
    </div>
  );
}
