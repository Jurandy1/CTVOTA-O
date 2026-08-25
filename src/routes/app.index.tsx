import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  CircleAlert,
  ClipboardList,
  MapPinned,
} from "lucide-react";
import {
  BarRow,
  KpiCard,
  Panel,
  SectionTitle,
  TransparencyNotice,
} from "@/components/passa5/primitives";
import { MapaCampanha } from "@/components/passa5/mapa-real";
import { formatInt } from "@/config/passa5";
import { referenceLines } from "@/data/historico-2023";
import {
  DEMO_APOIOS,
  DEMO_APOIOS_RECENTES,
  DEMO_CAMPANHA,
  DEMO_EQUIPE,
} from "@/data/demo-campanha";
import {
  DEMO_MAIS_APOIOS,
  DEMO_REGIOES,
  DEMO_REGIOES_VISIVEIS,
} from "@/data/demo-mapa";
import {
  DUPLICIDADES_24H,
  FILA_ATENCAO,
  FILA_REVISAO,
  equipeAtiva,
  formatDecimal,
  mediaPorPessoa,
  qualidadeRegularPct,
  regioesAtivas,
  regioesComAtividadeHoje,
  registrosHoje,
  registrosNaSemana,
  ritmoDiario,
  saudacao,
  statusEquipe,
  variacaoSemanalPct,
} from "@/lib/operacao";

export const Route = createFileRoute("/app/")({
  head: () => ({
    meta: [
      { title: "Visão geral — ContaVotos" },
      {
        name: "description",
        content:
          "Centro de operação da candidatura: situação, território, equipe e o que precisa de acompanhamento.",
      },
    ],
  }),
  component: VisaoGeral,
});

type FiltroMapa = "todos" | "apoios" | "equipe" | "atividade";

