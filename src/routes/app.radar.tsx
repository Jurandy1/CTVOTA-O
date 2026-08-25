import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import {
  Panel,
  SectionTitle,
  Label,
  TransparencyNotice,
  DemoBadge,
  BarRow,
  TrendLine,
} from "@/components/passa5/primitives";
import { MapaCampanha } from "@/components/passa5/mapa-real";
import { MIN_SAMPLE_FOR_PROJECTION, formatInt } from "@/config/passa5";
import { referenceLines } from "@/data/historico-2023";
import {
  DEMO_ALERTAS,
  DEMO_APOIOS,
  DEMO_CAMPANHA,
  DEMO_EQUIPE,
  DEMO_FAIXA,
  DEMO_FUNIL,
  DEMO_SERIE_30D,
} from "@/data/demo-campanha";
import {
  DEMO_REGIOES,
  DEMO_REGIOES_SEM_AMOSTRA,
  DEMO_REGIOES_VISIVEIS,
} from "@/data/demo-mapa";

export const Route = createFileRoute("/app/radar")({
  head: () => ({
    meta: [
      { title: "Radar da campanha — Passa5" },
      {
        name: "description",
        content:
          "Quantos apoios você tem, se está crescendo, quanto falta para a referência de 2023 e onde a campanha está avançando.",
      },
      { property: "og:title", content: "Radar da campanha — Passa5" },
      {
        property: "og:description",
        content: "Painel da sua campanha, sempre por região e sem dados pessoais.",
      },
    ],
  }),
  component: Radar,
});

