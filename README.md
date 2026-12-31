This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `MONGODB_URI` | yes | MongoDB connection string |
| `NEXTAUTH_SECRET` | yes | Signs NextAuth session tokens |
| `NEXTAUTH_URL` | yes in production | Public site URL, also used in password reset links |
| `JWT_SECRET` | for `/api/auth/login` | Signs the legacy JWT login token |
| `EMAIL_FROM` | for password reset email | Sender, e.g. `Taimoor Jabran <you@example.com>` |
| `BREVO_API_KEY` or `RESEND_API_KEY` | for password reset email | Email provider API key |

Password reset: `/user/forgot-password` emails a one-time link that expires after 30 minutes.
Without an email provider, the link is printed in the server log in development and not sent in production.
Brevo's free plan can send from a single verified address (such as a Gmail address) without owning a domain;
Resend needs a verified domain to email anyone other than the account owner.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Koyeb (free)

The app runs a custom Express + Socket.IO server (`server.ts`) for live chat, so it needs a host
that keeps a Node process running. Serverless hosts such as Vercel can't run it.

1. In Koyeb, create a **Web Service** from this GitHub repository (branch `main`), builder **Buildpack**.
2. Build command `npm run build`, run command `npm start`, exposed port **8000** (HTTP, path `/`).
3. Instance **Free**, region Frankfurt or Washington, D.C.
4. Add the environment variables from the table above. Set `NEXTAUTH_URL` to the service URL Koyeb
   gives you, for example `https://portfolio-yourname.koyeb.app`, and mark keys as secrets.
5. In MongoDB Atlas → Network Access, allow `0.0.0.0/0`: free hosts have no fixed outbound IP.

The free instance sleeps after an hour without traffic and wakes on the next request in a few seconds.

### Reset emails with Brevo (free)

1. Create a free Brevo account and add your address under **Senders, domains & dedicated IPs → Senders**;
   confirm the code Brevo emails you.
2. Create a key under **SMTP & API → API keys**.
3. Set `BREVO_API_KEY` to that key and `EMAIL_FROM` to `Your Name <the-verified-address>`.
