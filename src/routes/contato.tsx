import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHeader } from "@/components/passa5/site-chrome";
import { Panel, PendingBadge } from "@/components/passa5/primitives";

export const Route = createFileRoute("/contato")({
  head: () => ({
    meta: [
      { title: "Contato — ContaVotos" },
      {
        name: "description",
        content:
          "Fale com a equipe do ContaVotos sobre contratação, dúvidas de campanha em São Luís/MA ou solicitações de privacidade.",
      },
      { property: "og:title", content: "Contato — ContaVotos" },
      {
        property: "og:description",
        content: "Atendimento a candidatos e solicitações de privacidade.",
      },
    ],
  }),
  component: Contato,
});

function Contato() {
  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Contato"
        titulo="Fale com a equipe"
        descricao="Atendemos candidatos de São Luís/MA sobre contratação, uso da ferramenta e solicitações de privacidade."
      />
      <div className="mx-auto max-w-3xl px-4 pb-16">
        <div className="grid gap-4 md:grid-cols-2">
          <Panel>
            <h2 className="text-body font-semibold">Comercial e suporte</h2>
            <p className="mt-2 text-body text-muted-foreground">
              Dúvidas sobre planos, prazos do ciclo e configuração da equipe.
            </p>
            <p className="mt-3 text-body">contato@passa5.com.br</p>
          </Panel>
          <Panel>
            <h2 className="text-body font-semibold">Privacidade de dados</h2>
            <p className="mt-2 text-body text-muted-foreground">
              Solicitações de acesso, correção, eliminação ou revogação de
              consentimento.
            </p>
            <p className="mt-3 text-body">privacidade@passa5.com.br</p>
          </Panel>
        </div>
        <div className="mt-6">
          <PendingBadge>
            Envio de mensagens pelo site pendente de integração de e-mail
          </PendingBadge>
        </div>
      </div>
    </SiteLayout>
  );
}
