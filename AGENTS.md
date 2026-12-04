<!-- LOVABLE:BEGIN -->

> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.

<!-- LOVABLE:END -->

## Project rules

- Plans, store products (price, promo, stock, delivery days), affiliate links, coupons and shipping settings live in the database and are edited in the admin area (`/admin`); public pages read them through `getStorefront` (`src/lib/store.functions.ts`). `src/lib/catalog.ts` keeps shared types, price rules and quiz scoring.
- Admin access is the `admin` role in `user_roles`, checked with `has_role` in row security and in admin server functions; admin pages read and write through the browser client so row security is the guard.
- Admin invitations and revocations go through `admin-users.functions.ts` after `assertAdmin`; only the service role writes `user_roles`, confirmation activates invited admins, and the atomic `revoke_admin` database function protects the last administrator.
- Stock is lowered and coupon use counted only by `finalize_paid_order`, called by server code once Mercado Pago confirms payment, so each order is applied exactly once.
- Product photos live in the private `product-images` bucket; storefront and admin pages show signed links, because public buckets are blocked in this workspace.
- Affiliate links use `rel="sponsored"` and the site shows an affiliate disclosure, required for transparent affiliate sales.
- Payments go through Mercado Pago's REST API from `src/lib/payments.functions.ts` (Checkout Pro for the cart, preapproval for monthly plans); totals are rebuilt server-side by `buildOrder` in `src/lib/checkout.ts` so the browser never sets prices.
- `orders` and `subscriptions` are read-only for patients; only server code (after auth) and the `/api/public/mercadopago/webhook` route write them, and the webhook re-reads every update from Mercado Pago instead of trusting the notification body.
- Auth state is subscribed once in `AuthProvider` (`src/lib/auth.tsx`); the cart lives in `CartProvider` (`src/lib/cart.tsx`, localStorage) so it survives sign-in.
- Home and questionnaire use PlanCard's productCopy presentation to avoid rendering legacy medical plan descriptions; this does not change database-managed billing or plan contents.
- Gateway and shipping credentials are saved from `/admin/configuracoes` into `integration_secrets` (AES-GCM with `SETTINGS_ENCRYPTION_KEY`, service-role only) via `src/lib/credentials.server.ts`; the browser only gets the last 4 characters, so secret values never leave the server.
- Shipping by CEP quotes Correios and Jadlog through Melhor Envio (`src/lib/shipping.server.ts`); checkout re-quotes with the profile CEP so the browser never sets the freight price, and falls back to the fixed fee when no token is set.

- Imported archives are merged by semantic changes only; retain target dependencies and generated integrations to preserve the managed runtime and existing accounts.
- Refund stock restoration uses recorded actual deductions and is idempotent; legacy orders without deductions require manual reconciliation to avoid inventing stock.
- Payment retries use stored server-priced orders for at most 24 hours and verify payment and stock first; subscription replacement cancels pending provider agreements before creating another to avoid duplicate charges.
- Define only the Cloud public URL and publishable key for both browser env access forms in Vite, with managed public defaults; this prevents missing build-time configuration from blanking the app without exposing server secrets or changing generated clients.

- Keep the questionnaire at `/questionario` and retain `/avaliacao` as a permanent redirect with its original query string; legacy shared links must keep working without changing pending-answer storage.

- Share help questions through `src/lib/faq.ts` so the home excerpt and grouped help page retain identical answers without importing route modules.
