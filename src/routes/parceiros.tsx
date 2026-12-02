import { createFileRoute } from "@tanstack/react-router";
import { Info } from "lucide-react";
import { useState } from "react";

import { ProductCard } from "@/components/site/ProductCard";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { CATEGORY_LABEL, type ProductCategory } from "@/lib/catalog";
import { storefrontQuery, useStorefront } from "@/lib/storefront";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/parceiros")({
  loader: ({ context }) => context.queryClient.ensureQueryData(storefrontQuery),
  head: () => ({
    meta: [
      { title: "Lojas parceiras — Cia Cap" },
      {
        name: "description",
        content: "Indicações de lojas parceiras para complementar seus cuidados capilares.",
      },
      { property: "og:title", content: "Lojas parceiras — Cia Cap" },
      {
        property: "og:description",
        content: "Indicações de lojas parceiras para complementar seus cuidados capilares.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Parceiros,
});

type Filter = "todos" | ProductCategory;

function Parceiros() {
  const store = useStorefront();
  const withLink = store.affiliates.filter((p) => !!p.url && p.url.trim() !== "#");
  const [filter, setFilter] = useState<Filter>("todos");
  const filters: Filter[] = ["todos", ...(Object.keys(CATEGORY_LABEL) as ProductCategory[])];
  const list = filter === "todos" ? withLink : withLink.filter((p) => p.category === filter);

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="container-site pb-20 pt-12 md:pt-16">
        <h1 className="max-w-2xl text-4xl leading-tight md:text-6xl">Lojas parceiras</h1>
        <p className="mt-4 max-w-xl text-muted-foreground">
          Indicações de lojas parceiras para complementar seus cuidados. Ao comprar, você finaliza o
          pedido na loja parceira, que cuida do pagamento e da entrega.
        </p>

        <div className="mt-8 flex gap-3 rounded-2xl bg-secondary/70 p-5 text-sm text-muted-foreground">
          <Info className="size-5 shrink-0 text-primary" />
          <p>
            A Cia Cap recebe comissão de algumas compras feitas por estes links, sem custo extra
            para você.
          </p>
        </div>

        {withLink.length === 0 ? (
          <p className="mt-10 text-muted-foreground">Indicações aparecem aqui em breve.</p>
        ) : (
          <>
            <div className="-mx-5 mt-8 flex gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:px-0">
              {filters.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  className={cn(
                    "shrink-0 rounded-full border px-4 py-2 text-sm transition-colors",
                    filter === f
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card hover:bg-secondary",
                  )}
                >
                  {f === "todos" ? "Todos" : CATEGORY_LABEL[f]}
                </button>
              ))}
            </div>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
