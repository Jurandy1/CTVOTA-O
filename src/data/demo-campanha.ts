/**
 * Dados de DEMONSTRAÇÃO do ContaVotos.
 *
 * ATENÇÃO: nada aqui é real. São valores fictícios (porém plausíveis para a
 * área Itaqui-Bacanga, São Luís/MA) usados apenas para visualizar as telas
 * enquanto o backend não está habilitado. Toda tela que consome este módulo
 * exibe o selo "Dados de demonstração".
 *
 * Referências históricas continuam vindo de src/data/historico-2023.ts (dados
 * oficiais informados pelo administrador) — nunca são inventadas aqui.
 */

import { SMALL_GROUP_SUPPRESSION } from "@/config/passa5";

export const DEMO_MODE = true;

export const DEMO_CAMPANHA = {
  candidato: "Candidatura de demonstração",
  primeiro_nome: "Raimunda",
  area: "Itaqui-Bacanga",
  area_slug: "itaqui-bacanga",
  plano: "Campanha",
  trial_dias_restantes: 9,
  criada_em: "2026-06-02",
} as const;

/** Apoios declarados aceitos (após regras internas de qualidade). */
export const DEMO_APOIOS = {
  aceitos: 428,
  em_revisao: 12,
  descartados: 31,
  ritmo_7d: 37,
  ritmo_30d: 148,
} as const;

export const DEMO_FUNIL = [
  { etapa: "Cliques no link", valor: 1204 },
  { etapa: "Formulários iniciados", valor: 612 },
  { etapa: "Formulários enviados", valor: 471 },
  { etapa: "Apoios aceitos", valor: 428 },
] as const;

/** Série diária de apoios aceitos nos últimos 30 dias (fictícia). */
export const DEMO_SERIE_30D: number[] = [
  3, 5, 4, 6, 8, 5, 7, 6, 9, 7, 5, 8, 11, 9, 6, 7, 10, 12, 8, 6, 9, 11, 13, 10, 7, 8, 12, 14, 11, 9,
];

/** Bairros reais da área Itaqui-Bacanga, com contagens fictícias. */
export interface DemoBairro {
  bairro: string;
  apoios: number;
  ritmo_7d: number;
}

export const DEMO_BAIRROS: DemoBairro[] = [
  { bairro: "Anjo da Guarda", apoios: 84, ritmo_7d: 7 },
  { bairro: "Vila Embratel", apoios: 71, ritmo_7d: 6 },
  { bairro: "Sá Viana", apoios: 58, ritmo_7d: 5 },
  { bairro: "Alto da Esperança", apoios: 46, ritmo_7d: 4 },
  { bairro: "Vila Nova", apoios: 39, ritmo_7d: 3 },
  { bairro: "Vila Bacanga", apoios: 33, ritmo_7d: 3 },
  { bairro: "Fumacê", apoios: 27, ritmo_7d: 2 },
  { bairro: "Piancó", apoios: 21, ritmo_7d: 2 },
  { bairro: "Gancharia", apoios: 18, ritmo_7d: 1 },
  { bairro: "Vila Maranhão", apoios: 13, ritmo_7d: 1 },
  { bairro: "Rio dos Cachorros", apoios: 11, ritmo_7d: 1 },
  { bairro: "Taim", apoios: 4, ritmo_7d: 0 },
  { bairro: "Cajueiro", apoios: 3, ritmo_7d: 0 },
];

/** Bairros que não atingem o limiar de supressão de pequenos grupos. */
export const DEMO_BAIRROS_SUPRIMIDOS = DEMO_BAIRROS.filter(
  (b) => b.apoios < SMALL_GROUP_SUPPRESSION,
);

export const DEMO_BAIRROS_VISIVEIS = DEMO_BAIRROS.filter(
  (b) => b.apoios >= SMALL_GROUP_SUPPRESSION,
);

export interface DemoIntegrante {
  nome: string;
  papel: "Coordenação" | "Apoiador";
  link_id: string;
  apoios: number;
  ritmo_7d: number;
  cliques: number;
}

/** Nomes fictícios de integrantes da equipe de demonstração. */
export const DEMO_EQUIPE: DemoIntegrante[] = [
  {
    nome: "Raimunda Sousa",
    papel: "Coordenação",
    link_id: "a7f2qk",
    apoios: 96,
    ritmo_7d: 9,
    cliques: 241,
  },
  {
    nome: "José Ribamar Costa",
    papel: "Apoiador",
    link_id: "k3d9pv",
    apoios: 74,
    ritmo_7d: 7,
    cliques: 198,
  },
  {
    nome: "Antônia Pereira",
    papel: "Apoiador",
    link_id: "q8b1zt",
    apoios: 58,
    ritmo_7d: 6,
    cliques: 162,
  },
  {
    nome: "Francisco Melo",
    papel: "Apoiador",
    link_id: "m5c4wr",
    apoios: 47,
    ritmo_7d: 4,
    cliques: 149,
  },
  {
    nome: "Maria do Socorro Lima",
    papel: "Apoiador",
    link_id: "t2h7nx",
    apoios: 41,
    ritmo_7d: 3,
    cliques: 131,
  },
  {
    nome: "Domingos Araújo",
    papel: "Apoiador",
    link_id: "v9r3ly",
    apoios: 34,
    ritmo_7d: 3,
    cliques: 112,
  },
];

