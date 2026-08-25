import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHeader } from "@/components/passa5/site-chrome";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { TransparencyNotice } from "@/components/passa5/primitives";
import { CASO_INIDONEO_2023 } from "@/data/historico-2023";

export const Route = createFileRoute("/duvidas")({
  head: () => ({
    meta: [
      { title: "Dúvidas frequentes — ContaVotos" },
      {
        name: "description",
        content:
          "O que o ContaVotos mede, o que não mede, como tratamos CPF e nome do eleitor e por que a estimativa aparece como faixa.",
      },
      { property: "og:title", content: "Dúvidas frequentes — ContaVotos" },
      {
        property: "og:description",
        content:
          "Respostas diretas sobre medição de apoios declarados, privacidade e limites da estimativa.",
      },
    ],
  }),
  component: Duvidas,
});

const FAQ = [
  {
    q: "O ContaVotos é pesquisa eleitoral?",
    a: "Não. O ContaVotos registra apoios declarados voluntariamente por pessoas que acessaram os links da sua campanha. Não é pesquisa eleitoral registrada, não representa a apuração oficial e não garante o comportamento de ninguém no dia da escolha.",
  },
  {
    q: "A campanha vê quem declarou apoio?",
    a: "Não. A campanha vê apenas números agregados: total por período, por link e por região. Nome, CPF e qualquer dado identificável não são exibidos.",
  },
  {
    q: "Por que pedem CPF?",
    a: "O CPF serve exclusivamente para evitar que a mesma pessoa seja contada mais de uma vez. O valor bruto não é armazenado e nunca é mostrado à campanha.",
  },
  {
    q: "Preciso informar meu nome?",
    a: "Não. O nome é opcional e não fica guardado na base de apoios.",
  },
  {
    q: "Por que a estimativa aparece como faixa?",
    a: "Porque uma amostra voluntária não é estatisticamente representativa do eleitorado. Mostramos mínimo, máximo, tamanho da amostra e a qualidade dela — e nunca uma chance de eleição.",
  },
  {
    q: "De onde vêm as referências de 2023?",
    a: "Da Resolução nº 115/CMDCA/2023, publicada no Diário Oficial de São Luís, Edição nº 494/XLIII, de 25/10/2023. Os números não são editados sem validação da fonte.",
  },
];

function Duvidas() {
  return (
    <SiteLayout>
      <PageHeader eyebrow="Dúvidas" titulo="Perguntas frequentes" />

      <div className="mx-auto max-w-3xl px-4 pb-16">
        <Accordion type="single" collapsible className="panel divide-y divide-border">
          {FAQ.map((f) => (
            <AccordionItem key={f.q} value={f.q} className="border-b-0 px-4">
              <AccordionTrigger className="py-4 text-left text-body font-medium hover:no-underline">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-body text-muted-foreground">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="panel mt-6 border-l-2 border-l-warning p-4">
          <h2 className="text-body font-semibold">Aviso sobre requisitos</h2>
          <p className="mt-2 text-body text-muted-foreground">
            {CASO_INIDONEO_2023.aviso}
          </p>
        </div>

        <TransparencyNotice className="mt-6" />
      </div>
    </SiteLayout>
  );
}
