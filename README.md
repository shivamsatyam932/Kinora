# Kinora — Together, we solve more

**Version 0.4.2 | Cosmo Hacks, College+ | Public functional prototype**

Kinora helps neighbours coordinate resources they already have. A resident describes a need; the shared decision engine searches available goods and skills, proposes individual or collective solutions, requests consent, and tracks actual user-confirmed handovers. Explore a fictional living neighbourhood, browse resources, and experiment with fair allocation or community campaigns.

**Public demonstration:** https://kinora-community.sandyelm16384.chatgpt.site/?demo=1 (no account required). The Meadowbrook residents, resources, travel details and historical observations are fictional. Nothing shown is evidence of deployments, people served or real-world impact.

## Quick start
- Node.js 22.13+ (Node 24 recommended). Windows: launch `START_KINORA.cmd`. Any OS: `node server.mjs`, then open http://localhost:3000.
- Browser libraries and visual assets are vendored. No paid API, model or npm install is required for the default demo.
- The server creates a SQLite database under `data/`. Optional variables: `PORT`, `KINORA_DB`, `SECURE_COOKIE`. See `.env.example`. Never commit keys or databases.
- No account required in the local demo. Click the **Demo** indicator in the floating header for accessible judge shortcuts and an isolated reset. A judge entry link with `?demo=1` opens demonstration mode even if that browser previously selected a real workspace. The hosted URL is public.
- `npm run check && npm test && npm run build && node --test tests/worker-host-check.mjs`. Python 3 is needed for the Worker build. The local server does not require the Worker compilation.

## Judge walkthrough
See [judge guide](docs/JUDGE_GUIDE.md) for 4 reproducible workflows: combining four components of a study computer, route-compatible non-emergency transport, forecasting 21 missing textbooks, and comparing fair allocation while preventing double bookings. See [final QA](docs/V042_QA.md) for actual evidence and limitations.

## Architecture
```mermaid
flowchart LR
  U[Browser: Home / Exchange / Explore / Community] --> S[HTTP JSON endpoints]
  U --> M[Three.js living miniature and projected map]
  S --> E[Shared deterministic decision engine]
  E --> S
  S --> D[(SQLite local / managed D1 hosted)]
  D --> S
  S --> N[In-app consent and messages]
```
- `public/app.js`, `styles.css`: responsive frontend, forms, consent and user flows.
- `public/engine.js`: category/keyword prioritization; computer compatibility; explicit route/day/time eligibility; trend + exponential smoothing; urgency-weighted fulfillment fractions and FIFO comparison; calculated metrics.
- `public/city.js`, `public/map-projection.js`, `scripts/build_neighbourhood.py`: original miniature geometry/Blender rendering, Three.js camera, traffic and pedestrians, architectural marker projection. No real locations or live GPS.
- `server.mjs`: Node HTTP + native SQLite, transactional JSON community state, accounts, memberships, session cookie isolation, scrypt credential hashing and logout rotation. `worker/adapter.js`: same decision mutations, D1 compare-and-swap persistence, PBKDF2, secure cookies. Both adapters share the same server mutation code and validation, with best-effort per-process/isolate rate limits and a bounded workspace document. `scripts/build.py` packages hosted Worker.
- Resources, requests, campaign progress, plan consents, reservations and contacts are stored in session/community documents; relational accounts/memberships isolate real communities. Reservations decrement availability atomically, cancellation or a confirmed loan return restores stock. Completion checks remaining availability and refuses duplicate fulfilment.
- Real communities start empty; invites are private, participants manually opt into contact. All notifications remain in-app. No emergency transport, external messaging, routing service or live geolocation.

## Implemented capabilities
| Capability | Current implementation |
|---|---|
| Collective problem-solving | Working deterministic component/skill planning, explicit missing parts, approval |
| Resource exchange | Manual listings with user-entered details, up to three photos, reservations and confirmed handovers |
| Predictive intelligence | Six fictional monthly observations and current inventory; simple explicit forecast, not calibrated prediction |
| Hidden opportunities | Route/day/time matching and resource combinations, not live route optimization |
| Digital twin | Original interactive 3D model and data-driven inventory/markers; labelled fallback without WebGL |
| Agentic coordination | Automatic match + opt-in in-app invitations, independent consent, replan, schedule and handover |
| Fair allocation | Explainable simulation under equal supply; live stock conflict protection, not automatic allocation of goods |
| Self-organizing campaigns | Draft from shortage; human approval and recorded contributions |

The decision engine runs directly in Kinora and requires no external AI service, key, credits or payment. Item photographs are attachments with user-confirmed details; all assistance and invitations are in-app.

## Limitations / responsible use
Partial Hindi navigation and common Hindi search terms, not complete UI translation. The WebGL fallback is tested; hardware animation/FPS benchmarking remains pending. Fresh browser checks at 360px, 390px and 1440px confirmed all four primary and all four Community tabs are visible within the viewport; the mobile grid and desktop flex navigation remain distinct. The entrant also reported testing on a physical phone and laptop. Forecasts and scenario fairness are illustrative calculations, not validated outcomes. A real-community pilot still requires moderation, verified identities, distributed abuse prevention, accessibility review, data retention/deletion and privacy review; live users and transactional/production stress tests are not established. Demo account actions do not contact actual people. Exchange listings allow sharing options but are not payment processing or automated barter.

## Assets and AI disclosure
Original city model, render and map crops are illustrative, generated procedurally for Kinora. Three.js MIT and Lucide ISC license files are vendored. Item photographs are credited with source, author, license and resize/modification declaration in [photo credits](public/photos/credits.json), and on detail pages. Reference photographs inspired original architecture but are not bundled. AI assistance was used during design exploration, coding, debugging and documentation; the runnable engine is deterministic, not a live LLM. The entrant should review the code and comply with contest disclosure and eligibility rules before submission. See [official rules](https://cosmohacks.devpost.com/rules).

## Release and rollback
0.4.2 is a focused cleanup of the public 0.4.1 release. The existing site identity, database, neighbourhood assets and business logic remain unchanged. Previous source and historical specifications can be retrieved from the genuine Git history; 0.4.1 is `3d1a401c417490a0c794541a6ec59890281daaf8`, 0.4.0 is `f91dd3581fe43d21c32885c3a3663f6c5a18441d`. The prior Site versions remain for rollback. Public repository: https://github.com/shivamsatyam932/Kinora. The deployed application source is Site commit `4cda2ee6613f6cb655a421bb56e5a8b325b72d0f`. The default GitHub branch `release-0.4.2` includes the mobile-only navigation correction in commit `be1b31eef62d9214cc9ed51df990feddb6e582c8`, matching the deployed CSS exactly. All 443 non-README tracked files match the deployed source tree. The original development commits and older `main` branch are retained. The hosted Site source repository and public GitHub are separate; this documentation update does not redeploy the website.
