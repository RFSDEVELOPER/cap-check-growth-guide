import { createFileRoute } from "@tanstack/react-router";

import { buildSitemap, PUBLIC_PATHS, resolveOrigin } from "@/lib/seo";
import { publicClient } from "@/lib/store.server";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        let productPaths: string[] = [];
        try {
          const { data, error } = await publicClient()
            .from("products")
            .select("id")
            .eq("active", true)
            .gt("stock", 0)
            .order("sort_order")
            .order("name");
          if (error) throw error;
          productPaths = (data ?? []).map((product) => `/loja/${product.id}`);
        } catch (error) {
          console.error("Sitemap product read failed", error);
        }

        return new Response(
          buildSitemap(resolveOrigin(request.url, process.env["SITE_URL"]), [
            ...PUBLIC_PATHS,
            ...productPaths,
          ]),
          {
            headers: {
              "Content-Type": "application/xml; charset=utf-8",
              "Cache-Control": "public, max-age=3600",
            },
          },
        );
      },
    },
  },
});