function Radar() {
  const referencia = referenceLines(DEMO_CAMPANHA.area_slug);
  const alvo = referencia?.linha_de_corte ?? 0;
  const pctAlvo = alvo ? Math.min(100, (DEMO_APOIOS.aceitos / alvo) * 100) : 0;
  const faltam = Math.max(0, alvo - DEMO_APOIOS.aceitos);
  const maxIntegrante = DEMO_EQUIPE[0]?.apoios ?? 1;
  const maxRegiao = DEMO_REGIOES_VISIVEIS[0]?.apoios ?? 1;
  const topRegioes = DEMO_REGIOES_VISIVEIS.slice(0, 3);

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h1 className="text-section font-semibold">Radar da campanha</h1>
          <p className="text-micro text-muted-foreground">
            {DEMO_CAMPANHA.area} · plano {DEMO_CAMPANHA.plano} · teste com{" "}
            {DEMO_CAMPANHA.trial_dias_restantes} dias restantes
          </p>
        </div>
        <DemoBadge />
      </div>

      {/* 1. Quantos apoios tenho? Estou crescendo? Quanto falta? */}
      <Panel>
        <SectionTitle hint="soma por região, sem dados pessoais">
          Sua campanha agora
        </SectionTitle>

        <div className="flex flex-wrap items-end gap-x-8 gap-y-4">
          <div>
            <p
              data-numeric
              className="metric text-hero leading-none font-semibold"
            >
              {formatInt(DEMO_APOIOS.aceitos)}
            </p>
            <p className="mt-1 text-body text-muted-foreground">
              apoios declarados até agora
            </p>
          </div>
          <div>
            <p data-numeric className="metric text-[1.75rem] leading-none font-semibold text-success">
              +{DEMO_APOIOS.ritmo_7d}
            </p>
            <p className="mt-1 text-body text-muted-foreground">
              novos nos últimos 7 dias
            </p>
          </div>
          {alvo ? (
            <div>
              <p data-numeric className="metric text-[1.75rem] leading-none font-semibold">
                {Math.round((DEMO_APOIOS.aceitos / alvo) * 100)}%
              </p>
              <p className="mt-1 text-body text-muted-foreground">
                da referência histórica de 2023
              </p>
            </div>
          ) : null}
        </div>

        {alvo ? (
          <div className="mt-6">
            <div
              className="relative h-2 rounded-full bg-surface-2"
              role="img"
              aria-label={`${DEMO_APOIOS.aceitos} apoios de uma referência histórica de ${alvo}`}
            >
              <div
                className="absolute inset-y-0 left-0 rounded-full bg-success"
                style={{ width: `${pctAlvo}%` }}
              />
            </div>
            <div className="mt-2 flex justify-between text-micro">
              <span data-numeric className="metric font-medium">
                {formatInt(DEMO_APOIOS.aceitos)} hoje
              </span>
              <span data-numeric className="metric text-muted-foreground">
                {formatInt(alvo)} · referência histórica
              </span>
            </div>
            <p className="mt-3 text-body">
              Faltam{" "}
              <span data-numeric className="metric font-semibold">
                {formatInt(faltam)}
              </span>{" "}
              apoios para alcançar a referência histórica de 2023 —{" "}
              {formatInt(alvo)} votos foi o resultado do 5º colocado em{" "}
              {referencia?.area} naquele ano.
            </p>
          </div>
        ) : null}

        <div className="mt-5 grid gap-4 border-t border-border pt-4 sm:grid-cols-2">
          <div>
            <Label>Faixa estimada</Label>
            <p data-numeric className="metric mt-1 text-[1.75rem] leading-tight font-semibold">
              {formatInt(DEMO_FAIXA.min)}–{formatInt(DEMO_FAIXA.max)}
            </p>
            <p className="mt-1 text-micro text-muted-foreground">
              Estimativa a partir dos apoios já registrados. É uma referência para
              orientar a campanha, não uma previsão de resultado.
            </p>
          </div>
          <div>
            <Label>Confiabilidade desta análise</Label>
            <p className="mt-1 text-[1.75rem] leading-tight font-semibold">
              {DEMO_FAIXA.qualidade}
            </p>
            <p className="mt-1 text-micro text-muted-foreground">
              {formatInt(DEMO_APOIOS.aceitos)} apoios considerados — acima do
              mínimo de {MIN_SAMPLE_FOR_PROJECTION} para calcular a faixa.
            </p>
          </div>
        </div>
      </Panel>

      {/* 2. Onde estou crescendo? */}
      <Panel>
        <SectionTitle hint="clique no mapa para ver uma região">
          Onde sua campanha está crescendo
        </SectionTitle>
        <div className="grid gap-4 md:grid-cols-[1.4fr_1fr]">
          <MapaCampanha
            regioes={DEMO_REGIOES}
            areaSlug={DEMO_CAMPANHA.area_slug}
            camadas={{ apoios: true, crescimento: true, regioes: false }}
            interativo={false}
            controles={false}
            className="h-56 w-full md:h-72"
            descricao={`Mapa reduzido de ${DEMO_CAMPANHA.area}. Regiões com mais apoios: ${topRegioes.map((r) => `${r.nome}, ${r.apoios}`).join("; ")}.`}
          />
          <div>
            <ul className="divide-y divide-border">
              {topRegioes.map((r) => (
                <li key={r.id} className="flex items-baseline justify-between gap-3 py-3 first:pt-0">
                  <span className="text-body font-medium">{r.nome}</span>
                  <span className="text-right">
                    <span data-numeric className="metric block text-body font-medium">
                      {formatInt(r.apoios)} apoios
                    </span>
                    <span data-numeric className="metric block text-micro text-success">
                      +{r.ritmo_7d} nesta semana
                    </span>
                  </span>
                </li>
              ))}
            </ul>
            <Link
              to="/app/mapa"
              className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-md bg-foreground px-4 text-body font-medium text-background"
            >
              Abrir mapa completo
              <ArrowRight className="size-4" aria-hidden />
            </Link>
            <p className="mt-2 text-micro text-muted-foreground">
              {DEMO_REGIOES_SEM_AMOSTRA.length} regiões ainda têm poucos apoios e
              aparecem sem números.
            </p>
          </div>
        </div>
      </Panel>

      {/* 3. Evolução */}
      <div className="grid gap-4 md:grid-cols-2">
        <Panel>
          <SectionTitle hint="últimos 30 dias">Como vem evoluindo</SectionTitle>
          <TrendLine serie={DEMO_SERIE_30D} className="h-20" />
          <div className="mt-2 flex justify-between text-micro text-muted-foreground">
            <span>30 dias atrás</span>
            <span data-numeric className="metric">
              média de +{Math.round(DEMO_APOIOS.ritmo_30d / 30)} apoios por dia
            </span>
            <span>hoje</span>
          </div>
          <p className="mt-3 text-micro text-muted-foreground">
            Cada ponto da linha é a quantidade de apoios registrados naquele dia.
          </p>
        </Panel>

        <Panel>
          <SectionTitle hint="últimos 30 dias">
            Quantas pessoas avançaram
          </SectionTitle>
          <ul className="divide-y divide-border">
            {DEMO_FUNIL.map((f) => (
              <li key={f.etapa} className="flex items-baseline justify-between gap-3 py-2.5 first:pt-0 last:pb-0">
                <span className="text-body text-muted-foreground">{f.etapa}</span>
                <span data-numeric className="metric text-body font-medium">
                  {formatInt(f.valor)}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-micro text-muted-foreground">
            De cada 100 pessoas que abriram seu link,{" "}
            {Math.round((DEMO_APOIOS.aceitos / (DEMO_FUNIL[0]?.valor ?? 1)) * 100)}{" "}
            terminaram declarando apoio.
          </p>
        </Panel>
      </div>

      {/* 4. Quem está trazendo apoios */}
      <div className="grid gap-4 md:grid-cols-2">
        <Panel>
          <SectionTitle hint="por link de cada pessoa">
            Quem está trazendo apoios
          </SectionTitle>
          <div className="divide-y divide-border">
            {DEMO_EQUIPE.slice(0, 5).map((i) => (
              <BarRow
                key={i.link_id}
                label={i.nome}
                sub={`+${i.ritmo_7d} nesta semana`}
                valor={formatInt(i.apoios)}
                pct={(i.apoios / maxIntegrante) * 100}
              />
            ))}
          </div>
        </Panel>

        <Panel>
          <SectionTitle>O que merece atenção</SectionTitle>
          <ul className="divide-y divide-border">
            {DEMO_ALERTAS.map((a) => (
              <li key={a.tipo} className="py-3 first:pt-0 last:pb-0">
                <p className="text-body font-medium">{a.tipo}</p>
                <p className="text-micro text-muted-foreground">{a.detalhe}</p>
              </li>
            ))}
          </ul>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            <Link
              to="/app/links"
              className="inline-flex min-h-11 items-center justify-center rounded-md border border-border px-3 text-body font-medium hover:bg-surface-2"
            >
              Compartilhar meu link
            </Link>
            <Link
              to="/app/mapa"
              className="inline-flex min-h-11 items-center justify-center rounded-md border border-border px-3 text-body font-medium hover:bg-surface-2"
            >
              Ver regiões prioritárias
            </Link>
          </div>
        </Panel>
      </div>

      <p className="text-micro text-muted-foreground">
        Regiões visíveis somam {formatInt(maxRegiao ? DEMO_REGIOES_VISIVEIS.reduce((s, r) => s + r.apoios, 0) : 0)}{" "}
        apoios. A diferença em relação ao total da campanha são apoios em regiões
        pequenas ou fora da sua área.
      </p>

      <TransparencyNotice />
    </div>
  );
}
