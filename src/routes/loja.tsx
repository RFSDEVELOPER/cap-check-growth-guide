import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ShoppingBag } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ShopProductCard } from "@/components/site/ShopProductCard";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { storefrontQuery, useStorefront } from "@/lib/storefront";

export const Route = createFileRoute("/loja")({
  loader: ({ context }) => context.queryClient.ensureQueryData(storefrontQuery),
  head: () => ({
    meta: [
      { title: "Loja Cia Cap — produtos próprios" },
      { name: "description", content: "Loja Cia Cap — produtos próprios" },
      { property: "og:title", content: "Loja Cia Cap — produtos próprios" },
      { property: "og:description", content: "Loja Cia Cap — produtos próprios" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Loja,
});

function Loja() {
  const store = useStorefront();

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="container-site pb-20 pt-12 md:pt-16">
        <span className="eyebrow text-copper">Loja Cia Cap</span>
        <h1 className="mt-3 max-w-2xl text-4xl leading-tight md:text-6xl">
          Produtos que completam sua rotina
        </h1>
        <p className="mt-4 max-w-xl text-muted-foreground">
          Produtos da marca Cia Cap para a sua rotina de cuidados capilares.
        </p>

        <section className="mt-12">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-3xl">Produtos Cia Cap</h2>
              <p className="mt-1 text-muted-foreground">
                Compre aqui mesmo e pague com Pix, cartão ou boleto pelo Mercado Pago.
              </p>
            </div>
            <Button asChild variant="pill-outline">
              <Link to="/carrinho">
                <ShoppingBag /> Ver carrinho
              </Link>
            </Button>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {store.products.map((p) => (
              <ShopProductCard
                key={p.id}
                product={p}
                lowStockAlert={store.settings.lowStockAlert}
              />
            ))}
          </div>
        </section>

        <div className="mt-16 rounded-[2rem] bg-forest-glow p-8 text-forest-foreground md:flex md:items-center md:justify-between md:p-12">
          <div>
            <h2 className="text-3xl">Não sabe por onde começar?</h2>
            <p className="mt-2 text-forest-foreground/75">
              O questionário gratuito indica o plano e os produtos certos para você.
            </p>
          </div>
          <Button asChild variant="on-forest" size="xl" className="mt-6 md:mt-0">
            <Link to="/questionario">
              Fazer questionário <ArrowRight />
            </Link>
          </Button>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
