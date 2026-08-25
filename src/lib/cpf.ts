/**
 * Validação e "impressão digital" de CPF — nunca o número em si.
 *
 * SEGURANÇA: `hashCpfLocal` roda no navegador e serve só para a estrutura
 * de demonstração (comparar duplicidade dentro desta aba). Ela NÃO é segura
 * sozinha: o CPF tem só ~10⁹ combinações possíveis, então qualquer hash
 * calculado com uma chave que também viaja no código do navegador pode ser
 * quebrado por força bruta. Quando o Supabase entrar, o CPF precisa ser
 * enviado por HTTPS para uma function/RPC do backend que aplica um "pepper"
 * mantido só no servidor e devolve apenas o hash — o número bruto nunca
 * deve ser gravado em log ou em tabela.
 */

export function normalizarCpf(cpfBruto: string): string {
  return cpfBruto.replace(/\D/g, "").slice(0, 11);
}

/** Formata enquanto a pessoa digita: 000.000.000-00. Usar no onChange do campo. */
export function formatarCpf(valorDigitado: string): string {
  const d = normalizarCpf(valorDigitado);
  let formatado = d.slice(0, 3);
  if (d.length > 3) formatado += `.${d.slice(3, 6)}`;
  if (d.length > 6) formatado += `.${d.slice(6, 9)}`;
  if (d.length > 9) formatado += `-${d.slice(9, 11)}`;
  return formatado;
}

/** Confere os dígitos verificadores e rejeita sequências óbvias (000..., 111..., etc). */
export function cpfValido(cpfBruto: string): boolean {
  const cpf = normalizarCpf(cpfBruto);
  if (cpf.length !== 11) return false;
  if (/^(\d)\1{10}$/.test(cpf)) return false;

  const digitos = cpf.split("").map(Number);

  const dv1 = calcularDigitoVerificador(digitos.slice(0, 9), 10);
  if (dv1 !== digitos[9]) return false;

  const dv2 = calcularDigitoVerificador(digitos.slice(0, 10), 11);
  if (dv2 !== digitos[10]) return false;

  return true;
}

function calcularDigitoVerificador(base: number[], pesoInicial: number): number {
  const soma = base.reduce((acc, d, i) => acc + d * (pesoInicial - i), 0);
  const resto = soma % 11;
  return resto < 2 ? 0 : 11 - resto;
}

/** Placeholder local — ver aviso de segurança no topo do arquivo. */
export async function hashCpfLocal(cpfBruto: string): Promise<string> {
  const cpf = normalizarCpf(cpfBruto);
  const bytes = new TextEncoder().encode(`passa5-demo-pepper:${cpf}`);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}
