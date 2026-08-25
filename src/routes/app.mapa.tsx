import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Crosshair, X } from "lucide-react";
import {
  Panel,
  SectionTitle,
  BarRow,
  DemoBadge,
  TransparencyNotice,
} from "@/components/passa5/primitives";
import { MapaCampanha, type CamadasMapa } from "@/components/passa5/mapa-real";
import { SMALL_GROUP_SUPPRESSION, formatInt } from "@/config/passa5";
import { DEMO_APOIOS, DEMO_CAMPANHA } from "@/data/demo-campanha";
import {
  DEMO_FORA_DA_AREA,
  DEMO_MAIOR_CRESCIMENTO,
  DEMO_MAIS_APOIOS,
  DEMO_PRIORITARIAS,
  DEMO_REGIOES,
  DEMO_REGIOES_SEM_AMOSTRA,
  DEMO_REGIOES_VISIVEIS,
  DEMO_TOTAL_REGIOES,
  type RegiaoDemo,
} from "@/data/demo-mapa";

export const Route = createFileRoute("/app/mapa")({
  head: () => ({
    meta: [
      { title: "Mapa da campanha — Passa5" },
      {
        name: "description",
        content:
          "Veja no mapa de São Luís de onde estão vindo os apoios da sua campanha, sempre por região e nunca por pessoa.",
      },
      { property: "og:title", content: "Mapa da campanha — Passa5" },
      {
        property: "og:description",
        content:
          "Mapa de apoios por região, com regiões pequenas protegidas e nenhuma localização individual.",
      },
    ],
  }),
  component: Page,
});

type Periodo = "todos" | "7d" | "30d" | "crescimento" | "prioritarias";

const PERIODOS: { id: Periodo; label: string }[] = [
  { id: "todos", label: "Todos os apoios" },
  { id: "7d", label: "Últimos 7 dias" },
  { id: "30d", label: "Últimos 30 dias" },
  { id: "crescimento", label: "Só quem cresceu" },
  { id: "prioritarias", label: "Regiões prioritárias" },
];

