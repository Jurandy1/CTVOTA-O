/**
 * Geografia agregada de São Luís/MA usada pelo mapa do ContaVotos.
 *
 * REGRA DE PRIVACIDADE (não alterar sem revisão):
 * o CEP informado por quem declara apoio é convertido em UMA UNIDADE
 * GEOGRÁFICA AGREGADA (bairro/região). Nunca guardamos nem desenhamos a
 * coordenada da pessoa. O ponto no mapa é o centro da região, nunca a casa
 * de ninguém.
 *
 * Os prefixos de CEP abaixo são um mapa de DEMONSTRAÇÃO enquanto a base
 * oficial de CEP não está integrada — por isso cada unidade traz
 * `fonte: "demonstracao"`. Nenhum número eleitoral é inventado aqui.
 */

export interface UnidadeGeografica {
  /** Identificador interno da unidade agregada. */
  id: string;
  /** Nome que o usuário vê. */
  nome: string;
  /** Área eleitoral (Conselho Tutelar) a que a unidade pertence. */
  area_slug: string;
  /** Centro aproximado da região — nunca um endereço. */
  lat: number;
  lng: number;
  /** Prefixos de CEP associados à região (mapa de demonstração). */
  ceps: string[];
  fonte: "demonstracao" | "oficial";
}

export const UNIDADES_ITAQUI_BACANGA: UnidadeGeografica[] = [
  { id: "anjo-da-guarda", nome: "Anjo da Guarda", area_slug: "itaqui-bacanga", lat: -2.5548, lng: -44.3363, ceps: ["65085"], fonte: "demonstracao" },
  { id: "vila-embratel", nome: "Vila Embratel", area_slug: "itaqui-bacanga", lat: -2.5623, lng: -44.3252, ceps: ["65084"], fonte: "demonstracao" },
  { id: "sa-viana", nome: "Sá Viana", area_slug: "itaqui-bacanga", lat: -2.5486, lng: -44.321, ceps: ["65083"], fonte: "demonstracao" },
  { id: "alto-da-esperanca", nome: "Alto da Esperança", area_slug: "itaqui-bacanga", lat: -2.557, lng: -44.33, ceps: ["65085"], fonte: "demonstracao" },
  { id: "vila-nova", nome: "Vila Nova", area_slug: "itaqui-bacanga", lat: -2.5665, lng: -44.3182, ceps: ["65081"], fonte: "demonstracao" },
  { id: "vila-bacanga", nome: "Vila Bacanga", area_slug: "itaqui-bacanga", lat: -2.573, lng: -44.307, ceps: ["65080"], fonte: "demonstracao" },
  { id: "fumace", nome: "Fumacê", area_slug: "itaqui-bacanga", lat: -2.5605, lng: -44.341, ceps: ["65085"], fonte: "demonstracao" },
  { id: "pianco", nome: "Piancó", area_slug: "itaqui-bacanga", lat: -2.5772, lng: -44.3163, ceps: ["65082"], fonte: "demonstracao" },
  { id: "gancharia", nome: "Gancharia", area_slug: "itaqui-bacanga", lat: -2.5525, lng: -44.3455, ceps: ["65085"], fonte: "demonstracao" },
  { id: "vila-maranhao", nome: "Vila Maranhão", area_slug: "itaqui-bacanga", lat: -2.6113, lng: -44.348, ceps: ["65095"], fonte: "demonstracao" },
  { id: "rio-dos-cachorros", nome: "Rio dos Cachorros", area_slug: "itaqui-bacanga", lat: -2.639, lng: -44.3822, ceps: ["65095"], fonte: "demonstracao" },
  { id: "taim", nome: "Taim", area_slug: "itaqui-bacanga", lat: -2.648, lng: -44.396, ceps: ["65095"], fonte: "demonstracao" },
  { id: "cajueiro", nome: "Cajueiro", area_slug: "itaqui-bacanga", lat: -2.656, lng: -44.403, ceps: ["65095"], fonte: "demonstracao" },
];

/** Enquadramento inicial do mapa por área eleitoral. */
export const AREA_VIEW: Record<
  string,
  { center: [number, number]; zoom: number; bounds: [[number, number], [number, number]] }
> = {
  "itaqui-bacanga": {
    center: [-44.3455, -2.5905],
    zoom: 11.6,
    bounds: [
      [-44.42, -2.67],
      [-44.29, -2.54],
    ],
  },
};

/**
 * Converte um CEP em unidade agregada. Retorna null quando o CEP não pertence
 * à área — nesses casos o apoio é contado como "fora da área" e não recebe
 * ponto no mapa.
 */
export function cepParaUnidade(
  cep: string,
  unidades: UnidadeGeografica[] = UNIDADES_ITAQUI_BACANGA,
): UnidadeGeografica | null {
  const prefixo = cep.replace(/\D/g, "").slice(0, 5);
  if (prefixo.length < 5) return null;
  return unidades.find((u) => u.ceps.includes(prefixo)) ?? null;
}

/** Zoom máximo permitido: impede aproximar até o nível de uma residência. */
export const MAX_ZOOM_PRIVACIDADE = 14.5;
