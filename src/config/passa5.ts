/**
 * Configuração central do ContaVotos.
 * Regras numéricas vivem SOMENTE aqui — nunca duplicadas em componentes ou testes.
 */

export const PRODUCT_NAME = "ContaVotos";
export const PRODUCT_MARK = "CONTAVOTOS";

export const FRAUD_CONFIG = {
  rate_limit_window_hours: 24,
  rate_limit_max_submissions: 3,
  min_form_seconds: 5,
  max_burst_submissions: 10,
  small_group_threshold: 5,
} as const;

/** Supressão de pequenos grupos em qualquer agregado geográfico. */
export const SMALL_GROUP_SUPPRESSION = FRAUD_CONFIG.small_group_threshold;

/** Amostra mínima para executar a projeção principal. */
export const MIN_SAMPLE_FOR_PROJECTION = 30;

export const TRANSPARENCY_NOTICE =
  "Os números representam apoios ou intenções declaradas voluntariamente por pessoas que utilizaram os links da campanha. Eles não constituem pesquisa eleitoral registrada, não representam a apuração oficial e não garantem o comportamento de qualquer pessoa no dia da escolha. Referências históricas são baseadas no dataset eleitoral informado pelo administrador da plataforma.";

export type SampleQuality =
  | "insuficiente"
  | "baixa"
  | "media"
  | "boa"
  | "excelente";

export interface Plano {
  id: string;
  nome: string;
  preco: number;
  integrantes: string;
  destaque?: boolean;
  itens: string[];
}

export const PLANOS: Plano[] = [
  {
    id: "essencial",
    nome: "Essencial",
    preco: 297,
    integrantes: "até 15 integrantes",
    itens: [
      "1 candidato",
      "Painel de apoios declarados",
      "Mapa agregado por área",
      "Referências históricas de 2023",
      "Faixa estimada com amostra mínima",
    ],
  },
  {
    id: "campanha",
    nome: "Campanha",
    preco: 30,
    integrantes: "até 60 integrantes",
    destaque: true,
    itens: [
      "Tudo do Essencial",
      "Rota de panfletagem",
      "Exportação de relatórios",
      "Suporte prioritário",
    ],
  },
  {
    id: "chapa",
    nome: "Chapa",
    preco: 1297,
    integrantes: "até 100 integrantes por candidato",
    itens: [
      "Até 3 candidatos aliados",
      "Comparativo consolidado entre áreas",
      "Gestão conjunta de equipes",
    ],
  },
];

export const TRIAL = {
  dias: 14,
  cartao: false,
  apos_expirar: "modo leitura",
} as const;

export const PLANO_CAMPANHA = PLANOS.find((p) => p.id === "campanha")!;
export const PERIODO_COBRANCA = "por mês";

export const formatInt = (n: number) => n.toLocaleString("pt-BR");
export const formatBRL = (n: number) =>
  n.toLocaleString("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: 0 });