function Page() {
  const [periodo, setPeriodo] = useState<Periodo>("todos");
  const [camadas, setCamadas] = useState<CamadasMapa>({
    apoios: true,
    crescimento: true,
    regioes: true,
  });
  const [selecionada, setSelecionada] = useState<string | null>(null);
  const [recentrar, setRecentrar] = useState(0);
  const [sheetAberto, setSheetAberto] = useState(false);

  const regioes = useMemo(() => {
    const base: RegiaoDemo[] = DEMO_REGIOES.map((r) => {
      if (periodo === "7d") {
        return { ...r, apoios: r.ritmo_7d, visivel: r.ritmo_7d >= SMALL_GROUP_SUPPRESSION };
      }
      if (periodo === "30d") {
        return { ...r, apoios: r.apoios_30d, visivel: r.apoios_30d >= SMALL_GROUP_SUPPRESSION };
      }
      return r;
    });
    if (periodo === "crescimento") return base.filter((r) => r.ritmo_7d >= 3);
    if (periodo === "prioritarias") return base.filter((r) => DEMO_PRIORITARIAS.includes(r.id));
    return base;
  }, [periodo]);

  const regiao = regioes.find((r) => r.id === selecionada) ?? null;
  const totalMovimento = DEMO_TOTAL_REGIOES || 1;

  function selecionar(id: string) {
    setSelecionada(id);
    setSheetAberto(true);
  }

  if (DEMO_TOTAL_REGIOES === 0) {
    return (
      <div className="grid gap-4">
        <h1 className="text-section font-semibold">Mapa da campanha</h1>
        <Panel>
          <h2 className="text-section font-semibold">
            Seu mapa ainda está começando
          </h2>
          <p className="mt-2 max-w-prose text-body text-muted-foreground">
            Assim que os primeiros apoios chegarem, você verá aqui onde sua
            campanha está crescendo.
          </p>
          <MapaCampanha
            regioes={[]}
            areaSlug={DEMO_CAMPANHA.area_slug}
            interativo={false}
            controles={false}
            className="mt-4 h-56 w-full opacity-70"
            descricao="Prévia do mapa da sua área, ainda sem apoios registrados."
          />
          <Link
            to="/app/links"
            className="mt-4 inline-flex min-h-11 items-center justify-center rounded-md bg-foreground px-4 text-body font-medium text-background"
          >
            Compartilhar meu link
          </Link>
        </Panel>
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h1 className="text-section font-semibold">Mapa da campanha</h1>
          <p className="text-micro text-muted-foreground">
            De onde estão vindo seus apoios em {DEMO_CAMPANHA.area}. Cada círculo é
            uma região inteira — nunca uma pessoa ou um endereço.
          </p>
        </div>
        <DemoBadge />
      </div>

      {/* Filtros simples */}
      <div className="flex flex-col gap-2">
        <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
          {PERIODOS.map((p) => {
            const ativo = periodo === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setPeriodo(p.id)}
                aria-pressed={ativo}
                className={
                  "min-h-11 shrink-0 rounded-md border px-3 text-body transition-colors " +
                  (ativo
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-background text-muted-foreground hover:text-foreground")
                }
              >
                {p.label}
              </button>
            );
          })}
        </div>
        <fieldset className="flex flex-wrap items-center gap-3">
          <legend className="sr-only">O que mostrar no mapa</legend>
          <span className="text-micro text-muted-foreground">Mostrar no mapa:</span>
          {(
            [
              { key: "apoios", label: "Apoios por região" },
              { key: "crescimento", label: "Concentração" },
              { key: "regioes", label: "Nomes dos bairros" },
            ] as const
          ).map((c) => (
            <label key={c.key} className="inline-flex min-h-11 items-center gap-2 text-body">
              <input
                type="checkbox"
                checked={camadas[c.key]}
                onChange={(e) =>
                  setCamadas((prev) => ({ ...prev, [c.key]: e.target.checked }))
                }
                className="size-4 accent-[var(--success)]"
              />
              {c.label}
            </label>
          ))}
        </fieldset>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_21rem]">
        <div className="relative">
          <MapaCampanha
            regioes={regioes}
            areaSlug={DEMO_CAMPANHA.area_slug}
            camadas={camadas}
            onSelecionar={selecionar}
            recentrarKey={recentrar}
            className="h-[68vh] min-h-[24rem] w-full lg:h-[72vh]"
            descricao={`Mapa de ${DEMO_CAMPANHA.area}, São Luís. ${DEMO_REGIOES_VISIVEIS.length} regiões com apoios: ${DEMO_REGIOES_VISIVEIS.map((r) => `${r.nome}, ${r.apoios} apoios, ${r.ritmo_7d} nesta semana`).join("; ")}. ${DEMO_REGIOES_SEM_AMOSTRA.length} regiões têm poucos apoios e não exibem números.`}
          />

          <button
            type="button"
            onClick={() => setRecentrar((n) => n + 1)}
            className="absolute top-3 left-3 inline-flex min-h-11 items-center gap-2 rounded-md border border-border bg-background px-3 text-body shadow-sm"
          >
            <Crosshair className="size-4" aria-hidden />
            Voltar para minha área
          </button>

          {/* Legenda */}
          <div className="absolute top-16 left-3 max-w-[13.5rem] rounded-md border border-border bg-background/95 p-3 text-micro shadow-sm">
            <p className="font-medium tracking-wide uppercase">Apoios por região</p>
            <ul className="mt-2 grid gap-1.5">
              <li className="flex items-center gap-2">
                <span className="size-2.5 rounded-full bg-[#7fc79a]" aria-hidden />
                Poucos apoios
              </li>
              <li className="flex items-center gap-2">
                <span className="size-3.5 rounded-full bg-[#2f9e63]" aria-hidden />
                Quantidade média
              </li>
              <li className="flex items-center gap-2">
                <span className="size-4.5 rounded-full bg-[#12603a]" aria-hidden />
                Muitos apoios
              </li>
              <li className="flex items-center gap-2">
                <span
                  className="size-3 rounded-full border border-muted-foreground bg-background"
                  aria-hidden
                />
                Sem número (poucos apoios)
              </li>
            </ul>
            <p className="mt-2 hidden text-muted-foreground sm:block">
              O tamanho e o número dentro do círculo mostram o total da região.
              Regiões com menos de {SMALL_GROUP_SUPPRESSION} apoios não exibem
              números.
            </p>
          </div>
        </div>

        {/* Painel lateral (desktop) */}
        <div className="hidden gap-4 lg:grid lg:content-start">
          {regiao ? (
            <DetalheRegiao
              regiao={regiao}
              totalMovimento={totalMovimento}
              onFechar={() => setSelecionada(null)}
            />
          ) : (
            <ResumoLateral onPrioritarias={() => setPeriodo("prioritarias")} />
          )}
        </div>
      </div>

      {/* Bottom sheet (mobile) */}
      {regiao && sheetAberto ? (
        <div className="fixed inset-x-0 bottom-0 z-50 lg:hidden">
          <div className="mx-auto max-w-6xl px-3 pb-20">
            <DetalheRegiao
              regiao={regiao}
              totalMovimento={totalMovimento}
              onFechar={() => {
                setSheetAberto(false);
                setSelecionada(null);
              }}
            />
          </div>
        </div>
      ) : null}

      <div className="grid gap-4 lg:hidden">
        <ResumoLateral onPrioritarias={() => setPeriodo("prioritarias")} />
      </div>

      <Panel>
        <SectionTitle hint="mesmo dado do mapa, em lista">
          Ranking de regiões
        </SectionTitle>
        <div className="divide-y divide-border">
          {DEMO_REGIOES_VISIVEIS.map((r) => (
            <BarRow
              key={r.id}
              label={r.nome}
              sub={`+${r.ritmo_7d} nesta semana`}
              valor={formatInt(r.apoios)}
              pct={(r.apoios / (DEMO_MAIS_APOIOS?.apoios ?? 1)) * 100}
            />
          ))}
        </div>
        <p className="mt-3 text-micro text-muted-foreground">
          {DEMO_REGIOES_SEM_AMOSTRA.length} regiões (
          {DEMO_REGIOES_SEM_AMOSTRA.map((r) => r.nome).join(", ")}) têm menos de{" "}
          {SMALL_GROUP_SUPPRESSION} apoios considerados. Para proteger quem
          declarou apoio, elas aparecem no mapa sem número.
        </p>
      </Panel>

      <TransparencyNotice />
    </div>
  );
}

