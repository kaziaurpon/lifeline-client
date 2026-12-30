# Lifeline · Client

**A blood donation network for Bangladesh.** Lifeline helps people discover blood requests, find matching donors, and coordinate community support through role-based dashboards.

[Live application](https://lifeline-client.vercel.app) · [API repository](https://github.com/kaziaurpon/lifeline-server) · [API health](https://lifeline-server-eta.vercel.app/api/health)

---

## Product overview

Lifeline brings public discovery and private coordination into one responsive interface. Its visual identity uses warm neutrals, crimson, navy, and a heartbeat motif.

| Experience | What it includes |
| --- | --- |
| Public site | Home, pending donation requests, donor search, eligibility guidance, contact form, and a floating donation guide |
| Donor workspace | Profile, request creation and management, status filtering, pagination, and funding |
| Volunteer workspace | Community statistics and request review with status updates |
| Admin workspace | Community statistics, request management, and user role and status management |
| Funding | Contribution history, community total, and Stripe test checkout |

Donor search supports blood group and Bangladesh district/upazila selection, with PDF export for search results. Request details and funding are available after login.

## Technology

| Area | Packages |
| --- | --- |
| Framework | Next.js, React, TypeScript |
| Interface | Tailwind CSS, Radix UI, Lucide React, Framer Motion |
| Data visualization | Recharts |
| Authentication and data | Better Auth, MongoDB driver |
| Export | jsPDF, html2canvas |

## Architecture

The client owns the Next.js App Router interface and authentication endpoints. Application API requests are forwarded to the separate Express service through the Next.js rewrite configuration. Both applications use the same MongoDB database.

## Local development

### Prerequisites

- Node.js 22 and npm
- A MongoDB database
- The [Lifeline server](https://github.com/kaziaurpon/lifeline-server) running locally for application API features

### 1. Install and configure

~~~bash
git clone https://github.com/kaziaurpon/lifeline-client.git
cd lifeline-client
npm ci
cp .env.example .env.local
~~~

Fill in the values in .env.local. Keep local environment files out of Git.

| Variable | Purpose |
| --- | --- |
| MONGODB_URI | MongoDB connection string |
| MONGODB_DB | Database name, for example lifeline |
| BETTER_AUTH_SECRET | Better Auth application secret |
| BETTER_AUTH_URL | Client origin, for example http://localhost:3000 |
| API_URL | Express origin, for example http://localhost:4000 |
| IMGBB_API_KEY | Image hosting integration for avatar uploads |

### 2. Start the client

~~~bash
npm run dev
~~~

Open [http://localhost:3000](http://localhost:3000). Start the server separately using its setup guide.

### 3. Check the build

~~~bash
npm run lint
npm run typecheck
npm run build
npm start
~~~

## Deployment

Deploy this repository as a separate Vercel project. Set the client environment variables for Production, use the deployed server origin for API_URL, and use the client’s live origin for BETTER_AUTH_URL. The project’s production branch is intended to be **main**.

See the [server repository](https://github.com/kaziaurpon/lifeline-server) for API configuration. After deployment, check the home page, login, dashboard, request details and funding flow.

---

Made for community care · **Kazi Aurpon**
