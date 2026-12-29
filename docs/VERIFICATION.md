# Requirement verification

This is a development preview. PASS means the stated item was checked in the scope described. FAIL means the full requirement remains unmet. Both projects have been deployed to Vercel as a preview.

| Requirement | Result | Check |
| --- | --- | --- |
| Original prompt saved and progress/design documented | PASS | Compared prompt copy and read the project documents |
| Next App Router, TypeScript, Tailwind | PASS | Clean install, lint, typecheck and production build |
| shadcn/ui | PASS | Installed shadcn input, textarea, label and badge components and integrated them into public forms and cards |
| Framer Motion and reduced motion | PASS | Hero uses useReducedMotion; CSS has a reduced-motion rule |
| Recharts | PASS | Dashboard charts render with daily, weekly and monthly controls |
| Express, TypeScript, MongoDB driver, Zod, central errors and modular routes | PASS | Server lint, build, unit tests; Local MongoDB integration passed |
| BetterAuth, MongoDB adapter, JWT and database-backed roles/status | FAIL | Account service and authorization are not implemented |
| Admin promotion script | FAIL | Seed script creates sample profiles only |
| Registration and login | FAIL | Forms render; real account submission is unavailable |
| ImageBB avatar upload | FAIL | Image service tested with a mock; registration upload is not connected |
| Full Bangladesh district/upazila dataset and filtering | PASS | Imported 64 district and 497 upstream upazila records; browser selected Dhaka and Dhamrai |
| Home, navigation, hero, features and footer X mark | PASS | Browser inspected at 360, 768 and 1440 pixels |
| Contact form and database storage | PASS | Browser submitted locally; real local MongoDB integration verified persistence |
| Contact phone | PASS | Supplied public number +8801906118361 configured with environment override |
| Pending request cards and login return | FAIL | Browser tested demo cards and return through demo entry. Real login is unavailable |
| Search and PDF | PASS | Browser selected A+, Dhaka, Dhamrai, saw fictional matches and downloaded PDF |
| Private request details and atomic acceptance | FAIL | Demo modal and local status change tested. Conditional MongoDB workflow passed local integration tests including simultaneous acceptance; private routes remain unconnected |
| Funding table and pagination | FAIL | Demo funding table, pagination and local contribution save verified in browser; no real funding API |
| Stripe Checkout and verified unique payments | FAIL | Stripe service and paid-session conversion tested with fixtures; no connected checkout or live payment |
| Responsive dashboard and mobile drawer | PASS | Layout inspected at 360, 768 and 1440 pixels; desktop dashboard and local reload tested |
| Profile read-only/edit and immutable email | PASS | Demo edit, save and reload tested; email stays read-only |
| Donor recent three, own requests and status filtering/pagination | PASS | Demo table, filter and pagination controls present; browser checked own requests |
| Create request with read-only requester and pending default | PASS | Browser created a fictional request |
| Edit, delete confirmation and status actions | PASS | Browser edited and deleted a fictional request and marked an inprogress request done |
| Blocked user cannot create | FAIL | Demo UI blocked creation and retained state on reload. Server enforcement is missing |
| Admin and volunteer dashboard statistics and charts | PASS | Browser switched demo roles and checked weekly chart and volunteer table |
| Admin user management | FAIL | Demo menu, filter and browser-local persistence checked after reload |
| Volunteer view/filter/status without edit/delete | FAIL | Demo table omits edit/delete for volunteers, but no server enforcement exists |
| Gemini guide, topic limits, disclaimer, rate limit and fallback | FAIL | Server integration exists; browser checked missing-key fallback. No live Gemini call; counter is per process |
| Skeletons, empty/error states, toasts and custom 404 | PASS | Browser checked contact toast, search empty-state implementation and custom 404; other states inspected in source |
| Reload of private routes | FAIL | Demo dashboard and profile reload passed. Real session restoration is untested |
| Production origin and cached MongoDB connection | FAIL | Proxy and cached connection code exist. No production environment tested |
| Environment examples and ignored local env files | PASS | Inspected both repositories |
| Two separate Git repositories and meaningful commits | PASS | Local repository histories created in client and server |
| Both READMEs | PASS | Setup, packages, status and deployment sections present |
| Seed data and three demo accounts | FAIL | Dry run reported five fictional profiles and three requests. Login credentials are not created |
| Lint, typecheck and production build | PASS | Clean npm ci followed by client and server checks |
| Browser tests for all real roles and blocked users | FAIL | Local demo role, profile, request, search, contact, fallback and reload flows checked; real accounts unavailable |
| GitHub, Vercel, Atlas and live verification | FAIL | Both repositories and Vercel deployments exist. Live homepage, demo requests and API health were checked. Atlas and external integrations remain unverified |

## Local checks

Latest run: client lint, typecheck and build passed. Server lint, typecheck and build passed. Seven of eight server unit tests passed. The paid test checkout conversion test failed.

Client and server passed clean installation with `npm ci --legacy-peer-deps`, lint, typecheck and production builds. Eight server unit tests and the local MongoDB integration test passed. MongoDB integration covered request creation, updates, concurrent acceptance, completion, deletion, contact persistence, donor search and funding listing. The seed dry run passed. Stripe session conversion and image upload were checked with local fixtures. No external payment or upload was performed.

## Requested links and credentials

- Admin email and password — not created.
- Front-end live URL — https://lifeline-client.vercel.app
- Client repository URL — https://github.com/kaziaurpon/lifeline-client
- Server repository URL — https://github.com/kaziaurpon/lifeline-server
- Server URL — https://lifeline-server-eta.vercel.app