export const DEMO_LINK_PUBLICO = {
  link_id: "p5itq4",
  apoios: 78,
  cliques: 211,
} as const;

export type OrigemLink = { tipo: "publico" } | { tipo: "integrante"; nome: string };

/**
 * Resolve de onde veio um linkId (público ou de um integrante específico).
 * Hoje só conhece os links de demonstração desta campanha única. Quando o
 * Supabase entrar, isto vira uma consulta por `link_id` que também devolve
 * a `area_slug` da campanha dona do link.
 */
export function origemDoLink(linkId: string): OrigemLink | null {
  if (linkId === DEMO_LINK_PUBLICO.link_id) return { tipo: "publico" };
  const integrante = DEMO_EQUIPE.find((i) => i.link_id === linkId);
  return integrante ? { tipo: "integrante", nome: integrante.nome } : null;
}

/** Registros agregados — nunca nome, nunca CPF. */
export interface DemoApoioAgregado {
  quando: string;
  origem: string;
  bairro: string;
  intencao: "Confirmado" | "Provável" | "Em dúvida";
  status: "Aceito" | "Em revisão";
}

export const DEMO_APOIOS_RECENTES: DemoApoioAgregado[] = [
  {
    quando: "hoje, 19:42",
    origem: "Link · Raimunda Sousa",
    bairro: "Anjo da Guarda",
    intencao: "Confirmado",
    status: "Aceito",
  },
  {
    quando: "hoje, 18:07",
    origem: "Link público",
    bairro: "Vila Embratel",
    intencao: "Provável",
    status: "Aceito",
  },
  {
    quando: "hoje, 16:55",
    origem: "Link · José Ribamar Costa",
    bairro: "Sá Viana",
    intencao: "Confirmado",
    status: "Aceito",
  },
  {
    quando: "hoje, 15:20",
    origem: "Link · Antônia Pereira",
    bairro: "Vila Nova",
    intencao: "Em dúvida",
    status: "Aceito",
  },
  {
    quando: "hoje, 14:03",
    origem: "Link · Francisco Melo",
    bairro: "Alto da Esperança",
    intencao: "Provável",
    status: "Em revisão",
  },
  {
    quando: "ontem, 21:11",
    origem: "Link · Raimunda Sousa",
    bairro: "Vila Bacanga",
    intencao: "Confirmado",
    status: "Aceito",
  },
  {
    quando: "ontem, 20:36",
    origem: "Link público",
    bairro: "Fumacê",
    intencao: "Confirmado",
    status: "Aceito",
  },
  {
    quando: "ontem, 18:49",
    origem: "Link · Maria do Socorro Lima",
    bairro: "Piancó",
    intencao: "Provável",
    status: "Aceito",
  },
];

export interface DemoAlerta {
  tipo: string;
  detalhe: string;
  severidade: "alta" | "media" | "baixa";
}

export const DEMO_ALERTAS: DemoAlerta[] = [
  {
    tipo: "Duplicidade evitada",
    detalhe: "7 envios repetidos bloqueados pela deduplicação nas últimas 24h.",
    severidade: "baixa",
  },
  {
    tipo: "Ritmo anormal em um link",
    detalhe: "Link · Domingos Araújo registrou 11 envios em 6 minutos — 5 ficaram em revisão.",
    severidade: "alta",
  },
  {
    tipo: "Apoio fora da área",
    detalhe:
      "4 declarações apontaram bairros fora de Itaqui-Bacanga e não entram na contagem da área.",
    severidade: "media",
  },
];

export const DEMO_RELATORIOS = [
  { nome: "Consolidado por período", detalhe: "Últimos 30 dias · 148 apoios aceitos" },
  { nome: "Distribuição por região", detalhe: "11 bairros com métrica visível · 2 suprimidos" },
  { nome: "Desempenho da equipe", detalhe: "6 integrantes ativos · ritmo por pessoa" },
  { nome: "Qualidade da amostra", detalhe: "428 declarações · rótulo: boa" },
];

/** Faixa estimada de demonstração — sempre faixa, nunca número único. */
export const DEMO_FAIXA = {
  min: 520,
  max: 690,
  qualidade: "Boa",
} as const;
