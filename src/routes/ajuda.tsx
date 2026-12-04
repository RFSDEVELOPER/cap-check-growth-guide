import { createFileRoute, Link } from "@tanstack/react-router";

import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FAQ_GROUPS } from "@/lib/faq";

const TITLE = "Ajuda — Cia Cap";
const DESCRIPTION =
  "Respostas para as dúvidas mais comuns. Não encontrou o que procura? Fale com a gente.";

export const Route = createFileRoute("/ajuda")({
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
  component: Ajuda,
});

function Ajuda() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="container-site pb-20 pt-12 md:pt-16">
        <h1 className="text-4xl leading-tight md:text-6xl">Ajuda</h1>
        <p className="mt-6 max-w-2xl leading-relaxed text-muted-foreground">
          Respostas para as dúvidas mais comuns. Não encontrou o que procura?{" "}
          <Link
            to="/contato"
            className="text-foreground underline underline-offset-4 hover:text-copper"
          >
            Fale com a gente.
          </Link>
        </p>
        <div className="mt-14 max-w-3xl space-y-12">
          {FAQ_GROUPS.map((group) => (
            <section key={group.title} aria-label={group.title}>
              <h2 className="eyebrow text-copper">{group.title}</h2>
              <Accordion type="single" collapsible className="mt-4">
                {group.questions.map((question) => (
                  <AccordionItem key={question.q} value={question.q}>
                    <AccordionTrigger className="py-5 text-left font-display text-lg font-normal hover:no-underline">
                      {question.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-base leading-relaxed text-muted-foreground">
                      {question.a}
                      {"source" in question && (
                        <>
                          {" "}
                          <Link
                            to={question.source}
                            className="text-foreground underline underline-offset-4 hover:text-copper"
                          >
                            {question.sourceLabel}
                          </Link>
                          .
                        </>
                      )}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </section>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
