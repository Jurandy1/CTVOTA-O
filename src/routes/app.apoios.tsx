import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  KpiCard,
  PageIntro,
  Panel,
  TransparencyNotice,
} from "@/components/passa5/primitives";
import { formatInt } from "@/config/passa5";
import { DEMO_ALERTAS, DEMO_APOIOS, DEMO_APOIOS_RECENTES } from "@/data/demo-campanha";

export const Route = createFileRoute("/app/apoios")({
  head: () => ({
    meta: [
      { title: "Apoios — ContaVotos" },
      {
        name: "description",
        content: "Acompanhe apoios declarados por região, origem e status — sem dados pessoais.",
      },
    ],
  }),
  component: Page,
});

function Page() {
  const [busca, setBusca] = useState("");
  const [status, setStatus] = useState("todos");
  const duplicidades = DEMO_ALERTAS[0]?.detalhe.startsWith("7") ? 7 : 7;

  const linhas = useMemo(() => {
    return DEMO_APOIOS_RECENTES.filter((a) => {
      const texto = `${a.bairro} ${a.origem} ${a.status}`.toLowerCase();
      if (busca && !texto.includes(busca.toLowerCase())) return false;
      if (status !== "todos" && a.status.toLowerCase() !== status) return false;
      return true;
    });
  }, [busca, status]);

  return (
    <div className="grid gap-8">
      <PageIntro
        titulo="Todos os apoios"
        descricao="Nome e CPF nunca são exibidos nesta tela."
      />

      <Panel className="grid grid-cols-2 gap-6 xl:grid-cols-4 xl:gap-0 xl:divide-x xl:divide-border">
        <KpiCard className="xl:px-6 xl:first:pl-0" valor={formatInt(DEMO_APOIOS.aceitos)} rotulo="Apoios confirmados" />
        <KpiCard className="xl:px-6" valor={formatInt(DEMO_APOIOS.ritmo_7d)} rotulo="Novos" detalhe="nos últimos 7 dias" tom="positivo" />
        <KpiCard className="xl:px-6" valor={String(duplicidades)} rotulo="Duplicidades" detalhe="bloqueadas nas últimas 24h" />
        <KpiCard className="xl:px-6 xl:last:pr-0" valor={formatInt(DEMO_APOIOS.em_revisao)} rotulo="Em revisão" />
      </Panel>

      <Panel>
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <input
            type="search"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Pesquisar região ou origem"
            className="h-11 flex-1 rounded-xl border border-input bg-background px-3 text-body"
          />
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="h-11 rounded-xl border border-input bg-background px-3 text-body"
            aria-label="Filtrar por status"
          >
            <option value="todos">Todos os status</option>
            <option value="aceito">Aceito</option>
            <option value="em revisão">Em revisão</option>
          </select>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[40rem] text-left text-body">
            <thead>
              <tr className="text-micro text-muted-foreground">
                <th className="pb-3 font-medium">Origem</th>
                <th className="pb-3 font-medium">Região</th>
                <th className="pb-3 font-medium">Data</th>
                <th className="pb-3 font-medium">Intenção</th>
                <th className="pb-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {linhas.map((a, idx) => (
                <tr key={`${a.quando}-${idx}`} className="border-t border-border">
                  <td className="py-3.5 font-medium text-ink">{a.origem}</td>
                  <td className="py-3.5">{a.bairro}</td>
                  <td className="py-3.5 text-muted-foreground">{a.quando}</td>
                  <td className="py-3.5">{a.intencao}</td>
                  <td className="py-3.5">
                    <span
                      className={
                        a.status === "Aceito"
                          ? "rounded-full bg-accent px-2.5 py-0.5 text-micro font-medium text-primary"
                          : "rounded-full bg-surface-2 px-2.5 py-0.5 text-micro font-medium text-muted-foreground"
                      }
                    >
                      {a.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>

      <TransparencyNotice />
    </div>
  );
}
