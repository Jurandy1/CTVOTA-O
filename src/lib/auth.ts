const SESSION_KEY = "passa5_demo_session";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 14;

export const DEMO_LOGIN = {
  email: "demo@passa5.app",
  password: "CtVota#2026",
} as const;

export function autenticar(email: string, senha: string): boolean {
  return (
    email.trim().toLowerCase() === DEMO_LOGIN.email &&
    senha === DEMO_LOGIN.password
  );
}

export function iniciarSessao() {
  const payload = JSON.stringify({ email: DEMO_LOGIN.email, at: Date.now() });
  localStorage.setItem(SESSION_KEY, payload);
  document.cookie = `${SESSION_KEY}=1; Path=/; SameSite=Lax; Max-Age=${COOKIE_MAX_AGE}`;
}

export function encerrarSessao() {
  localStorage.removeItem(SESSION_KEY);
  document.cookie = `${SESSION_KEY}=; Path=/; Max-Age=0`;
}

export function sessaoAtiva(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return localStorage.getItem(SESSION_KEY) != null;
  } catch {
    return false;
  }
}
