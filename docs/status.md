# Kinora 0.1.0 — implementation status (30 December 2026)

## Verifiable tests

- Syntax checks for server, application JS, and 3D scene: passed.
- Three.js module import using installed dependency: passed.
- 16 reported automated tests (including suite parent): 16 passed, 0 failed. See test-results.txt.
- Verified through actual local HTTP requests: isolated session state; persisted resource creation; reservation and stock protection; consent and completion transitions; rejection and replanning; campaign approval and cap; safe unconfigured-provider response; reset; account creation, membership invite, unauthorized modification and opt-in enforcement.
- Verified through engine tests: compatible 4-part computer plan, shortage handling, disclosed ride constraints, forecasting, non-overallocation, reproducible simulation and comparisons.
- A failed initial unit test found duplicate repair contribution. It was corrected and all tests rerun.
- Browser verification blocked: managed preview CLI reported another active preview repeatedly; local Chromium wrapper lacked its actual binary. No browser screenshots or measured FPS were produced. Browser script is included so QA can be repeated.

## Feature inventory

| Area | Status | Notes |
|---|---|---|
| Direct opening / responsive 17-section UI | Implemented, browser QA pending | No forced role selection. |
| White/light-blue human-centred visual theme | Implemented, visual QA pending | Selected references used as descriptions, not copied assets. |
| Architectural miniature | Implemented, visual QA pending | Full 3D geometry, detailed procedural buildings, roads, greenery. Production-quality realism not validated. |
| Isometric/orthographic camera & selection | Implemented, visual QA pending | Pan, orbit, zoom, context, fullscreen. |
| PBR | Implemented, visual QA pending | Standard materials, original procedural textures; not full PBR texture scans. |
| Volumetric sunlight | Approximation, visual QA pending | Transparent shader light shafts in Cinematic mode, not physical volumetric scattering. |
| Global illumination | Approximation, visual QA pending | PMREM environment and hemisphere lighting, not path tracing or baked GI. |
| Contact shadows/occlusion | Implemented, visual QA pending | Shadow maps, procedural contact shadows, optional SSAO. |
| Golden hour and depth of field | Implemented, visual QA pending | Optional Bokeh pass; lighting presets. |
| Human animation | Partial, visual QA pending | Articulated pivot parts, not imported rigged/skinned skeletal character assets. |
| Vehicle and bicycle path following | Implemented, visual QA pending | Spline paths; not a complete traffic/collision engine. |
| Procedural vegetation | Implemented, visual QA pending | Subtle canopy motion, not foliage-level wind simulation. |
| Emissive spline and bloom flows | Implemented, visual QA pending | Example links and plan-derived links; no real-time GPS tracking. |
| Community resource CRUD and reservation workflow | Implemented and API-tested | No permanent photos or automatic reservation expiry. |
| Collective solver | Implemented and tested | Rule-based known scenarios and keyword matching; generalized optimization still limited. |
| Photo discovery | UI + real provider endpoint implemented; blocked live test | No authorized credentials. Manual listing works through API. |
| Forecasting | Implemented and tested | Basic smoothing; demonstration historical observations only. |
| Hidden solution | Implemented and tested | Tagged route matching, no actual road-routing API. |
| Digital twin | Implemented illustrative model, UI pending QA | Actual geographic city replica not implemented. |
| Coordination | Implemented and tested | Server-validated consent and invitation workflows, no external delivery. |
| Fairness | Implemented and tested | Deterministic allocation and Jain index; no protected attributes; policy limitations documented. |
| Campaigns | Implemented and tested | Draft/approval, capped contribution counts. |
| Simulation | Implemented and tested | Isolated calculated state, save/load API implemented. |
| International map | Partial | Fictional schematic, no MapLibre, live geocoding or map tiles. |
| English/Hindi / voice | Partial | Bilingual navigation and selected text, browser-native voice controls; untested across devices. |
| Messaging | Implemented persistence and invitation flow, API tested | No realtime delivery, blocking or comprehensive moderation. |
| Impact tracking | Implemented | Counts from confirmed state, sandbox expressly fictional. |
| Public sandbox | Implemented locally and tested at HTTP API | Not publicly deployed, browser interaction unverified. |
| Persistent DB and auth | Implemented and tested on SQLite | Not PostgreSQL/PostGIS; production hardening needed. |
| Moderation / account deletion | Partial / pending | Report submission implemented; blocking, account deletion not complete. |
| External AI | Configuration support, provider calls unverified | No API key supplied, no costs initiated. |
| Public hosting / public GitHub / submission | Not performed | Requires user authorization and further review. |

## Next acceptance gates
1. Obtain an available browser preview, visually inspect scene on desktop/mobile, verify all controls and performance; improve assets/lighting if reference quality is not met.
2. Configure authorized multimodal model, test AI language/vision with sample item photos and Hindi, improve general constraint planner.
3. Finish real-world map/routing, durable image storage, full translation, account recovery/deletion, moderation/queues and realtime messaging.
4. Conduct security/accessibility/performance testing and obtain publication approval; verify a deployed judge URL.
