import { createFileRoute, Link, redirect, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { SiteLayout } from "@/components/passa5/site-chrome";
import { Panel } from "@/components/passa5/primitives";
import { Input } from "@/components/ui/input";
import { Label as UiLabel } from "@/components/ui/label";
import { autenticar, iniciarSessao, sessaoAtiva } from "@/lib/auth";

export const Route = createFileRoute("/entrar")({
  ssr: false,
  beforeLoad: () => {
    if (sessaoAtiva()) {
      throw redirect({ to: "/app/radar" });
    }
  },
  head: () => ({
    meta: [
      { title: "Entrar — Passa5" },
      {
        name: "description",
        content:
          "Acesse o painel da sua campanha no Passa5 para ver apoios declarados, equipe e referências históricas da sua área.",
      },
      { property: "og:title", content: "Entrar — Passa5" },
      {
        property: "og:description",
        content: "Acesso ao painel de campanha do Passa5.",
      },
    ],
  }),
  component: Entrar,
});

function Entrar() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState<string | null>(null);

  function enviar(e: FormEvent) {
    e.preventDefault();
    setErro(null);

    if (!autenticar(email, senha)) {
      setErro("E-mail ou senha inválidos.");
      return;
    }

    iniciarSessao();
    void navigate({ to: "/app/radar" });
  }

  return (
    <SiteLayout>
      <div className="mx-auto max-w-md px-4 py-12 md:py-16">
        <h1 className="text-[2rem] leading-tight font-semibold tracking-tight">
          Entrar
        </h1>
        <p className="mt-2 text-body text-muted-foreground">
          Use o e-mail e a senha do ambiente de demonstração para abrir o painel
          já preenchido.
        </p>

        <Panel className="mt-6">
          <form className="grid gap-4" onSubmit={enviar}>
            <div className="grid gap-1.5">
              <UiLabel htmlFor="email" className="text-label">
                E-mail
              </UiLabel>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                inputMode="email"
                placeholder="voce@exemplo.com"
                className="h-12"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="grid gap-1.5">
              <UiLabel htmlFor="senha" className="text-label">
                Senha
              </UiLabel>
              <Input
                id="senha"
                type="password"
                autoComplete="current-password"
                className="h-12"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                required
              />
            </div>
            {erro ? (
              <p role="alert" className="text-body text-destructive">
                {erro}
              </p>
            ) : null}
            <button
              type="submit"
              className="inline-flex h-12 items-center justify-center rounded-md bg-primary text-body font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Entrar
            </button>
          </form>
        </Panel>

        <p className="mt-4 text-body text-muted-foreground">
          Ainda não tem campanha?{" "}
          <Link to="/criar-conta" className="text-foreground underline">
            Criar campanha
          </Link>
        </p>
      </div>
    </SiteLayout>
  );
}