function ResumoLateral({ onPrioritarias }: { onPrioritarias: () => void }) {
  return (
    <Panel>
      <SectionTitle>Onde sua campanha está crescendo</SectionTitle>
      <dl className="grid gap-4">
        <div>
          <dt className="text-micro text-muted-foreground">Região com mais apoios</dt>
          <dd className="text-body font-medium">
            {DEMO_MAIS_APOIOS?.nome}{" "}
            <span data-numeric className="metric text-muted-foreground">
              · {formatInt(DEMO_MAIS_APOIOS?.apoios ?? 0)} apoios
            </span>
          </dd>
        </div>
        <div>
          <dt className="text-micro text-muted-foreground">Maior crescimento na semana</dt>
          <dd className="text-body font-medium">
            {DEMO_MAIOR_CRESCIMENTO?.nome}{" "}
            <span data-numeric className="metric text-muted-foreground">
              · +{DEMO_MAIOR_CRESCIMENTO?.ritmo_7d} apoios
            </span>
          </dd>
        </div>
        <div>
          <dt className="text-micro text-muted-foreground">Regiões com poucos apoios</dt>
          <dd className="text-body font-medium">
            {DEMO_REGIOES_SEM_AMOSTRA.length} regiões
            <span className="block text-micro font-normal text-muted-foreground">
              ainda não dá para tirar conclusões delas
            </span>
          </dd>
        </div>
        <div>
          <dt className="text-micro text-muted-foreground">Apoios fora da sua área</dt>
          <dd className="text-body font-medium">
            {DEMO_FORA_DA_AREA} apoios
            <span className="block text-micro font-normal text-muted-foreground">
              o CEP informado fica fora de {DEMO_CAMPANHA.area}, então não entram na
              contagem da área
            </span>
          </dd>
        </div>
      </dl>
      <button
        type="button"
        onClick={onPrioritarias}
        className="mt-4 inline-flex min-h-11 w-full items-center justify-center rounded-md border border-border px-3 text-body font-medium hover:bg-surface-2"
      >
        Ver só as regiões prioritárias
      </button>
      <p className="mt-2 text-micro text-muted-foreground">
        Prioritárias = já têm apoios, mas quase não cresceram nos últimos 7 dias.
      </p>
    </Panel>
  );
}

