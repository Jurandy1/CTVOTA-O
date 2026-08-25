/**
 * Junção entre os apoios de DEMONSTRAÇÃO e a geografia agregada de São Luís.
 * Cada região recebe UM ponto: o centro do bairro. Nunca a casa de ninguém.
 */

import { SMALL_GROUP_SUPPRESSION } from "@/config/passa5";
import { DEMO_BAIRROS } from "@/data/demo-campanha";
import { UNIDADES_ITAQUI_BACANGA } from "@/data/geo-saoluis";
import type { RegiaoMapa } from "@/components/passa5/mapa-real";

export interface RegiaoDemo extends RegiaoMapa {
  /** Apoios registrados nos últimos 30 dias. */
  apoios_30d: number;
}

export const DEMO_REGIOES: RegiaoDemo[] = UNIDADES_ITAQUI_BACANGA.map((u) => {
  const b = DEMO_BAIRROS.find((x) => x.bairro === u.nome);
  const apoios = b?.apoios ?? 0;
  const ritmo = b?.ritmo_7d ?? 0;
  return {
    id: u.id,
    nome: u.nome,
    lat: u.lat,
    lng: u.lng,
    apoios,
    ritmo_7d: ritmo,
    apoios_30d: Math.round(ritmo * 3.6),
    visivel: apoios >= SMALL_GROUP_SUPPRESSION,
  };
}).sort((a, b) => b.apoios - a.apoios);

export const DEMO_REGIOES_VISIVEIS = DEMO_REGIOES.filter((r) => r.visivel);
export const DEMO_REGIOES_SEM_AMOSTRA = DEMO_REGIOES.filter((r) => !r.visivel);

export const DEMO_TOTAL_REGIOES = DEMO_REGIOES_VISIVEIS.reduce(
  (s, r) => s + r.apoios,
  0,
);

/** Apoios cujo CEP ficou fora da área da campanha — sem ponto no mapa. */
export const DEMO_FORA_DA_AREA = 7;

export const DEMO_MAIOR_CRESCIMENTO = [...DEMO_REGIOES_VISIVEIS].sort(
  (a, b) => b.ritmo_7d - a.ritmo_7d,
)[0];

export const DEMO_MAIS_APOIOS = DEMO_REGIOES_VISIVEIS[0];

/** Regiões prioritárias: muita gente, pouco crescimento recente. */
export const DEMO_PRIORITARIAS = DEMO_REGIOES_VISIVEIS.filter(
  (r) => r.ritmo_7d <= 2,
).map((r) => r.id);
