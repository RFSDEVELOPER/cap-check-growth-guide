import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/avaliacao")({
  server: {
    handlers: {
      GET: ({ request }) =>
        new Response(null, {
          status: 301,
          headers: { Location: `/questionario${new URL(request.url).search}` },
        }),
    },
  },
  beforeLoad: ({ location }) => {
    throw redirect({
      href: `/questionario${location.searchStr}${location.hash ? `#${location.hash}` : ""}`,
      statusCode: 301,
    });
  },
});
