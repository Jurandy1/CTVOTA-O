import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Loader2 } from "lucide-react";
import { SiteLayout } from "@/components/passa5/site-chrome";
import { Panel, PendingBadge } from "@/components/passa5/primitives";
import { Input } from "@/components/ui/input";
import { Label as UiLabel } from "@/components/ui/label";
import { AREAS_CONSELHOS, totalBairrosPorArea } from "@/data/areas-bairros";
import { TRIAL } from "@/config/passa5";
import { contasRepository, validarConta } from "@/lib/conta";

export const Route = createFileRoute("/criar-conta")({
  head: () => ({
    meta: [
      { title: "Criar campanha — Passa5" },
      {
        name: "description",
        content:
          "Crie sua campanha no Passa5, escolha sua área em São Luís/MA e comece o teste de 14 dias sem cartão.",
      },
      { property: "og:title", content: "Criar campanha — Passa5" },
      {
        property: "og:description",
        content: "Cadastro de campanha para candidatos a Conselheiro Tutelar de São Luís/MA.",
      },
    ],
  }),
  component: CriarConta,
});

function CriarConta() {
  const [nomeCampanha, setNomeCampanha] = useState("");
  const [email, setEmail] = useState("");
  const [areaSlug, setAreaSlug] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [criada, setCriada] = useState(false);

  async function enviar(e: FormEvent) {
    e.preventDefault();
    setErro(null);

    const validado = validarConta({ nomeCampanha, email, areaSlug });
    if (!validado.ok) {
      setErro(validado.erro);
      return;
    }

    setEnviando(true);
    const resultado = await contasRepository.criar(validado.payload);
    setEnviando(false);

    if (!resultado.ok) {
      setErro(resultado.erro);
      return;
    }
    setCriada(true);
  }

  return (
    <SiteLayout>
      <div className="mx-auto max-w-md px-4 py-12 md:py-16">
        <h1 className="text-[2rem] leading-tight font-semibold tracking-tight">Criar campanha</h1>
        <p className="mt-2 text-body text-muted-foreground">
          {TRIAL.dias} dias de teste, sem cartão.
        </p>

        <Panel className="mt-6">
          {criada ? (
            <div className="grid gap-2">
              <h2 className="text-section font-semibold">Campanha criada</h2>
              <p className="text-body text-muted-foreground">
                {nomeCampanha} — {AREAS_CONSELHOS.find((a) => a.slug === areaSlug)?.area}. Sua área
                fica fixa a partir de agora: todo o painel, o mapa e os links de apoio vão usar só
                os bairros deste Conselho Tutelar.
              </p>
              <div className="mt-2">
                <PendingBadge>
                  Cadastro pronto para o Supabase — ainda guardado só nesta aba
                </PendingBadge>
              </div>
            </div>
          ) : (
            <>
              <form className="grid gap-4" onSubmit={enviar}>
                <div className="grid gap-1.5">
                  <UiLabel htmlFor="nome" className="text-label">
                    Seu nome de campanha
                  </UiLabel>
                  <Input
                    id="nome"
                    className="h-12"
                    value={nomeCampanha}
                    onChange={(e) => setNomeCampanha(e.target.value)}
                    required
                  />
                </div>
                <div className="grid gap-1.5">
                  <UiLabel htmlFor="email" className="text-label">
                    E-mail
                  </UiLabel>
                  <Input
                    id="email"
                    type="email"
                    inputMode="email"
                    className="h-12"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="grid gap-1.5">
                  <UiLabel htmlFor="area" className="text-label">
                    Área eleitoral
                  </UiLabel>
                  <select
                    id="area"
                    className="h-12 rounded-md border border-input bg-background px-3 text-body"
                    value={areaSlug}
                    onChange={(e) => setAreaSlug(e.target.value)}
                    required
                  >
                    <option value="" disabled>
                      Selecione sua área
                    </option>
                    {AREAS_CONSELHOS.map((a) => (
                      <option key={a.slug} value={a.slug}>
                        {a.area} · {totalBairrosPorArea()[a.slug] ?? 0} bairros
                      </option>
                    ))}
                  </select>
                  <p className="text-micro text-muted-foreground">
                    São os 10 Conselhos Tutelares de São Luís (Lei Municipal nº 5.961/2015, Anexo
                    II). Escolha só um — a área define os bairros da sua abrangência e não pode ser
                    trocada depois de criada a campanha.
                  </p>
                </div>

                {erro ? (
                  <p role="alert" className="text-body text-destructive">
                    {erro}
                  </p>
                ) : null}

                <button
                  type="submit"
                  disabled={enviando}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-primary text-body font-medium text-primary-foreground disabled:opacity-60"
                >
                  {enviando ? (
                    <>
                      <Loader2 className="size-4 animate-spin" aria-hidden />
                      Criando…
                    </>
                  ) : (
                    "Criar campanha"
                  )}
                </button>
              </form>
              <div className="mt-4">
                <PendingBadge>
                  Cadastro pronto para o Supabase — ainda guardado só nesta aba
                </PendingBadge>
              </div>
            </>
          )}
        </Panel>

        <p className="mt-4 text-body text-muted-foreground">
          Já tem conta?{" "}
          <Link to="/entrar" className="text-foreground underline">
            Entrar
          </Link>
        </p>
      </div>
    </SiteLayout>
  );
}
