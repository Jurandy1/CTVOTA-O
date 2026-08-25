/**
 * Cliente do ViaCEP (Correios) para resolver bairro a partir de CEP.
 *
 * Substitui a antiga lista fixa de prefixos de `data/geo-saoluis.ts`: a
 * auditoria de 24/08/2026 encontrou que, de 13 bairros conferidos, só 1
 * batia com o prefixo real dos Correios. Consultar o CEP completo agora,
 * na hora da declaração de apoio, evita repetir esse erro.
 */

export interface EnderecoViaCep {
  cep: string;
  logradouro: string;
  bairro: string;
  localidade: string;
  uf: string;
}

export type MotivoFalhaCep = "cep_invalido" | "nao_encontrado" | "erro_rede";

export type ResultadoBuscaCep =
  { ok: true; endereco: EnderecoViaCep } | { ok: false; motivo: MotivoFalhaCep };

/** Mantém só dígitos e limita a 8, formato usado pelo ViaCEP. */
export function normalizarCep(cepBruto: string): string {
  return cepBruto.replace(/\D/g, "").slice(0, 8);
}

export function cepCompleto(cepBruto: string): boolean {
  return normalizarCep(cepBruto).length === 8;
}

interface ViaCepResposta {
  erro?: boolean;
  cep?: string;
  logradouro?: string;
  bairro?: string;
  localidade?: string;
  uf?: string;
}

export async function buscarEnderecoPorCep(cepBruto: string): Promise<ResultadoBuscaCep> {
  const cep = normalizarCep(cepBruto);
  if (cep.length !== 8) return { ok: false, motivo: "cep_invalido" };

  let resposta: Response;
  try {
    resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
  } catch {
    return { ok: false, motivo: "erro_rede" };
  }
  if (!resposta.ok) return { ok: false, motivo: "erro_rede" };

  let dados: ViaCepResposta;
  try {
    dados = (await resposta.json()) as ViaCepResposta;
  } catch {
    return { ok: false, motivo: "erro_rede" };
  }

  if (dados.erro || !dados.bairro || !dados.localidade) {
    return { ok: false, motivo: "nao_encontrado" };
  }

  return {
    ok: true,
    endereco: {
      cep: dados.cep ?? cep,
      logradouro: dados.logradouro ?? "",
      bairro: dados.bairro,
      localidade: dados.localidade,
      uf: dados.uf ?? "MA",
    },
  };
}
