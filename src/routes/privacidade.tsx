import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHeader } from "@/components/passa5/site-chrome";
import { Panel, PendingBadge } from "@/components/passa5/primitives";

export const Route = createFileRoute("/privacidade")({
  head: () => ({
    meta: [
      { title: "Política de privacidade — ContaVotos" },
      {
        name: "description",
        content:
          "Quais dados o ContaVotos coleta no formulário de apoio, por quanto tempo mantém e como o eleitor exerce seus direitos.",
      },
      { property: "og:title", content: "Política de privacidade — ContaVotos" },
      {
        property: "og:description",
        content:
          "Minimização de dados, CPF apenas para deduplicação e nome do eleitor não persistido.",
      },
    ],
  }),
  component: Privacidade,
});

const BLOCOS = [
  {
    t: "O que coletamos",
    itens: [
      "Região informada pelo eleitor (bairro/área e, quando necessário, CEP).",
      "Intenção declarada: Sim, Talvez ou Ainda não decidi.",
      "Faixa etária, quando o campo estiver ativado pela campanha — sempre opcional.",
      "Dados técnicos (IP, identificador técnico pseudonimizado, horário) apenas para segurança e prevenção de fraude.",
    ],
  },
  {
    t: "O que não guardamos",
    itens: [
      "Nome do eleitor: é opcional e não é armazenado na base de apoios.",
      "CPF em formato bruto: usamos apenas um identificador protegido para impedir contagem duplicada.",
      "Coordenada exata do endereço do eleitor.",
    ],
  },
  {
    t: "O que a campanha vê",
    itens: [
      "Somente números agregados por período, link e região.",
      "Nenhuma associação entre uma pessoa e a intenção declarada.",
      "Nenhuma métrica em unidade geográfica com menos de 5 apoios elegíveis.",
    ],
  },
  {
    t: "Direitos do eleitor",
    itens: [
      "Confirmação de tratamento, acesso, correção e eliminação dos dados tratados.",
      "Revogação do consentimento.",
      "Solicitações são registradas e respondidas pelo responsável da plataforma.",
    ],
  },
];

function Privacidade() {
  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Privacidade"
        titulo="Coletamos o mínimo necessário"
        descricao="O apoio é contabilizado de forma agregada. A campanha não recebe nome, CPF ou qualquer dado que identifique quem declarou apoio."
      />

      <div className="mx-auto max-w-3xl px-4 pb-16">
        <div className="grid gap-4">
          {BLOCOS.map((b) => (
            <Panel key={b.t}>
              <h2 className="text-body font-semibold">{b.t}</h2>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-body text-muted-foreground">
                {b.itens.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </Panel>
          ))}
        </div>

        <div className="mt-6 flex flex-col gap-3">
          <PendingBadge>
            Texto legal definitivo pendente de revisão jurídica/DPO
          </PendingBadge>
          <p className="text-micro text-muted-foreground">
            Base legal, avisos, prazos de retenção e canal de solicitações devem
            ser validados pelo responsável jurídico antes da publicação
            comercial.
          </p>
        </div>
      </div>
    </SiteLayout>
  );
}
