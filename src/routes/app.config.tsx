import { createFileRoute } from "@tanstack/react-router";
import {
  Panel,
  SectionTitle,
  DemoBadge,
  TransparencyNotice,
} from "@/components/passa5/primitives";
import {
  FRAUD_CONFIG,
  SMALL_GROUP_SUPPRESSION,
  MIN_SAMPLE_FOR_PROJECTION,
} from "@/config/passa5";
import { DEMO_CAMPANHA, DEMO_EQUIPE } from "@/data/demo-campanha";

export const Route = createFileRoute("/app/config")({
  head: () => ({
    meta: [
      { title: "Configurações da campanha — Passa5" },
      { name: "description", content: "Área eleitoral, campos do formulário público, equipe, privacidade e plano contratado." },
      { property: "og:title", content: "Configurações da campanha — Passa5" },
      { property: "og:description", content: "Área eleitoral, campos do formulário público, equipe, privacidade e plano contratado." },
    ],
  }),
  component: Page,
});

function Linha({ termo, valor }: { termo: string; valor: string }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-3 py-3 first:pt-0 last:pb-0">
      <dt className="text-body">{termo}</dt>
      <dd className="text-body text-muted-foreground">{valor}</dd>
    </div>
  );
}

function Page() {
  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-section font-semibold">Configurações da campanha</h1>
        <DemoBadge />
      </div>

      <Panel>
        <SectionTitle>Campanha</SectionTitle>
        <dl className="divide-y divide-border">
          <Linha termo="Área eleitoral" valor={DEMO_CAMPANHA.area} />
          <Linha termo="Plano" valor={DEMO_CAMPANHA.plano} />
          <Linha
            termo="Teste gratuito"
            valor={`${DEMO_CAMPANHA.trial_dias_restantes} dias restantes`}
          />
          <Linha
            termo="Integrantes"
            valor={`${DEMO_EQUIPE.length} cadastrados`}
          />
        </dl>
      </Panel>

      <Panel>
        <SectionTitle>Formulário público</SectionTitle>
        <dl className="divide-y divide-border">
          <Linha termo="Nome" valor="opcional, não armazenado" />
          <Linha termo="Bairro" valor="obrigatório" />
          <Linha termo="Intenção" valor="confirmado, provável, em dúvida" />
          <Linha termo="CPF" valor="somente deduplicação, nunca exibido" />
        </dl>
      </Panel>

      <Panel>
        <SectionTitle>Regras fixas de privacidade e integridade</SectionTitle>
        <dl className="divide-y divide-border">
          <Linha
            termo="Supressão de pequenos grupos"
            valor={`menos de ${SMALL_GROUP_SUPPRESSION} apoios não exibem métrica`}
          />
          <Linha
            termo="Amostra mínima para faixa"
            valor={`${MIN_SAMPLE_FOR_PROJECTION} declarações`}
          />
          <Linha
            termo="Limite de envios"
            valor={`${FRAUD_CONFIG.rate_limit_max_submissions} por ${FRAUD_CONFIG.rate_limit_window_hours}h`}
          />
          <Linha
            termo="Tempo mínimo de formulário"
            valor={`${FRAUD_CONFIG.min_form_seconds} segundos`}
          />
        </dl>
        <p className="mt-3 text-micro text-muted-foreground">
          Estas regras não são configuráveis pelo candidato.
        </p>
      </Panel>

      <TransparencyNotice />
    </div>
  );
}
