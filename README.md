# Kinora — Together, we solve more

**Version 0.4.1 | Cosmo Hacks, College+ | Private functional prototype**

Kinora helps neighbours coordinate resources they already have. A resident describes a need; the shared decision engine searches available goods and skills, proposes individual or collective solutions, requests consent, and tracks actual user-confirmed handovers. Explore a fictional living neighbourhood, browse resources, and experiment with fair allocation or community campaigns.

**Private demonstration:** https://kinora-community.sandyelm16384.chatgpt.site (owner access until separately approved). The Meadowbrook residents, resources, travel details and historical observations are fictional. Nothing shown is evidence of deployments, people served or real-world impact.

## Quick start
- Node.js 22.13+ (Node 24 recommended). Windows: launch `START_KINORA.cmd`. Any OS: `node server.mjs`, then open http://localhost:3000.
- Browser libraries and visual assets are vendored. No paid API, model or npm install is required for the default demo.
- The server creates a SQLite database under `data/`. Optional variables: `PORT`, `KINORA_DB`, `SECURE_COOKIE`. See `.env.example`. Never commit keys or databases.
- No account required in the local demo. Click the **Demo** indicator in the floating header for accessible judge shortcuts and an isolated reset. A judge entry link with `?demo=1` opens demonstration mode even if that browser previously selected a real workspace. The hosted URL remains owner-only until explicitly approved.
- `npm run check && npm test && npm run build && node --test tests/worker-host-check.mjs`. Python 3 is needed for the Worker build. The local server does not require the Worker compilation.

## Judge walkthrough
See [judge guide](docs/JUDGE_GUIDE.md) for 4 reproducible workflows: combining four components of a study computer, route-compatible non-emergency transport, forecasting 21 missing textbooks, and comparing fair allocation while preventing double bookings. See [final QA](docs/V041_QA.md) for actual evidence and limitations.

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
  S -. optional local configuration .-> V[Authorized external vision endpoint]
```
- `public/app.js`, `styles.css`: responsive frontend, forms, consent and user flows.
- `public/engine.js`: category/keyword prioritization; computer compatibility; explicit route/day/time eligibility; trend + exponential smoothing; urgency-weighted fulfillment fractions and FIFO comparison; calculated metrics.
- `public/city.js`, `public/map-projection.js`, `scripts/build_neighbourhood.py`: original miniature geometry/Blender rendering, Three.js camera, traffic and pedestrians, architectural marker projection. No real locations or live GPS.
- `server.mjs`: Node HTTP + native SQLite, transactional JSON community state, accounts, memberships, session cookie isolation, scrypt credential hashing and logout rotation. `worker/adapter.js`: same decision mutations, D1 compare-and-swap persistence, PBKDF2, secure cookies. Both adapters share the same server mutation code and validation, with best-effort per-process/isolate rate limits and a bounded workspace document. `scripts/build.py` packages hosted Worker.
- Resources, requests, campaign progress, plan consents, reservations and contacts are stored in session/community documents; relational accounts/memberships isolate real communities. Reservations decrement availability atomically, cancellation or a confirmed loan return restores stock. Completion checks remaining availability and refuses duplicate fulfilment.
- Real communities start empty; invites are private, participants manually opt into contact. All notifications remain in-app. No emergency transport, external messaging, routing service or live geolocation.

## Eight capabilities
| Capability | Current implementation |
|---|---|
| Collective problem-solving | Working deterministic component/skill planning, explicit missing parts, approval |
| Multimodal discovery | Photo upload with user-entered item details works; actual photo inference NOT enabled on hosted site |
| Predictive intelligence | Six fictional monthly observations and current inventory; simple explicit forecast, not calibrated prediction |
| Hidden opportunities | Route/day/time matching and resource combinations, not live route optimization |
| Digital twin | Original interactive 3D model and data-driven inventory/markers; labelled fallback without WebGL |
| Agentic coordination | Automatic match + opt-in in-app invitations, independent consent, replan, schedule and handover |
| Fair allocation | Explainable simulation under equal supply; live stock conflict protection, not automatic allocation of goods |
| Self-organizing campaigns | Draft from shortage; human approval and recorded contributions |

Optional vision for the **local Node server only**: configure `KINORA_AI_BASE`, `KINORA_AI_KEY`, `KINORA_AI_MODEL` with an authorized image-capable endpoint. This is not enabled by default; calls can cost money. The managed hosted Worker explicitly returns unavailable. Manual categorization is not vision AI. No dedicated AI chat or voice is exposed.

## Limitations / responsible use
Partial Hindi navigation and common Hindi search terms, not complete UI translation. Browser WebGL fallback is tested; hardware animation/FPS and physical mobile testing remain pending; viewport emulation was unavailable in the final browser. Forecasts and scenario fairness are illustrative calculations, not validated outcomes. A real-community pilot still requires moderation, verified identities, distributed abuse prevention, accessibility review, data retention/deletion and privacy review; live users and transactional/production stress tests are not established. Demo account actions do not contact actual people. Exchange listings allow sharing options but are not payment processing or automated barter.

## Assets and AI disclosure
Original city model, render and map crops are illustrative, generated procedurally for Kinora. Three.js MIT and Lucide ISC license files are vendored. Item photographs are credited with source, author, license and resize/modification declaration in [photo credits](public/photos/credits.json), and on detail pages. Reference photographs inspired original architecture but are not bundled. AI assistance was used during design exploration, coding, debugging and documentation; the runnable engine is deterministic, not a live LLM. The entrant should review the code and comply with contest disclosure and eligibility rules before submission. See [official rules](https://cosmohacks.devpost.com/rules).

## Release and rollback
The genuine Git history is retained. Release 0.4.1 changes only the shared demo entry, workspace safety, tests and documentation, with no database migration or 3D asset replacement. Version 0.4.0 remains recoverable as commit `f91dd3581fe43d21c32885c3a3663f6c5a18441d` and the prior saved Site version. The private repository is prepared for a separately authorized GitHub publication; do not export the runtime database, credentials or environment secrets. Public judge access and anonymous testing against the actual hosted URL remain separate release gates.
