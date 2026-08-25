/**
 * Criação de campanha — regras de negócio e ponto de troca para o Supabase.
 *
 * Regra do produto: cada campanha pertence a exatamente um dos 10 Conselhos
 * Tutelares de São Luís (o `<select>` de área em criar-conta.tsx já é de
 * escolha única por isso). Um conselheiro que dispute em duas áreas precisa
 * de duas contas — evita misturar apoios de áreas diferentes num só painel.
 */

import { areaPorSlug } from "@/data/areas-bairros";

export interface ContaFormValues {
  nomeCampanha: string;
  email: string;
  areaSlug: string;
}

export interface ContaPayload {
  nomeCampanha: string;
  email: string;
  areaSlug: string;
  criadaEm: string;
}

export type ValidarContaResultado =
  { ok: true; payload: ContaPayload } | { ok: false; erro: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validarConta(valores: ContaFormValues): ValidarContaResultado {
  const nomeCampanha = valores.nomeCampanha.trim();
  const email = valores.email.trim();

  if (!nomeCampanha) {
    return { ok: false, erro: "Informe o nome da sua campanha." };
  }
  if (!EMAIL_RE.test(email)) {
    return { ok: false, erro: "Informe um e-mail válido." };
  }
  if (!areaPorSlug(valores.areaSlug)) {
    return { ok: false, erro: "Escolha o seu Conselho Tutelar." };
  }

  return {
    ok: true,
    payload: {
      nomeCampanha,
      email,
      areaSlug: valores.areaSlug,
      criadaEm: new Date().toISOString(),
    },
  };
}

export type CriarContaResultado = { ok: true } | { ok: false; erro: string };

/**
 * Ponto de troca para o Supabase: hoje só guarda em memória. Trocar por uma
 * implementação que cria o usuário (Supabase Auth) e a linha em `campanhas`
 * com este mesmo formato — `area_slug` fica fixo depois de criada a conta.
 */
export interface ContasRepository {
  criar(payload: ContaPayload): Promise<CriarContaResultado>;
}

class ContasRepositoryEmMemoria implements ContasRepository {
  private contas: ContaPayload[] = [];

  async criar(payload: ContaPayload): Promise<CriarContaResultado> {
    if (this.contas.some((c) => c.email === payload.email)) {
      return { ok: false, erro: "Já existe uma campanha com este e-mail." };
    }
    this.contas.push(payload);
    return { ok: true };
  }
}

export const contasRepository: ContasRepository = new ContasRepositoryEmMemoria();
