# Posthawk × Next.js starter

A minimal, production-ready Next.js 16 App Router project that sends transactional email through [Posthawk](https://posthawk.dev) using the [`posthawk`](https://www.npmjs.com/package/posthawk) SDK and [React Email](https://react.email) templates.

**One click to deploy:**

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fposthawk%2Fnextjs-starter&env=POSTHAWK_API_KEY,POSTHAWK_FROM_EMAIL&envDescription=Posthawk%20API%20key%20%2B%20a%20verified%20sender%20email&envLink=https%3A%2F%2Fapp.posthawk.dev%2Fdashboard%2Fapi-keys&project-name=posthawk-starter&repository-name=posthawk-starter)

## What this is

A bare-minimum-but-complete example of every layer you'd build for a real product, with the boring parts handled:

- A form on `/` that takes a name + email
- A Next.js API route at `app/api/welcome/route.ts` that receives the submission
- A React Email template at `emails/welcome.tsx`
- The Posthawk SDK rendering the template server-side and shipping the message through AWS SES

You can fork this and have a working transactional-email pipeline in the time it takes to verify your domain.

## Setup (local)

```bash
git clone https://github.com/posthawk-dev/nextjs-starter
cd nextjs-starter
pnpm install
cp .env.example .env.local
# Fill in POSTHAWK_API_KEY + POSTHAWK_FROM_EMAIL in .env.local
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000), fill in the form, click send. The email arrives in the recipient inbox within ~5 seconds.

## Setup (Vercel)

Click the **Deploy with Vercel** button above. Vercel will:

1. Fork this repo to your GitHub account.
2. Ask you for `POSTHAWK_API_KEY` and `POSTHAWK_FROM_EMAIL` (it'll link to the key-creation page in your Posthawk dashboard).
3. Deploy the app to your `*.vercel.app` subdomain.

Total time: under 90 seconds.

## Getting the API key

1. Sign up at [app.posthawk.dev](https://app.posthawk.dev/signup) — free tier covers 3,000 emails/month.
2. **Add and verify a sending domain** in `Dashboard → Domains`. You need this before any send will succeed; Posthawk will refuse to send from unverified domains.
3. Create an API key at `Dashboard → API Keys`. Copy the `ck_live_…` value.
4. Set `POSTHAWK_FROM_EMAIL` to a `"Display Name <hello@yourdomain.com>"` string using the domain you verified in step 2.

## How it works

```
Browser form (app/page.tsx)
       │
       ▼  POST /api/welcome
Next.js API route (app/api/welcome/route.ts)
       │
       ▼  posthawk.emails.send({ from, to, subject, react })
Posthawk SDK (renders WelcomeEmail → HTML)
       │
       ▼  POST https://api.posthawk.dev/v1/send
Posthawk worker
       │
       ▼  AWS SES SendEmail
Recipient inbox
```

The SDK is `fetch`-based with no Node-only dependencies, so the API route runs in both the Node.js runtime (default) and the Edge runtime. To switch, uncomment `export const runtime = 'edge'` in `app/api/welcome/route.ts`.

## Customizing the email template

`emails/welcome.tsx` is a regular React component using [`@react-email/components`](https://react.email/docs/components/html). Preview it locally:

```bash
pnpm preview-email
# opens http://localhost:3001
```

Edit the JSX, save, hot-reload, ship.

## Going further

- **Schedule sends**: pass `scheduledFor: '2026-12-01T09:00:00Z'` to `posthawk.emails.send()`.
- **Receive inbound email**: add a domain with `inbound: true` and Posthawk will POST parsed messages to your webhook URL.
- **AI agents**: Posthawk's MCP server lets Claude / Cursor / Windsurf send email on your behalf. See [posthawk.dev/docs/mcp](https://posthawk.dev/docs/mcp).
- **Self-host**: the entire Posthawk stack is open-source. See [posthawk.dev/docs/self-hosting](https://posthawk.dev/docs/self-hosting).

## License

MIT.