function DetalheRegiao({
  regiao,
  totalMovimento,
  onFechar,
}: {
  regiao: RegiaoDemo;
  totalMovimento: number;
  onFechar: () => void;
}) {
  const share = Math.round((regiao.apoios / totalMovimento) * 100);
  const qualidade =
    regiao.apoios >= 50 ? "Boa" : regiao.apoios >= 20 ? "Média" : "Baixa";

  return (
    <Panel className="shadow-lg lg:shadow-none">
      <div className="flex items-start justify-between gap-3">
        <h2 className="text-section font-semibold">{regiao.nome}</h2>
        <button
          type="button"
          onClick={onFechar}
          aria-label="Fechar detalhes da região"
          className="inline-flex size-11 items-center justify-center rounded-md border border-border"
        >
          <X className="size-4" aria-hidden />
        </button>
      </div>

      {regiao.visivel ? (
        <>
          <p data-numeric className="metric mt-3 text-[1.75rem] leading-tight font-semibold">
            {formatInt(regiao.apoios)}
          </p>
          <p className="text-micro text-muted-foreground">
            apoios declarados nesta região
          </p>
          <dl className="mt-4 grid gap-3">
            <div className="flex items-baseline justify-between gap-3">
              <dt className="text-body text-muted-foreground">Nos últimos 7 dias</dt>
              <dd data-numeric className="metric text-body font-medium">
                +{regiao.ritmo_7d}
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-3">
              <dt className="text-body text-muted-foreground">
                Peso na sua campanha
              </dt>
              <dd data-numeric className="metric text-body font-medium">
                {share}%
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-3">
              <dt className="text-body text-muted-foreground">
                Confiabilidade desta análise
              </dt>
              <dd className="text-body font-medium">{qualidade}</dd>
            </div>
          </dl>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            <Link
              to="/app/apoios"
              className="inline-flex min-h-11 items-center justify-center rounded-md bg-foreground px-3 text-body font-medium text-background"
            >
              Ver detalhes
            </Link>
            <Link
              to="/app/equipe"
              className="inline-flex min-h-11 items-center justify-center rounded-md border border-border px-3 text-body font-medium hover:bg-surface-2"
            >
              Ver integrantes
            </Link>
          </div>
        </>
      ) : (
        <p className="mt-3 text-body text-muted-foreground">
          Poucos apoios por aqui. Para proteger quem declarou apoio, só mostramos
          números quando a região tem pelo menos {SMALL_GROUP_SUPPRESSION} apoios
          considerados.
        </p>
      )}

      <p className="mt-4 border-t border-border pt-3 text-micro text-muted-foreground">
        Esta tela mostra apenas totais por região. O Passa5 não guarda nem exibe
        o endereço de quem declara apoio. Total da campanha:{" "}
        {formatInt(DEMO_APOIOS.aceitos)} apoios.
      </p>
    </Panel>
  );
}
