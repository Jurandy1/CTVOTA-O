import { createFileRoute } from "@tanstack/react-router";
import {
  PageIntro,
  Panel,
  SectionTitle,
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
    meta: [{ title: "Configurações — ContaVotos" }],
  }),
  component: Page,
});

function Linha({ termo, valor }: { termo: string; valor: string }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-3 py-3.5 first:pt-0 last:pb-0">
      <dt className="text-body text-ink">{termo}</dt>
      <dd className="text-body text-muted-foreground">{valor}</dd>
    </div>
  );
}

function Page() {
  return (
    <div className="grid gap-8">
      <PageIntro
        titulo="Configurações"
        descricao="Área eleitoral, formulário público e regras de privacidade da campanha."
      />

      <Panel>
        <SectionTitle>Campanha</SectionTitle>
        <dl className="divide-y divide-border">
          <Linha termo="Área eleitoral" valor={DEMO_CAMPANHA.area} />
          <Linha termo="Plano" valor={DEMO_CAMPANHA.plano} />
          <Linha
            termo="Teste gratuito"
            valor={`${DEMO_CAMPANHA.trial_dias_restantes} dias restantes`}
          />
          <Linha termo="Integrantes" valor={`${DEMO_EQUIPE.length} cadastrados`} />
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
        <SectionTitle>Privacidade e integridade</SectionTitle>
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
      </Panel>

      <TransparencyNotice />
    </div>
  );
}
