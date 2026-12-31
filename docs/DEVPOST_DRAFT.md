# Devpost — draft, not submitted
**Division:** College+  
**Name:** Kinora  
**Tagline:** Together, we solve more.  
**Short description:** Kinora turns scattered neighbourhood resources, skills and travel plans into coordinated, consent-based assistance. Explore a living miniature, match a need, combine contributions, and track fulfilment.

## Inspiration
A student may need a working computer even when no neighbour can afford to donate an entire one. Someone has a damaged-screen laptop, someone has a spare display, another has a keyboard, and a fourth person knows how to check the setup. The resources exist but coordination is missing. Kinora makes this pattern discoverable, while respecting people's choice to help.

## What it does
Residents can lend, offer, exchange or volunteer; search nearby resources; and post needs. Kinora computes a plan and exposes missing parts. With approval it sends in-app invitations; owners accept or decline, and a requester schedules and confirms the handover. The interactive fictional neighbourhood ties inventory to locations; demand trends can generate collection campaign drafts. The what-if engine compares allocation policies without changing stock. No real external outreach occurs in demo.

## How we built it / technical implementation
Vanilla JavaScript, semantic HTML/CSS, Node.js, SQLite, hosted D1 Worker and Three.js. Shared deterministic matching uses explicit resource tags, availability, route/time and category constraints. Computer plans combine parts and check advertised display compatibility, with real-world inspection required. Forecasts use exponential smoothing plus trend, with a mean-absolute-error illustration. Fair allocation weights unmet fulfillment fractions and urgency; transactional or optimistic compare-and-swap updates protect inventory from conflicting reservations. Original Blender procedural geometry and PBR materials create a living city and an aerial map with projected markers. The same actual application serves judges and members. Demo sessions are anonymous, fictional and isolated with independent reset; optional real accounts join invite-based communities and individual consent applies.

## Challenges / accomplishments
Combining distinct resources without falsely claiming compatibility, safely handling rejection and competing bookings, and creating a useful no-WebGL fallback. We fixed a hidden form-id bug through end-to-end QA, hardened duplicate fulfilment, and tested 35 automated test counts across local and hosted adapters. The forecast example calculates 36 expected textbooks, 15 available and 21 missing. Under identical illustrative 15-item capacity, balanced allocation has Jain's fairness index 0.977 vs 0.544 for FIFO; FIFO serves one group completely while the balanced method spreads limited items. These are reproducible fictional scenario results, not measured social impact.

## Originality and community impact
The project combines collaborative solution assembly, route-compatible voluntary help, transparent inventory, need forecasting, consent, and human-approved campaigns in one interface rather than simply listing offers. The design aims to help neighbourhoods (including mohallas) discover capacity among their own members and reduce waste. It has not been deployed to or validated with real communities.

## Technologies
JavaScript, HTML, CSS, Node.js, SQLite, Cloudflare D1/Workers, Three.js, Blender, Lucide, deterministic matching, statistical smoothing, fairness simulation, Git.

## What's next
Validate with consenting communities, complete translation/accessibility testing, implement verified moderation and identity processes, integrate an explicitly authorized multimodal endpoint, improve real route matching and forecasting with consented real data, and measure actual outcomes. Live photo inference is not enabled; manual photo listing works. This is not an emergency transport service.

## AI-assisted development disclosure
AI assistance was used for ideation, implementation, visual design exploration, debugging and documentation. The decision engine is deterministic; hosted multimodal inference is unconfigured. All example records and images representing local places are illustrative. No simulated users, donations or rides are represented as genuine real-world results. Entrant should disclose additional tools used and confirm all statements against official rules.

## Try it / judge instructions
Website: https://kinora-community.sandyelm16384.chatgpt.site/?demo=1 (private until approved; verify external access before entering link). GitHub: [pending genuine repository import/publication]. Video: [pending; personal narration]. Follow JUDGE_GUIDE.md; five-minute steps for computer, clinic ride, campaign, and allocation conflict. Select Demo in the header for quick actions and Reset demo. No developer credentials or real personal details needed once access is approved.

## Official links and requirements to check
- https://cosmohacks.devpost.com/
- https://cosmohacks.devpost.com/rules
- https://www.cosmohacks.com/judging.html
- https://www.cosmohacks.com/builder-guide.html
Previous rules review identified 2–3 minute demo, College+ division in opening, and public GitHub repository with genuine commit history and AI disclosure. Verify final signed-in form, actual bonus eligibility/evidence and live deadlines before submitting. Do not fabricate video viewing or session reflections; complete applicable tasks honestly. No video or final application created/submitted here.

## Competitive review (public descriptions only, not verified video playback)
Potential comparison links from prior research: 
- Bisik Prep — https://www.youtube.com/watch?v=Av0LFFAMRTg
- Trinashree — https://devpost.com/software/trinashree
- TrueMark — https://devpost.com/software/truemark
- CollegeFit — https://devpost.com/software/collegefit-04wgrf
- Campus Compass — https://devpost.com/software/campus-compass-o0buhe
These public descriptions are useful for comparing presentation, scope and demonstrated workflows; they do not establish relative ranking or verified working functionality. Kinora's strongest evidence is runnable multi-contributor matching, clear state transitions, dynamic allocation and original architecture. Weaknesses are unconfigured multimodal inference, fictional-only impact, partial Hindi, and missing public access/video. No claim of 100/100 or first place.
