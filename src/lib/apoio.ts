/**
 * Declaração de apoio — regras de negócio e ponto de troca para o Supabase.
 *
 * REGRA DE PRIVACIDADE (mesma de `data/geo-saoluis.ts`, não afrouxar aqui):
 * rua, número, o CEP digitado e o nome só existem no navegador da pessoa.
 * O CPF também não é guardado — só o hash dele (ver `lib/cpf.ts`), usado
 * exclusivamente para impedir apoio duplicado. `ApoioPayload` — o único
 * formato que este módulo entrega para persistir — nunca tem campo de rua,
 * número, CEP ou nome, e nunca tem o CPF em texto puro. Ver `paraPayload()`.
 * Isso é o que a página "Como funciona" promete aos candidatos: nome nunca
 * é armazenado e ninguém no painel vê quem declarou cada apoio.
 *
 * O formulário sempre pede nome, CPF, CEP, bairro (da lista oficial), rua e
 * número — todos obrigatórios — e confere o CEP contra o bairro escolhido
 * via Correios antes de aceitar. Ver `validarIdentidade()` e
 * `resolverRegiaoDoApoio()`.
 */

import { bairrosDaArea, chaveBairro, type Bairro } from "@/data/areas-bairros";
import { buscarEnderecoPorCep, cepCompleto, type MotivoFalhaCep } from "@/lib/cep";
import { cpfValido, hashCpfLocal } from "@/lib/cpf";

/** O que o formulário coleta. Nenhum destes campos, exceto o hash do CPF, chega ao payload. */
export interface ApoioFormValues {
  nome: string;
  cpf: string;
  cep: string;
  bairro: string;
  rua: string;
  numero: string;
}

export type ValidarIdentidadeResultado = { ok: true } | { ok: false; erro: string };

/** Confere nome e CPF sem guardar nada — nome só precisa parecer um nome completo. */
export function validarIdentidade(
  valores: Pick<ApoioFormValues, "nome" | "cpf">,
): ValidarIdentidadeResultado {
  const nome = valores.nome.trim();
  if (!nome) {
    return { ok: false, erro: "Informe seu nome completo." };
  }
  if (nome.length < 5 || !nome.includes(" ")) {
    return { ok: false, erro: "Informe nome e sobrenome." };
  }
  if (!cpfValido(valores.cpf)) {
    return { ok: false, erro: "Esse CPF não é válido. Confira os números." };
  }
  return { ok: true };
}

/** Bairro já resolvido e conferido contra a área do link — pronto para virar payload. */
export interface RegiaoResolvida {
  areaSlug: string;
  bairro: string;
  bairroChave: string;
  subregiao: string | null;
}

export type ResolverRegiaoResultado =
  { ok: true; regiao: RegiaoResolvida } | { ok: false; erro: string };

/** O único formato aceito para persistência — sem nome, rua, número, CEP ou CPF em texto puro. */
export interface ApoioPayload {
  linkId: string;
  areaSlug: string;
  bairro: string;
  subregiao: string | null;
  cpfHash: string;
  declaradoEm: string;
}

function motivoCepEmPortugues(motivo: MotivoFalhaCep): string {
  switch (motivo) {
    case "cep_invalido":
      return "Esse CEP não parece completo. Confira os 8 números.";
    case "nao_encontrado":
      return "Não encontramos esse CEP nos Correios. Confira se digitou certo.";
    case "erro_rede":
      return "Não conseguimos consultar o CEP agora. Tente de novo em instantes.";
  }
}

/**
 * Resolve e confere a região de um apoio: bairro precisa vir da lista
 * oficial da área do link, e o CEP precisa bater com esse bairro nos
 * Correios — nunca contra um prefixo fixo (ver auditoria de 24/08/2026 em
 * data/geo-saoluis.ts, que achou só 1 prefixo certo em 13).
 */
export async function resolverRegiaoDoApoio(
  valores: Pick<ApoioFormValues, "cep" | "bairro" | "rua" | "numero">,
  areaSlugDoLink: string,
): Promise<ResolverRegiaoResultado> {
  if (!valores.bairro.trim()) {
    return { ok: false, erro: "Escolha o seu bairro." };
  }
  if (!valores.rua.trim()) {
    return { ok: false, erro: "Informe o nome da rua." };
  }
  if (!valores.numero.trim()) {
    return {
      ok: false,
      erro: "Informe o número (não guardamos esse dado, só confirmamos o endereço).",
    };
  }
  if (!cepCompleto(valores.cep)) {
    return { ok: false, erro: "Esse CEP não parece completo. Confira os 8 números." };
  }

  const bairros = bairrosDaArea(areaSlugDoLink);
  const escolhido: Bairro | undefined = bairros.find(
    (b) => b.chave === chaveBairro(valores.bairro),
  );
  if (!escolhido) {
    return { ok: false, erro: "Esse bairro não pertence a esta área. Escolha um da lista." };
  }

  const resultado = await buscarEnderecoPorCep(valores.cep);
  if (!resultado.ok) {
    return { ok: false, erro: motivoCepEmPortugues(resultado.motivo) };
  }

  const bairroDoCep = chaveBairro(resultado.endereco.bairro);
  if (bairroDoCep !== escolhido.chave) {
    return {
      ok: false,
      erro: `Esse CEP está registrado nos Correios como "${resultado.endereco.bairro}", não "${escolhido.nome}". Confira o CEP ou o bairro escolhido.`,
    };
  }

  return {
    ok: true,
    regiao: {
      areaSlug: areaSlugDoLink,
      bairro: escolhido.nome,
      bairroChave: escolhido.chave,
      subregiao: escolhido.subregiao,
    },
  };
}

/** Monta o payload persistível — sem nome, rua, número, CEP ou CPF em texto puro. */
export async function paraPayload(
  regiao: RegiaoResolvida,
  linkId: string,
  cpf: string,
): Promise<ApoioPayload> {
  return {
    linkId,
    areaSlug: regiao.areaSlug,
    bairro: regiao.bairro,
    subregiao: regiao.subregiao,
    cpfHash: await hashCpfLocal(cpf),
    declaradoEm: new Date().toISOString(),
  };
}

export type RegistrarApoioResultado = { ok: true } | { ok: false; erro: string };

/**
 * Ponto de troca para o Supabase: hoje só guarda em memória (perdido ao
 * recarregar a página) e a checagem de duplicidade só vale nesta aba.
 * Trocar por uma implementação que faz `supabase.from("apoios").insert(...)`
 * com uma constraint única em (area_slug, cpf_hash) — o formato de
 * `ApoioPayload` já é o formato de linha da tabela `apoios`.
 */
export interface ApoiosRepository {
  registrar(payload: ApoioPayload): Promise<RegistrarApoioResultado>;
}

class ApoiosRepositoryEmMemoria implements ApoiosRepository {
  private registros: ApoioPayload[] = [];

  async registrar(payload: ApoioPayload): Promise<RegistrarApoioResultado> {
    const duplicado = this.registros.some(
      (r) => r.areaSlug === payload.areaSlug && r.cpfHash === payload.cpfHash,
    );
    if (duplicado) {
      return { ok: false, erro: "Esse CPF já declarou apoio nesta campanha." };
    }
    this.registros.push(payload);
    return { ok: true };
  }
}

export const apoiosRepository: ApoiosRepository = new ApoiosRepositoryEmMemoria();
