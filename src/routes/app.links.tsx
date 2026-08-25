import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  PageIntro,
  Panel,
  TransparencyNotice,
} from "@/components/passa5/primitives";
import { formatInt } from "@/config/passa5";
import { DEMO_EQUIPE, DEMO_LINK_PUBLICO } from "@/data/demo-campanha";

export const Route = createFileRoute("/app/links")({
  head: () => ({
    meta: [
      { title: "Links da campanha — ContaVotos" },
      {
        name: "description",
        content: "Links individuais da equipe, com cliques, conversão e crescimento.",
      },
    ],
  }),
  component: Page,
});

function copiar(texto: string) {
  void navigator.clipboard?.writeText(texto);
}

function Page() {
  const [copiado, setCopiado] = useState<string | null>(null);

  function marcar(id: string, texto: string) {
    copiar(`https://passa5.app/a/${texto}`);
    setCopiado(id);
    window.setTimeout(() => setCopiado(null), 1600);
  }

  return (
    <div className="grid gap-8">
      <PageIntro
        titulo="Links da campanha"
        descricao="Cada integrante tem um link próprio. Você vê o desempenho, nunca quem declarou apoio."
      />

      <Panel>
        <p className="text-micro text-muted-foreground">Link público</p>
        <p data-numeric className="metric mt-1 text-body font-medium text-ink">
          passa5.app/a/{DEMO_LINK_PUBLICO.link_id}
        </p>
        <div className="mt-4 flex flex-wrap gap-6">
          <div>
            <p className="text-micro text-muted-foreground">Cliques</p>
            <p data-numeric className="metric text-[1.35rem] font-semibold text-ink">
              {formatInt(DEMO_LINK_PUBLICO.cliques)}
            </p>
          </div>
          <div>
            <p className="text-micro text-muted-foreground">Apoios</p>
            <p data-numeric className="metric text-[1.35rem] font-semibold text-ink">
              {formatInt(DEMO_LINK_PUBLICO.apoios)}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => marcar("publico", DEMO_LINK_PUBLICO.link_id)}
          className="btn-ghost mt-5 h-10"
        >
          {copiado === "publico" ? "Copiado" : "Copiar link"}
        </button>
      </Panel>

      <div className="grid gap-3">
        {DEMO_EQUIPE.map((pessoa) => {
          const conversao = Math.round((pessoa.apoios / Math.max(pessoa.cliques, 1)) * 100);
          return (
            <article key={pessoa.link_id} className="panel p-5 md:p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2 className="text-body font-semibold text-ink">{pessoa.nome}</h2>
                  <p data-numeric className="mt-1 text-micro text-muted-foreground">
                    /a/{pessoa.link_id}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => marcar(pessoa.link_id, pessoa.link_id)}
                    className="btn-ghost h-10"
                  >
                    {copiado === pessoa.link_id ? "Copiado" : "Copiar link"}
                  </button>
                  <button type="button" className="btn-ghost h-10">
                    Compartilhar
                  </button>
                </div>
              </div>
              <dl className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
                <div>
                  <dt className="text-micro text-muted-foreground">Cliques</dt>
                  <dd data-numeric className="metric mt-1 text-[1.2rem] font-semibold text-ink">
                    {formatInt(pessoa.cliques)}
                  </dd>
                </div>
                <div>
                  <dt className="text-micro text-muted-foreground">Apoios</dt>
                  <dd data-numeric className="metric mt-1 text-[1.2rem] font-semibold text-ink">
                    {formatInt(pessoa.apoios)}
                  </dd>
                </div>
                <div>
                  <dt className="text-micro text-muted-foreground">Conversão</dt>
                  <dd data-numeric className="metric mt-1 text-[1.2rem] font-semibold text-ink">
                    {conversao}%
                  </dd>
                </div>
                <div>
                  <dt className="text-micro text-muted-foreground">Crescimento</dt>
                  <dd data-numeric className="metric mt-1 text-[1.2rem] font-semibold text-primary">
                    +{pessoa.ritmo_7d}
                  </dd>
                </div>
              </dl>
            </article>
          );
        })}
      </div>

      <TransparencyNotice />
    </div>
  );
}
