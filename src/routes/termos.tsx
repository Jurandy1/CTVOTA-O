import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHeader } from "@/components/passa5/site-chrome";
import { Panel, PendingBadge } from "@/components/passa5/primitives";

export const Route = createFileRoute("/termos")({
  head: () => ({
    meta: [
      { title: "Termos de uso — ContaVotos" },
      {
        name: "description",
        content:
          "Condições de uso do ContaVotos: natureza da ferramenta, responsabilidades da campanha, pagamento mensal e limites de uso dos dados.",
      },
      { property: "og:title", content: "Termos de uso — ContaVotos" },
      {
        property: "og:description",
        content:
          "Ferramenta comercial independente. Não é pesquisa eleitoral registrada nem apuração oficial.",
      },
    ],
  }),
  component: Termos,
});

const SECOES = [
  {
    t: "1. Natureza da ferramenta",
    p: "O ContaVotos é um produto comercial independente de organização de dados de campanha. Não é vinculado ao CMDCA, ao Ministério Público ou à Justiça Eleitoral, não realiza pesquisa eleitoral registrada e não representa a apuração oficial do Processo de Escolha.",
  },
  {
    t: "2. Uso das métricas",
    p: "Apoios declarados, faixas estimadas e comparações históricas são indicadores internos de campanha. É vedado divulgá-los como resultado eleitoral, pesquisa registrada ou promessa de vitória.",
  },
  {
    t: "3. Responsabilidades da campanha",
    p: "A campanha é responsável pela forma como divulga seus links, pelo conteúdo que apresenta ao eleitor e pelo cumprimento das regras do edital e das resoluções aplicáveis ao processo.",
  },
  {
    t: "4. Contratação e pagamento",
    p: "O acesso é contratado por mensalidade de R$ 30. Após o período de teste, a conta permanece em modo leitura até a confirmação do pagamento. Dados não são apagados automaticamente por inadimplência.",
  },
  {
    t: "5. Segurança e isolamento",
    p: "Cada campanha é um ambiente isolado. Acessos administrativos a dados de campanha ocorrem apenas por fluxo privilegiado, com justificativa, escopo, prazo e registro de auditoria.",
  },
];

function Termos() {
  return (
    <SiteLayout>
      <PageHeader eyebrow="Termos" titulo="Termos de uso" />
      <div className="mx-auto max-w-3xl px-4 pb-16">
        <div className="grid gap-4">
          {SECOES.map((s) => (
            <Panel key={s.t}>
              <h2 className="text-body font-semibold">{s.t}</h2>
              <p className="mt-2 text-body text-muted-foreground">{s.p}</p>
            </Panel>
          ))}
        </div>
        <PendingBadge>Pendente de revisão jurídica antes da publicação</PendingBadge>
      </div>
    </SiteLayout>
  );
}
