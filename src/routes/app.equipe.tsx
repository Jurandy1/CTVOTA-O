import { createFileRoute, Link } from "@tanstack/react-router";
import {
  KpiCard,
  PageIntro,
  Panel,
  TransparencyNotice,
} from "@/components/passa5/primitives";
import { formatInt } from "@/config/passa5";
import { DEMO_EQUIPE } from "@/data/demo-campanha";
import {
  equipeAtiva,
  formatDecimal,
  mediaPorPessoa,
  registrosNaSemana,
  statusEquipe,
} from "@/lib/operacao";

export const Route = createFileRoute("/app/equipe")({
  head: () => ({
    meta: [
      { title: "Operação da equipe — ContaVotos" },
      {
        name: "description",
        content: "Acompanhe como a equipe está atuando na candidatura.",
      },
    ],
  }),
  component: Page,
});

function Page() {
  const total = DEMO_EQUIPE.reduce((s, i) => s + i.apoios, 0);

  return (
    <div className="grid gap-8">
      <PageIntro
        titulo="Operação da equipe"
        descricao="Quem está trabalhando, com que ritmo e o que precisa de acompanhamento."
      />

      <Panel className="grid grid-cols-2 gap-6 xl:grid-cols-4 xl:gap-0 xl:divide-x xl:divide-border">
        <KpiCard
          className="xl:px-6 xl:first:pl-0"
          valor={String(equipeAtiva())}
          rotulo="Pessoas ativas"
        />
        <KpiCard
          className="xl:px-6"
          valor={formatInt(total)}
          rotulo="Apoios da equipe"
        />
        <KpiCard
          className="xl:px-6"
          valor={String(registrosNaSemana())}
          rotulo="Registros na semana"
          tom="positivo"
        />
        <KpiCard
          className="xl:px-6 xl:last:pr-0"
          valor={formatDecimal(mediaPorPessoa())}
          rotulo="Média por pessoa"
        />
      </Panel>

      <section>
        <ul className="divide-y divide-border border-y border-border">
          {DEMO_EQUIPE.map((pessoa) => (
            <li
              key={pessoa.link_id}
              className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="text-body font-medium text-ink">{pessoa.nome}</p>
                <p className="mt-1 text-micro text-muted-foreground">
                  {pessoa.papel} · {formatInt(pessoa.apoios)} apoios · {pessoa.ritmo_7d}{" "}
                  registros na semana
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-micro text-muted-foreground">
                  {statusEquipe(pessoa.nome, pessoa.link_id, pessoa.ritmo_7d)}
                </span>
                <Link to="/app/links" className="btn-ghost h-10 shrink-0 px-4">
                  Ver atividade
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <TransparencyNotice />
    </div>
  );
}
