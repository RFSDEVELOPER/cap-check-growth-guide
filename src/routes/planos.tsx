import { createFileRoute, Link } from "@tanstack/react-router";

import { PlanCard } from "@/components/site/PlanCard";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { storefrontQuery, useStorefront } from "@/lib/storefront";

const TITLE = "Planos de assinatura — Cia Cap";
const DESCRIPTION =
  "Compare os planos de assinatura da Cia Cap: itens, cobrança mensal e cancelamento pela sua conta.";

export const Route = createFileRoute("/planos")({
  loader: ({ context }) => context.queryClient.ensureQueryData(storefrontQuery),
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Planos,
});

function Planos() {
  const { plans } = useStorefront();

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="container-site pb-20 pt-12 md:pt-16">
        <h1 className="max-w-2xl text-4xl leading-tight md:text-6xl">Planos de assinatura</h1>

        {plans.length === 0 ? (
          <p className="mt-10 text-muted-foreground">Planos indisponíveis no momento.</p>
        ) : (
          <>
            <div className="mt-12 grid gap-6 md:grid-cols-3 md:items-stretch">
              {plans.map((p) => (
                <PlanCard key={p.id} plan={p} />
              ))}
            </div>
            <p className="mt-8 text-center text-sm text-muted-foreground">
              Cobrança mensal. Cancele quando quiser pela sua conta.
            </p>
            <p className="mt-3 text-center text-sm">
              <Link to="/questionario" className="underline underline-offset-4 hover:text-copper">
                Não sabe qual escolher? Responda ao questionário
              </Link>
            </p>
          </>
        )}

        <section className="mx-auto mt-20 max-w-3xl">
          <h2 className="text-3xl md:text-4xl">Perguntas sobre assinatura</h2>
          <Accordion type="single" collapsible className="mt-6">
            <AccordionItem value="cobranca">
              <AccordionTrigger>Como funciona a cobrança?</AccordionTrigger>
              <AccordionContent>
                A assinatura é cobrada todo mês no meio de pagamento escolhido no Mercado Pago, pelo
                valor mostrado na contratação, até você cancelar.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="cancelar">
              <AccordionTrigger>Posso cancelar quando quiser?</AccordionTrigger>
              <AccordionContent>
                Sim. Os planos não têm fidelidade. Você cancela em Minha conta e as próximas
                cobranças são interrompidas.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="proxima">
              <AccordionTrigger>Quando é a próxima cobrança?</AccordionTrigger>
              <AccordionContent>
                A data aparece em Minha conta, na seção Minha assinatura.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="mes-pago">
              <AccordionTrigger>O que acontece com o mês já pago?</AccordionTrigger>
              <AccordionContent>
                O período já pago não é reembolsado automaticamente. Veja as regras em{" "}
                <Link to="/trocas" className="underline underline-offset-4">
                  Trocas e devoluções
                </Link>
                .
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
