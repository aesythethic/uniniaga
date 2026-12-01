# UniNiaga — Pasar Kampus Anda

The supplied `UniNiaga-Vercel(1).zip` contains just three files (`index.html`, `vercel.json`, and a short Malay `README.md`). They link/redirect to the client's ChatGPT-hosted page; the README mentions a separate `UniNiaga-source.zip`, which was not included. No original application source, product assets, routes, backend, or dependencies were present. This project recreates the brand direction as a polished Malay-language campus marketplace demo; product names, imagery, prices, and copy below are demo content.

## What's included

- Responsive storefront, categories, product search, favourites and local-storage cart.
- Supabase Auth email/password registration and login.
- Quantity changes, removal, checkout form, order confirmation, order history.
- Supabase Postgres orders and line items with row-level security.
- Demo checkout only. There is no payment processor, inventory reservation, seller portal, or actual fulfilment.

## Set up Supabase

1. Create a free project at [supabase.com](https://supabase.com).
2. In **Project Settings → API**, copy the project URL, publishable/anon key, and service-role key.
3. Open **SQL Editor**, paste and run [`supabase/schema.sql`](supabase/schema.sql).
4. In **Authentication → URL Configuration**, set the local URL to `http://localhost:3000` and add your deployed Vercel URL to the redirect allow list. For a quick demo you may turn off **Confirm email** under Authentication settings; otherwise users must confirm their email before logging in.
5. Copy `.env.example` to `.env.local`, set the three Supabase values, and keep `SUPABASE_SERVICE_ROLE_KEY` private. Never expose that key with a `NEXT_PUBLIC_` prefix.

## Run and deploy

```bash
npm install
npm run dev
```

Open `http://localhost:3000`, create a demo user, add products and checkout. For Vercel, import this folder as the project root, add the same environment variables in **Project Settings → Environment Variables**, deploy, then add the production URL to Supabase Auth's site URL/redirect allow list and redeploy if needed. `vercel.json` selects the Singapore region; change it if your audience is elsewhere.

No pre-created demo credentials are shipped because public credentials would be unsafe and Supabase projects are owner-specific. Create a presenter account on the deployed site. For a presentation, use a dedicated demo inbox or switch email confirmation off for that demo project.

## Data flow and limits

The browser stores only the temporary cart. Auth sessions use Supabase's secure SSR cookies. `POST /api/orders` verifies the signed-in user, resolves item IDs and prices from the server catalogue (not browser totals), and writes an order and its items; `GET /api/orders` returns only that user's orders. The service role key is server-only and is used for writes; the SQL policies restrict reads by authenticated user. For production, move writes to a database transaction/RPC, add server-side rate limiting and input validation, real inventory/pricing, payment integration, order management, and transactional email. Demo photos are served by Unsplash; replace these URLs with client-approved assets before production.

## Ten-minute presentation

1. **0:00–1:00 — Welcome:** introduce UniNiaga as a community marketplace built for campus life.
2. **1:00–2:30 — Create account:** register with the presenter email, then log in. (With confirmation enabled, verify the inbox first.)
3. **2:30–4:00 — Browse:** search or filter categories; show the product cards, seller names and local picks.
4. **4:00–6:00 — Build a basket:** add two products, adjust a quantity, remove one, and point out the live total.
5. **6:00–8:30 — Place the demo order:** enter a name, phone and delivery address. Explain that payment is intentionally simulated; submit and show the confirmation.
6. **8:30–10:00 — Show persistence:** open the account order history, then Supabase **Table Editor → orders** and **order_items** to show the stored record and its line items.
