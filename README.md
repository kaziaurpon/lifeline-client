# Lifeline Client

An editorial blood donation network interface for Bangladesh. The public site includes a request board, donor search with PDF export, contact form and donor guide.

## Status

The browser-local demo workspace has been removed. The current client does not connect dashboard, request details or funding pages to a real account-backed workspace. The login and registration form currently displays an unavailable message. These flows need completion before submission.

[Live website](https://lifeline-client.vercel.app) · [GitHub repository](https://github.com/kaziaurpon/lifeline-client)

## Packages

Next.js App Router, React, TypeScript, Tailwind CSS, shadcn-style Button with Radix Slot and CVA, Framer Motion, Recharts, Lucide and jsPDF.

## Local setup

Use Node.js 24 and npm.

1. Run `npm ci --legacy-peer-deps` in this directory.
2. Copy `.env.example` to `.env.local`.
3. Set `API_URL` to the server origin, normally `http://localhost:4000`.
4. Optionally set `NEXT_PUBLIC_CONTACT_PHONE` to the organization’s contact number.
5. Start the server using its README, then run `npm run dev`.
6. Open http://localhost:3000.

Use `npm run lint`, `npm run typecheck` and `npm run build` for checks. Run the production build with `npm start`.

## Deployment

The client can be imported as a separate Vercel project. Set `API_URL` to the deployed server origin before building. The current app remains a preview until the missing integrations are completed. See the `docs/DEPLOYMENT.md` for the deployment sequence.

## Location data

Bangladesh district and upazila data comes from [nuhil/bangladesh-geocode](https://github.com/nuhil/bangladesh-geocode). See `data/LICENSE-bangladesh-geocode.txt` for attribution and license information.

## Verification

See [the verification report](docs/VERIFICATION.md) for tested flows and outstanding integrations. The report may contain historical demo checks and does not establish that current account flows work.
