/** Leituras operacionais derivadas dos dados de demonstração — sem backend novo. */

import { DEMO_APOIOS, DEMO_EQUIPE, DEMO_SERIE_30D } from "@/data/demo-campanha";
import { DEMO_REGIOES_VISIVEIS } from "@/data/demo-mapa";

export function saudacao(agora = new Date()): string {
  const hora = agora.getHours();
  if (hora < 12) return "Bom dia";
  if (hora < 18) return "Boa tarde";
  return "Boa noite";
}

export function formatDecimal(n: number, casas = 1): string {
  return n.toLocaleString("pt-BR", {
    minimumFractionDigits: casas,
    maximumFractionDigits: casas,
  });
}

export function ritmoDiario(): number {
  return DEMO_APOIOS.ritmo_7d / 7;
}

/** Compara os últimos 7 dias da série com os 7 anteriores. */
export function variacaoSemanalPct(): number {
  const atual = DEMO_SERIE_30D.slice(-7).reduce((s, n) => s + n, 0);
  const anterior = DEMO_SERIE_30D.slice(-14, -7).reduce((s, n) => s + n, 0);
  if (!anterior) return 0;
  return Math.round(((atual - anterior) / anterior) * 100);
}

export function registrosHoje(): number {
  return DEMO_SERIE_30D[DEMO_SERIE_30D.length - 1] ?? 0;
}

export function equipeAtiva(): number {
  return DEMO_EQUIPE.filter((p) => p.ritmo_7d > 0).length;
}

export function registrosNaSemana(): number {
  return DEMO_EQUIPE.reduce((s, p) => s + p.ritmo_7d, 0);
}

export function mediaPorPessoa(): number {
  const n = equipeAtiva();
  return n ? registrosNaSemana() / n : 0;
}

export function regioesAtivas(): number {
  return DEMO_REGIOES_VISIVEIS.filter((r) => r.ritmo_7d > 0).length;
}

export function regioesComAtividadeHoje(): number {
  return DEMO_REGIOES_VISIVEIS.filter((r) => r.ritmo_7d >= 4).length;
}

/** Fila operacional: recorte dos apoios em revisão que pedem acompanhamento. */
export const FILA_REVISAO = 8;
export const FILA_ATENCAO = 3;
export const DUPLICIDADES_24H = 7;

export function qualidadeRegularPct(): number {
  return (1 - DUPLICIDADES_24H / DEMO_APOIOS.aceitos) * 100;
}

export function statusEquipe(nome: string, linkId: string, ritmo7d: number): string {
  if (linkId === "v9r3ly") return "Precisa revisar";
  if (ritmo7d <= 0) return "Sem atividade";
  const primeiro = nome.split(" ")[0] ?? "";
  return primeiro.endsWith("a") ? "Ativa" : "Ativo";
}
