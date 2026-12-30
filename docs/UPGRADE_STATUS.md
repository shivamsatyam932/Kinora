# Kinora 0.2.0 — private upgrade assessment
30 December 2026. Reference requirements: UPGRADE_SPEC.md. The deployment retains the original hosted application and database configuration. All sandbox records and illustrative photographs are fictional examples. No paid image or AI services were used.

## Background intelligence
| Capability | Status |
|---|---|
| Collective problem solving | Functional deterministic planner: request automatically creates a plan; known computer setup combines HDMI laptop, display, input peripherals and repair volunteer; explicit compatibility warnings, consent, alternate draft and completion. Automated and browser tested. Not a general-purpose LLM or universal compatibility engine. |
| Multimodal | User photographs (up to 3, compressed, persisted) and manual specifications work. Configurable local vision endpoint; hosted vision unavailable without approved provider. No model inference claimed. |
| Predictive | Exponential smoothing and error bands, labelled simulated historical observations, insufficient-history guard; not reliable city-scale demand prediction. |
| Hidden opportunities | Structured origin, destination, day, time, capacity and opt-in matching for non-emergency rides. No road navigation or live tracking. |
| Community digital twin | Genuine Three.js geometry and animated agents/links, with active solution-linked connections; illustrative locations/data. Browser WebGL unavailable; actual rendering and FPS not verified. Accessible schematic fallback verified. |
| Agentic coordination | Automatic plans and optional invitations to opted-in participants; authorization, consent, revision, scheduling, completion, inventory, notifications and polling. No external reminders or push delivery/scheduled automation. |
| Fair allocation | Deterministic urgency/waiting-based allocation and simulation, capacity and stock checks; appeal via report. Full distance/accessibility weighting and real-world fairness audit incomplete. |
| Self-organizing campaigns | Shortage-triggered draft, explicit approval and capped contribution counters. Detailed collection logistics/deadline automation incomplete. |

## Visual techniques
| Technique | Implementation / limitation |
|---|---|
| Architectural diorama | Detailed procedural modular 3D buildings, facades, roofs, balconies, trees, clinic, market, roads and parks. No photoreal architectural scans or custom imported models. |
| Orthographic rendering | Three.js orbitable orthographic camera. |
| PBR | MeshStandardMaterial, procedural material textures and environment lighting; not physically measured materials. |
| Volumetric lighting | Shader light shafts in code; not physically simulated scattering; subdued in Performance mode. |
| Global illumination | Efficient hemisphere/environment lighting approximation, not ray-traced GI. |
| AO/contact shadows | PCF soft shadow maps and contact shadow approximations; SSAO code is not active in the default direct Performance path. |
| Golden hour | Fixed bright evening sun, warm tones, soft shadows. |
| Tilt shift/depth of field | Optional Bokeh code retained; disabled in fixed Performance mode for clarity/speed. |
| Skeletal animation | Articulated procedural walking animation; no skinned skeletal character models. |
| Spline movement | Path-following cars, buses, bicycles and walkers; not realistic traffic simulation. |
| Environment movement | Procedural trees and foliage motion. |
| Emissive splines | Motion-enabled links between contributors and recipient in the city. |
| Selective bloom | Emissive materials; optional bloom pass retained but not active in default Performance. |
| Connection flows | Animated pulses along paths; plan status affects links. |

WebGL tests require a capable GPU-enabled browser. The current cloud browser displayed a clearly labelled user-supplied illustration fallback; it could not visually verify the genuine 3D canvas or FPS. The actual 3D is still available on compatible devices. No static image passed off as 3D.

## Photo provenance
All fourteen seeded listings have an illustrative real photograph, resized from Wikimedia Commons with per-image source/author/license linked in listing detail. See public/photos/credits.json for complete source references and terms; CC licenses can be viewed at https://creativecommons.org/licenses/. Two user-supplied images (Connected Community at Golden Hour, Pensive Student in Warm Study Light) are used as illustrations in fallback/community/story only, not as real product evidence. Real members can upload their own photos. Manufacturer/model unknown fields are explicitly recorded as not provided. Sources are illustrative, not evidence of possession or item condition.

## Quality gates
- Four main sections, no dedicated AI chatbot or voice, readable photo-led UI, one-click request form.
- Desktop cloud browser: confirmed Home (fallback), Exchange (including detail dialog and photo attribution), Explore (schematic), Community, computer request auto-matching, four simulated approvals. No live 3D inspection. Scheduling confirmed by backend test; in-browser save needs revalidation. Mobile layout CSS implemented, physical mobile testing outstanding.
- Automated local HTTP + engine suite: 16 passing reported tests. Hosted Worker/SQLite adapter suite: 10 passing reported tests, including request auto coordination, scheduling, photos and binary asset serving.
- Demo data is session-isolated; Kinora login required only for real community. Site access remains private, so judge sandbox cannot be accessed by outsiders until separately approved.
- Language selector translates primary navigation and selected copy; comprehensive Hindi localization incomplete.
- Geographic map is illustrative rather than GPS/live routing. No paid APIs or public submission.
