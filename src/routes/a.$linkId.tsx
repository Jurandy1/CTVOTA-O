import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, useState, type FormEvent } from "react";
import { Loader2 } from "lucide-react";
import { DemoBadge, TransparencyNotice } from "@/components/passa5/primitives";
import { Input } from "@/components/ui/input";
import { Label as UiLabel } from "@/components/ui/label";
import { FRAUD_CONFIG } from "@/config/passa5";
import { bairrosDaArea, subregioesDaArea } from "@/data/areas-bairros";
import { DEMO_CAMPANHA, DEMO_MODE, origemDoLink } from "@/data/demo-campanha";
import {
  apoiosRepository,
  paraPayload,
  resolverRegiaoDoApoio,
  validarIdentidade,
  type RegiaoResolvida,
} from "@/lib/apoio";
import { formatarCpf } from "@/lib/cpf";

export const Route = createFileRoute("/a/$linkId")({
  head: () => ({
    meta: [
      { title: "Declarar apoio — Passa5" },
      {
        name: "description",
        content: "Declare seu apoio a um candidato a Conselheiro Tutelar de São Luís/MA.",
      },
    ],
  }),
  component: PaginaDeApoio,
});

type Etapa = "formulario" | "enviando" | "sucesso";

function PaginaDeApoio() {
  const { linkId } = Route.useParams();
  const origemLink = origemDoLink(linkId);

  // Em produção o link também define a área — hoje só existe a campanha de
  // demonstração, então a área vem direto dela. Quando o Supabase entrar,
  // isso passa a ser `linkId -> campanha -> area_slug`.
  const areaSlug = DEMO_CAMPANHA.area_slug;
  const areaNome = DEMO_CAMPANHA.area;

  if (!origemLink) {
    return <LinkInvalido />;
  }

  return (
    <FormularioDeApoio
      linkId={linkId}
      origemLink={origemLink}
      areaSlug={areaSlug}
      areaNome={areaNome}
    />
  );
}

function LinkInvalido() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-surface px-4">
      <div className="max-w-sm text-center">
        <h1 className="text-section font-semibold">Link inválido</h1>
        <p className="mt-2 text-body text-muted-foreground">
          Esse link de apoio não existe mais ou foi digitado errado. Peça um link novo para quem te
          enviou.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex min-h-11 items-center justify-center rounded-md bg-foreground px-4 text-body font-medium text-background"
        >
          Ir para o Passa5
        </Link>
      </div>
    </div>
  );
}

