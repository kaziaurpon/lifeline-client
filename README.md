# Lifeline Client

A blood donation platform for Bangladesh that connects donors with people who need blood.

Live site: https://lifeline-client.vercel.app
API: https://lifeline-server-eta.vercel.app

## Key features

- Email and password accounts (BetterAuth, JWT) with donor, volunteer and admin roles
- Donation requests: create, edit, delete, donate, mark done or canceled
- Dashboard with filters, pagination, user management and request charts
- Donor search with PDF download
- Funding through Stripe Checkout (test mode)
- Blood donation guide chatbot and contact form

## npm packages

next, react, typescript, tailwindcss, better-auth, mongodb, recharts, framer-motion, jspdf, html2canvas, lucide-react, @radix-ui/react-slot, class-variance-authority

## Environment variables

Copy `.env.example` and fill in the values. Never commit real secrets.

## Run locally

```
npm install
npm run dev
```
