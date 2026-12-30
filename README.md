# Kinora — The Intelligent Community Operating System

**Together, we solve more.** Kinora is an original Cosmo Hacks community resource platform with a living interactive architectural miniature, a session-isolated judge playground, persistent community records, and explainable resource planning.

This is the first local development build (0.1.0), **not a verified production release**. The demonstration community and its residents, resources, vehicles, historic demand and reported demo achievements are fictional. No external deployment, competition submission, paid image generation, provider purchase or real outreach has been performed.

## Start in under a minute

1. Extract the complete ZIP into its own folder.
2. Install Node.js **22.13 or newer** (Node 24 recommended).
3. On Windows, double-click `START_KINORA.cmd`; or open a terminal in the folder and run:
   ```
   node server.mjs
   ```
4. Open **http://localhost:3000** in your browser. The app opens directly to the sandbox, no account required.
5. Stop the server with Ctrl+C in its terminal.

All required browser rendering files are vendored locally. Node's built-in HTTP and SQLite modules are used; an npm install is not required to run the included build. The SQLite database is created under `data/` on first launch. Keep that directory if you want to retain your local community records. For another port set PORT before launching.

## Core test workflows

- **Collective solution:** Overview → computer request → Find solution → Request consent → simulate acceptance separately for all four fictional contributors → confirm completed handover. A missing monitor or repair volunteer remains a missing requirement. Real community participants must accept their own contributions.
- **Hidden opportunity:** Clinic ride scenario → see compatible opt-in route and timing → request consent → simulate accept or decline → replan on decline. Not emergency transport.
- **Forecast/campaign:** Predictions → view estimated textbook demand and uncertainty → prepare a campaign → approve and launch → record confirmed contributions.
- **Simulation:** Change input quantity, household count or volunteer count → Run scenario. Compare selected allocation against FIFO for the same supply, including Jain fairness index.
- **Resource management:** Offer resources → search and filter → request a reservation → owner approval → requester handover → owner confirms return for lent items.
- **Discovery:** Choose a local photo. Live identification requires a configured vision provider (see below). The manual listing workflow is always available.
- **Real community:** Click workspace selector → register and create a community. Copy its private invite code from Settings to another account. New real communities are empty, unlike sandbox. No external messages are sent.
- **3D:** Drag to orbit, scroll to zoom, click a building, toggle network and motion, change sunlight or quality, expand or reset. Cinematic mode activates the more expensive ambient-occlusion, depth-of-field and light-shaft approximations. Performance mode uses simpler rendering.

## Optional actual language/vision provider

The default uses the deterministic planning engine; it does **not** pretend to use an LLM or vision model.

Configure an OpenAI-compatible chat-completions endpoint that supports image inputs, using server-side environment variables:
- `KINORA_AI_BASE`: endpoint base, usually ending in /v1
- `KINORA_AI_KEY`: your API key
- `KINORA_AI_MODEL`: your authorized multimodal model name

Example PowerShell:

```powershell
$env:KINORA_AI_BASE = "https://YOUR-AUTHORIZED-PROVIDER/v1"
$env:KINORA_AI_KEY = "YOUR-KEY"
$env:KINORA_AI_MODEL = "YOUR-MULTIMODAL-MODEL"
node server.mjs
```

Never embed a key in client JavaScript. Only configure a provider you authorize: provider calls may incur costs. The assistant can request a language explanation and the photo workflow can send the selected image to the configured provider when the user explicitly chooses Identify. Model output never grants authority or executes transactions. The backend returns a clear unavailable status if the provider is unconfigured.

Browser-native speech recognition and synthesis depend on browser and installed services. Hindi navigation and selected labels are included; complete bilingual UI coverage still requires translation QA. Never assume speech data stays on-device.

## Architecture

- `public/index.html`, `styles.css`, `app.js`: responsive semantic DOM application, seventeen navigation destinations.
- `public/city.js`: Three.js WebGL scene; original generated geometry, canvas material textures, physically based standard materials, architectural camera, shadow maps, environmental reflections, optional SSAO/Bokeh, bloom, animated emissive paths, articulated figures, vehicle and bicycle paths, vegetation movement.
- `public/engine.js`: pure functions for resource search, compatible multi-contributor plans, route-tag matching, shortage forecast, deterministic allocation, scenario comparison and metrics.
- `server.mjs`: Node HTTP service with persistent SQLite accounts, session isolation, memberships and community records. Updates use transactions, session cookies, scrypt password hashes, server-side authorization and request limits.
- `public/vendor/`: local copies of Three.js and Lucide libraries and licenses.
- `tests/`: engine unit tests, HTTP integration tests, and runnable browser QA script (not passed in this environment; see evidence).
- `docs/`: feature matrix and test evidence.

The DB keeps community state as a transactional JSON document plus relational account, membership and session tables. This differs from the proposed PostgreSQL/PostGIS architecture; a multi-instance production deployment should migrate resource/consent/message entities to normalized tables with indexed constraints and a shared durable database.

### Data and safety limitations

The model is an illustrative city, not GPS/live household tracking. The map is a schematic fictional community, not MapLibre or a live routable international map. Route matching uses voluntarily provided scenario tags, not route geometry. Image previews are ephemeral; permanent resource-image storage needs implementation. Forecasts are elementary explicit smoothing/trend and are not statistically calibrated predictive models. Allocation compares sample policies and doesn't automatically execute real allocations. In-app messages use server request/response persistence, not push/websocket delivery. Production moderation, block lists, verified identities, account deletion, full real-time notifications, password reset and reconciliation/audit retention policies need further work.

For real deployment, require HTTPS, set SECURE_COOKIE=1, protect the DB, back it up, restrict allowed origins, add CSRF protection beyond SameSite/Origin checks, per-IP/provider quotas, full security review, durable job scheduling, tested data deletion, and a production moderation process. This is not an emergency, medical, or safeguarding service.

## Testing

```
npm run check
npm test
```

The npm commands run the preinstalled Node executable and native test runner, and do not require downloaded dependencies. The browser-check script needs Playwright and a working Chromium installation; set its launch path as appropriate. It exercises dashboard rendering, solution consent workflow, simulations and menu navigation.

See `docs/test-results.txt` and `docs/status.md`. The execution environment's managed preview was already locked by a separate active preview, and its local Chromium wrapper lacked the executable; consequently actual visual screenshots, FPS, mobile layout and end-to-end browser clicks are **not verified**. The application is not represented as photorealistic or 121/121-ready until visual review is performed.

## Deployment

The packaged server can run on a Node 22.13+ host with a persistent volume, HTTPS and environment secrets. It does not fit a static-only host; the data and security endpoints require the server. The public-facing judge sandbox is architecturally prepared but has not been publicly deployed. Use a private staging host first and authorize publication separately. Public GitHub and Devpost submissions must not be fabricated or automatically made.

## Attribution

Application-specific models, canvas textures, icons arrangement, layout and code produced during this project. No generated AI images, commercial models or copyrighted reference artwork included. Three.js (MIT) and Lucide (ISC) licenses are in `public/vendor/`. Architecture and code were AI-assisted; verify and disclose according to the contest's current official rules.