function FormularioDeApoio({
  linkId,
  origemLink,
  areaSlug,
  areaNome,
}: {
  linkId: string;
  origemLink: NonNullable<ReturnType<typeof origemDoLink>>;
  areaSlug: string;
  areaNome: string;
}) {
  const [nome, setNome] = useState("");
  const [cpf, setCpf] = useState("");
  const [cep, setCep] = useState("");
  const [bairro, setBairro] = useState("");
  const [rua, setRua] = useState("");
  const [numero, setNumero] = useState("");
  const [etapa, setEtapa] = useState<Etapa>("formulario");
  const [erro, setErro] = useState<string | null>(null);
  const [resultado, setResultado] = useState<RegiaoResolvida | null>(null);
  const abertoEm = useRef(Date.now());

  const subregioes = subregioesDaArea(areaSlug);
  const bairros = bairrosDaArea(areaSlug);
  const bairrosAgrupados = subregioes.length
    ? subregioes.map((sub) => ({
        subregiao: sub,
        bairros: bairros.filter((b) => b.subregiao === sub),
      }))
    : [{ subregiao: null, bairros }];

  async function enviar(e: FormEvent) {
    e.preventDefault();
    setErro(null);

    const segundosNaTela = (Date.now() - abertoEm.current) / 1000;
    if (segundosNaTela < FRAUD_CONFIG.min_form_seconds) {
      setErro(
        "Espera só mais um instante e envia de novo — isso ajuda a evitar envios automáticos.",
      );
      return;
    }

    const identidade = validarIdentidade({ nome, cpf });
    if (!identidade.ok) {
      setErro(identidade.erro);
      return;
    }

    setEtapa("enviando");
    const resolvido = await resolverRegiaoDoApoio({ cep, bairro, rua, numero }, areaSlug);
    if (!resolvido.ok) {
      setErro(resolvido.erro);
      setEtapa("formulario");
      return;
    }

    const payload = await paraPayload(resolvido.regiao, linkId, cpf);
    const registrado = await apoiosRepository.registrar(payload);
    if (!registrado.ok) {
      setErro(registrado.erro);
      setEtapa("formulario");
      return;
    }

    setResultado(resolvido.regiao);
    setEtapa("sucesso");
  }

  if (etapa === "sucesso" && resultado) {
    return <Confirmacao regiao={resultado} />;
  }

  return (
    <div className="mx-auto flex min-h-screen max-w-md flex-col px-4 py-10">
      <div className="flex items-center justify-between gap-2">
        <span className="metric text-body font-semibold">Passa5</span>
        {DEMO_MODE ? <DemoBadge>Prévia · Supabase ainda não conectado</DemoBadge> : null}
      </div>

      <div className="mt-6">
        <h1 className="text-[1.6rem] leading-tight font-semibold">
          Declare seu apoio ao Conselho Tutelar {areaNome}
        </h1>
        <p className="mt-2 text-body text-muted-foreground">
          {origemLink.tipo === "integrante"
            ? `Você está apoiando pelo link de ${origemLink.nome}.`
            : "Você está usando o link público desta campanha."}{" "}
          Pedimos nome e CPF só para evitar apoio duplicado — nenhum dos dois aparece para o
          candidato, e o CPF nunca é guardado, só um código feito a partir dele.
        </p>
      </div>

      <form onSubmit={enviar} className="mt-6 grid gap-5">
        <div className="grid gap-1.5">
          <UiLabel htmlFor="nome" className="text-label">
            Nome completo
          </UiLabel>
          <Input
            id="nome"
            autoComplete="name"
            className="h-12"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            required
          />
        </div>

        <div className="grid gap-1.5">
          <UiLabel htmlFor="cpf" className="text-label">
            CPF
          </UiLabel>
          <Input
            id="cpf"
            inputMode="numeric"
            autoComplete="off"
            placeholder="000.000.000-00"
            maxLength={14}
            className="h-12"
            value={cpf}
            onChange={(e) => setCpf(formatarCpf(e.target.value))}
            required
          />
        </div>

        <div className="grid gap-1.5">
          <UiLabel htmlFor="cep" className="text-label">
            CEP
          </UiLabel>
          <Input
            id="cep"
            inputMode="numeric"
            autoComplete="postal-code"
            placeholder="65000-000"
            className="h-12"
            value={cep}
            onChange={(e) => setCep(e.target.value)}
            required
          />
        </div>

        <div className="grid gap-1.5">
          <UiLabel htmlFor="bairro" className="text-label">
            Bairro
          </UiLabel>
          <select
            id="bairro"
            className="h-12 rounded-md border border-input bg-background px-3 text-body"
            value={bairro}
            onChange={(e) => setBairro(e.target.value)}
            required
          >
            <option value="" disabled>
              Selecione seu bairro
            </option>
            {bairrosAgrupados.map((grupo) =>
              grupo.subregiao ? (
                <optgroup key={grupo.subregiao} label={grupo.subregiao}>
                  {grupo.bairros.map((b) => (
                    <option key={b.chave} value={b.nome}>
                      {b.nome}
                    </option>
                  ))}
                </optgroup>
              ) : (
                grupo.bairros.map((b) => (
                  <option key={b.chave} value={b.nome}>
                    {b.nome}
                  </option>
                ))
              ),
            )}
          </select>
        </div>

        <div className="grid grid-cols-[1fr_7rem] gap-3">
          <div className="grid gap-1.5">
            <UiLabel htmlFor="rua" className="text-label">
              Rua
            </UiLabel>
            <Input
              id="rua"
              autoComplete="address-line1"
              className="h-12"
              value={rua}
              onChange={(e) => setRua(e.target.value)}
              required
            />
          </div>
          <div className="grid gap-1.5">
            <UiLabel htmlFor="numero" className="text-label">
              Número
            </UiLabel>
            <Input
              id="numero"
              inputMode="numeric"
              className="h-12"
              value={numero}
              onChange={(e) => setNumero(e.target.value)}
              required
            />
          </div>
        </div>
        <p className="-mt-2 text-micro text-muted-foreground">
          CEP e bairro precisam bater com os Correios. Rua e número só confirmam o endereço no seu
          aparelho — nenhum dos dois é salvo.
        </p>

        {erro ? (
          <p role="alert" className="text-body text-destructive">
            {erro}
          </p>
        ) : null}

        <button
          type="submit"
          disabled={etapa === "enviando"}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-foreground px-4 text-body font-medium text-background disabled:opacity-60"
        >
          {etapa === "enviando" ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden />
              Enviando…
            </>
          ) : (
            "Declarar apoio"
          )}
        </button>
      </form>

      <TransparencyNotice className="mt-8" />
    </div>
  );
}

function Confirmacao({ regiao }: { regiao: RegiaoResolvida }) {
  return (
    <div className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center px-4 py-10 text-center">
      <span className="metric text-body font-semibold">Passa5</span>
      <h1 className="mt-6 text-[1.6rem] leading-tight font-semibold">Apoio declarado</h1>
      <p className="mt-2 max-w-prose text-body text-muted-foreground">
        Obrigado! Registramos seu apoio em <strong>{regiao.bairro}</strong>
        {regiao.subregiao ? ` (${regiao.subregiao})` : ""}.
      </p>
      {DEMO_MODE ? (
        <p className="mt-6 max-w-prose text-micro text-muted-foreground">
          Estrutura pronta para o Supabase — este envio ficou só nesta aba (recarregar a página
          apaga) até o backend ser conectado.
        </p>
      ) : null}
    </div>
  );
}