function VisaoGeral() {
  const [filtroMapa, setFiltroMapa] = useState<FiltroMapa>("todos");
  const referencia = referenceLines(DEMO_CAMPANHA.area_slug);
  const alvo = referencia?.linha_de_corte ?? 672;
  const pctAlvo = Math.min(100, Math.round((DEMO_APOIOS.aceitos / alvo) * 100));
  const ritmo = ritmoDiario();
  const variacao = variacaoSemanalPct();
  const maxRegiao = DEMO_REGIOES_VISIVEIS[0]?.apoios ?? 1;
  const topRegioes = DEMO_REGIOES_VISIVEIS.slice(0, 5);
  const oportunidade =
    DEMO_REGIOES_VISIVEIS.find((r) => r.id === "vila-bacanga") ??
    DEMO_REGIOES_VISIVEIS[5];
  const vilaNova = DEMO_REGIOES_VISIVEIS.find((r) => r.id === "vila-nova");
  const camadas = useMemo(
    () => ({
      apoios: filtroMapa !== "atividade",
      crescimento: filtroMapa === "atividade",
      regioes: filtroMapa === "todos" || filtroMapa === "equipe" || filtroMapa === "atividade",
    }),
    [filtroMapa],
  );

  return (
    <div className="grid gap-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-[1.75rem] leading-tight font-semibold tracking-tight text-ink md:text-[1.9rem]">
            {saudacao()}, {DEMO_CAMPANHA.primeiro_nome}
          </h1>
          <p className="mt-1 text-body text-muted-foreground">
            Visão geral da sua candidatura
          </p>
        </div>
      </div>

      <Panel className="grid grid-cols-2 gap-6 xl:grid-cols-4 xl:gap-0 xl:divide-x xl:divide-border">
        <KpiCard
          className="xl:px-6 xl:first:pl-0"
          rotulo="Apoios confirmados"
          valor={formatInt(DEMO_APOIOS.aceitos)}
          detalhe={`+${formatInt(DEMO_APOIOS.ritmo_7d)} nos últimos 7 dias`}
          tom="positivo"
        />
        <KpiCard
          className="xl:px-6"
          rotulo="Ritmo da candidatura"
          valor={formatDecimal(ritmo)}
          unidade="por dia"
          detalhe={`${variacao >= 0 ? "+" : ""}${variacao}% vs. período anterior`}
          tom={variacao >= 0 ? "positivo" : "neutro"}
        />
        <KpiCard
          className="xl:px-6"
          rotulo="Referência histórica"
          valor={`${pctAlvo}%`}
          detalhe={`${formatInt(DEMO_APOIOS.aceitos)} de ${formatInt(alvo)}`}
        />
        <KpiCard
          className="xl:px-6 xl:last:pr-0"
          rotulo="Pendências"
          valor={String(FILA_REVISAO)}
          detalhe={`${FILA_ATENCAO} precisam de atenção`}
        />
      </Panel>

      <Panel>
        <SectionTitle>Resumo da candidatura</SectionTitle>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3 lg:grid-cols-6">
          {[
            { t: "Crescimento", v: `+${DEMO_APOIOS.ritmo_7d} apoios` },
            { t: "Ritmo atual", v: `${formatDecimal(ritmo)}/dia` },
            { t: "Equipe ativa", v: `${equipeAtiva()} pessoas` },
            { t: "Regiões ativas", v: String(regioesAtivas()) },
            { t: "Melhor desempenho", v: DEMO_MAIS_APOIOS?.nome ?? "—" },
            { t: "Maior oportunidade", v: oportunidade?.nome ?? "—" },
          ].map((item) => (
            <div key={item.t}>
              <dt className="text-micro text-muted-foreground">{item.t}</dt>
              <dd className="mt-1 text-body font-medium text-ink">{item.v}</dd>
            </div>
          ))}
        </dl>
      </Panel>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.35fr)_19.5rem]">
        <section>
          <h2 className="text-section font-semibold text-ink">
            O que precisa da sua atenção
          </h2>
          <p className="mt-1 text-micro text-muted-foreground">
            Situações que podem exigir acompanhamento
          </p>
          <ul className="mt-5 divide-y divide-border border-y border-border">
            <li className="flex flex-col gap-3 py-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex gap-3">
                <ClipboardList className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                <div>
                  <p className="text-micro text-muted-foreground">Revisão</p>
                  <p className="mt-0.5 text-body font-medium text-ink">
                    {FILA_REVISAO} registros aguardando revisão
                  </p>
                  <p className="mt-1 text-micro text-muted-foreground">
                    Equipe responsável: {DEMO_EQUIPE[0]?.nome}
                  </p>
                </div>
              </div>
              <Link to="/app/apoios" className="btn-ghost h-10 shrink-0 px-4">
                Revisar
              </Link>
            </li>
            <li className="flex flex-col gap-3 py-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex gap-3">
                <MapPinned className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                <div>
                  <p className="text-micro text-muted-foreground">Acompanhar</p>
                  <p className="mt-0.5 text-body font-medium text-ink">
                    {vilaNova?.nome} cresceu menos que as regiões à frente
                  </p>
                  <p className="mt-1 text-micro text-muted-foreground">
                    +{vilaNova?.ritmo_7d} esta semana · ritmo abaixo de Anjo da Guarda
                  </p>
                </div>
              </div>
              <Link to="/app/mapa" className="btn-ghost h-10 shrink-0 px-4">
                Ver região
              </Link>
            </li>
            <li className="flex flex-col gap-3 py-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex gap-3">
                <CircleAlert className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                <div>
                  <p className="text-micro text-muted-foreground">Verificar</p>
                  <p className="mt-0.5 text-body font-medium text-ink">
                    Domingos Araújo registrou atividade acima do padrão
                  </p>
                  <p className="mt-1 text-micro text-muted-foreground">
                    11 registros em 6 minutos · parte ficou em revisão
                  </p>
                </div>
              </div>
              <Link to="/app/equipe" className="btn-ghost h-10 shrink-0 px-4">
                Ver atividade
              </Link>
            </li>
          </ul>
        </section>

        <Panel>
          <SectionTitle>Hoje na candidatura</SectionTitle>
          <dl className="grid gap-4">
            {[
              { t: "novos registros", v: formatInt(registrosHoje()) },
              { t: "pessoas ativas", v: String(equipeAtiva()) },
              { t: "regiões com atividade", v: String(regioesComAtividadeHoje()) },
              { t: "revisões pendentes", v: String(FILA_REVISAO) },
              { t: "alertas críticos", v: "0" },
            ].map((item) => (
              <div key={item.t} className="flex items-baseline justify-between gap-3">
                <dt className="text-micro text-muted-foreground">{item.t}</dt>
                <dd data-numeric className="metric text-[1.15rem] font-semibold text-ink">
                  {item.v}
                </dd>
              </div>
            ))}
          </dl>
        </Panel>
      </div>

      <section>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-section font-semibold text-ink">
              Distribuição territorial
            </h2>
            <p className="mt-1 text-micro text-muted-foreground">
              Apoios por região em {DEMO_CAMPANHA.area}
            </p>
          </div>
          <Link
            to="/app/mapa"
            className="inline-flex items-center gap-1 text-body font-medium text-ink"
          >
            Abrir análise territorial
            <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
          {(
            [
              ["todos", "Todos"],
              ["apoios", "Apoios"],
              ["equipe", "Equipe"],
              ["atividade", "Atividade"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setFiltroMapa(id)}
              className={
                "h-9 shrink-0 rounded-full px-3 text-micro font-medium " +
                (filtroMapa === id
                  ? "bg-ink text-ink-foreground"
                  : "text-muted-foreground ring-1 ring-border")
              }
            >
              {label}
            </button>
          ))}
        </div>
        <div className="mt-4 grid gap-6 lg:grid-cols-[minmax(0,1fr)_18.5rem]">
          <MapaCampanha
            regioes={DEMO_REGIOES}
            areaSlug={DEMO_CAMPANHA.area_slug}
            camadas={camadas}
            interativo
            controles={false}
            className="h-80 w-full border border-border md:h-[28rem]"
            descricao={`Mapa de ${DEMO_CAMPANHA.area}. ${topRegioes.map((r) => `${r.nome}, ${r.apoios} apoios, +${r.ritmo_7d} esta semana`).join("; ")}.`}
          />
          <div>
            <h3 className="text-body font-semibold text-ink">Desempenho territorial</h3>
            <div className="mt-3">
              {topRegioes.map((r) => (
                <BarRow
                  key={r.id}
                  label={r.nome}
                  sub={`${formatInt(r.apoios)} apoios · +${r.ritmo_7d} esta semana`}
                  valor=""
                  pct={(r.apoios / maxRegiao) * 100}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
        <section>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="text-section font-semibold text-ink">Operação da equipe</h2>
            <Link
              to="/app/equipe"
              className="inline-flex items-center gap-1 text-body font-medium text-ink"
            >
              Ver equipe completa
              <ArrowRight className="size-4" />
            </Link>
          </div>
          <dl className="mt-4 grid grid-cols-3 gap-4">
            <div>
              <dt className="text-micro text-muted-foreground">pessoas ativas</dt>
              <dd data-numeric className="metric mt-1 text-xl font-semibold text-ink">
                {equipeAtiva()}
              </dd>
            </div>
            <div>
              <dt className="text-micro text-muted-foreground">registros na semana</dt>
              <dd data-numeric className="metric mt-1 text-xl font-semibold text-ink">
                {registrosNaSemana()}
              </dd>
            </div>
            <div>
              <dt className="text-micro text-muted-foreground">média por pessoa</dt>
              <dd data-numeric className="metric mt-1 text-xl font-semibold text-ink">
                {formatDecimal(mediaPorPessoa())}
              </dd>
            </div>
          </dl>
          <ul className="mt-5 divide-y divide-border border-t border-border">
            {DEMO_EQUIPE.map((pessoa) => (
              <li
                key={pessoa.link_id}
                className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3"
              >
                <div>
                  <p className="text-body font-medium text-ink">{pessoa.nome}</p>
                  <p className="text-micro text-muted-foreground">
                    {formatInt(pessoa.apoios)} apoios · {pessoa.ritmo_7d} registros na semana
                  </p>
                </div>
                <span className="text-micro text-muted-foreground">
                  {statusEquipe(pessoa.nome, pessoa.link_id, pessoa.ritmo_7d)}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-section font-semibold text-ink">Atividade recente</h2>
          <ol className="mt-5 space-y-4">
            {[
              {
                quando: "Hoje",
                texto: `${registrosHoje()} novos registros recebidos`,
              },
              {
                quando: DEMO_APOIOS_RECENTES[2]?.quando ?? "Hoje",
                texto: `${DEMO_EQUIPE[1]?.nome} registrou apoio em ${DEMO_APOIOS_RECENTES[2]?.bairro}`,
              },
              {
                quando: "Esta semana",
                texto: `Vila Embratel chegou a ${formatInt(DEMO_REGIOES_VISIVEIS[1]?.apoios ?? 0)} apoios`,
              },
              {
                quando: "Esta semana",
                texto: `${FILA_REVISAO} registros foram enviados para revisão`,
              },
            ].map((item) => (
              <li key={item.texto}>
                <p className="text-micro text-muted-foreground">{item.quando}</p>
                <p className="mt-0.5 text-body text-ink">{item.texto}</p>
              </li>
            ))}
          </ol>
          <Link
            to="/app/apoios"
            className="mt-5 inline-flex items-center gap-1 text-body font-medium text-ink"
          >
            Ver toda atividade
            <ArrowRight className="size-4" />
          </Link>
        </section>
      </div>

      <Panel>
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <h2 className="text-section font-semibold text-ink">Qualidade dos registros</h2>
          <Link
            to="/app/apoios"
            className="inline-flex items-center gap-1 text-body font-medium text-ink"
          >
            Ver auditoria
            <ArrowRight className="size-4" />
          </Link>
        </div>
        <dl className="grid grid-cols-2 gap-6 sm:grid-cols-4">
          <div>
            <dt className="text-micro text-muted-foreground">registros regulares</dt>
            <dd data-numeric className="metric mt-1 text-xl font-semibold text-ink">
              {formatDecimal(qualidadeRegularPct())}%
            </dd>
          </div>
          <div>
            <dt className="text-micro text-muted-foreground">duplicidades bloqueadas</dt>
            <dd data-numeric className="metric mt-1 text-xl font-semibold text-ink">
              {DUPLICIDADES_24H}
            </dd>
          </div>
          <div>
            <dt className="text-micro text-muted-foreground">registros em revisão</dt>
            <dd data-numeric className="metric mt-1 text-xl font-semibold text-ink">
              {FILA_ATENCAO}
            </dd>
          </div>
          <div>
            <dt className="text-micro text-muted-foreground">inconsistências críticas</dt>
            <dd data-numeric className="metric mt-1 text-xl font-semibold text-ink">
              0
            </dd>
          </div>
        </dl>
      </Panel>

      <section className="max-w-3xl">
        <h2 className="text-section font-semibold text-ink">Resumo da semana</h2>
        <p className="mt-3 text-body leading-relaxed text-muted-foreground">
          A candidatura registrou crescimento de {variacao >= 0 ? "+" : ""}
          {variacao}% nos últimos 7 dias, com {formatInt(DEMO_APOIOS.ritmo_7d)} apoios
          novos. A maior concentração de atividade está em {DEMO_MAIS_APOIOS?.nome} e Vila
          Embratel. A equipe permanece ativa em {regioesAtivas()} regiões. Existem{" "}
          {FILA_REVISAO} registros aguardando revisão.
        </p>
        <Link
          to="/app/relatorios"
          className="mt-4 inline-flex items-center gap-1 text-body font-medium text-ink"
        >
          Ver análise completa
          <ArrowRight className="size-4" />
        </Link>
      </section>

      <TransparencyNotice />
    </div>
  );
}
