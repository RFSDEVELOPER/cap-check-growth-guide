import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ShoppingBag } from "lucide-react";
import { toast } from "sonner";

import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart";
import {
  CATEGORY_LABEL,
  effectivePrice,
  formatPrice,
  hasActivePromo,
  MAX_QTY_PER_ITEM,
} from "@/lib/catalog";
import { storefrontQuery } from "@/lib/storefront";

const SITE = "https://cia-cap.lovable.app";

export const Route = createFileRoute("/loja_/$slug")({
  loader: async ({ context, params }) => {
    const store = await context.queryClient.ensureQueryData(storefrontQuery);
    const product = store.products.find((p) => p.id === params.slug);
    if (!product) throw notFound();
    return { name: product.name, description: product.description, image: product.image };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Produto não encontrado — Cia Cap" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const title = `${loaderData.name} — Loja Cia Cap`;
    const url = `${SITE}/loja/${params.slug}`;
    const image = loaderData.image.startsWith("https://") ? loaderData.image : null;
    return {
      meta: [
        { title },
        { name: "description", content: loaderData.description },
        { property: "og:title", content: title },
        { property: "og:description", content: loaderData.description },
        { property: "og:type", content: "product" },
        { property: "og:url", content: url },
        { name: "twitter:card", content: "summary_large_image" },
        ...(image
          ? [
              { property: "og:image", content: image },
              { name: "twitter:image", content: image },
            ]
          : []),
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: ProductPage,
  notFoundComponent: ProductNotFound,
  errorComponent: ProductNotFound,
});

function ProductNotFound() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="container-site py-24 text-center">
        <h1 className="text-4xl">Produto não encontrado</h1>
        <Button asChild variant="pill-outline" className="mt-8">
          <Link to="/loja">
            <ArrowLeft /> Voltar para a loja
          </Link>
        </Button>
      </main>
      <SiteFooter />
    </div>
  );
}

function ProductPage() {
  const { slug } = Route.useParams();
  const store = useSuspenseQuery(storefrontQuery).data;
  const product = store.products.find((p) => p.id === slug);
  const cart = useCart();
  const navigate = useNavigate();
  if (!product) return <ProductNotFound />;

  const promo = hasActivePromo(product);
  const soldOut = product.stock <= 0;
  const inCart = cart.lines.find((l) => l.id === product.id)?.qty ?? 0;
  const atLimit = inCart >= product.stock || inCart >= MAX_QTY_PER_ITEM;
  const hasWeight = (product.weightKg ?? 0) > 0;
  const hasSize =
    (product.heightCm ?? 0) > 0 && (product.widthCm ?? 0) > 0 && (product.lengthCm ?? 0) > 0;

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="container-site pb-20 pt-10 md:pt-14">
        <Link
          to="/loja"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" /> Voltar para a loja
        </Link>
        <div className="mt-8 grid gap-10 md:grid-cols-2">
          <div className="aspect-square overflow-hidden rounded-3xl bg-sage">
            <img
              src={product.image}
              alt={product.name}
              width={816}
              height={816}
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <span className="eyebrow text-copper">{CATEGORY_LABEL[product.category]}</span>
            <h1 className="mt-3 text-4xl leading-tight md:text-5xl">{product.name}</h1>
            {product.description && (
              <p className="mt-4 leading-relaxed text-muted-foreground">{product.description}</p>
            )}
            <div className="mt-6 flex items-baseline gap-3">
              <p className="font-display text-4xl tracking-tight">
                {formatPrice(effectivePrice(product))}
              </p>
              {promo && <s className="text-muted-foreground">{formatPrice(product.price)}</s>}
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              {soldOut ? "Esgotado" : `Entrega em até ${product.deliveryDays} dias`}
            </p>
            <Button
              variant="pill"
              className="mt-6 h-12 w-full md:w-auto md:px-10"
              disabled={soldOut || atLimit}
              onClick={() => {
                cart.add(product.id);
                toast.success(`${product.name} no carrinho`, {
                  action: { label: "Ver carrinho", onClick: () => navigate({ to: "/carrinho" }) },
                });
              }}
            >
              <ShoppingBag />{" "}
              {soldOut ? "Esgotado" : atLimit ? "Limite atingido" : "Adicionar ao carrinho"}
            </Button>
            {(hasWeight || hasSize) && (
              <dl className="mt-8 space-y-2 border-t border-border pt-6 text-sm">
                {hasWeight && (
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Peso</dt>
                    <dd>{product.weightKg} kg</dd>
                  </div>
                )}
                {hasSize && (
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Medidas</dt>
                    <dd>
                      {product.heightCm} × {product.widthCm} × {product.lengthCm} cm
                    </dd>
                  </div>
                )}
              </dl>
            )}
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
