# Kinora — Together, we solve more

[Open the public interactive application](https://kinora-community.sandyelm16384.chatgpt.site/?demo=1) — no account needed. Judge data is fictional and session-isolated.

## Complete source, exact Git history
The [verified Git bundle](https://github.com/shivamsatyam932/Kinora/blob/main/Kinora_0.4.1_Public_Source.bundle) is a downloadable copy of the complete app source and six original/documentation commits (including rollback versions). **The source archive is public; the individual source files are not yet imported into the repository's default branch.** The exact release commit is `529a6c054d3894c0bf93e2b25c0fff51fc33c809`. Download the bundle, then:

```sh
git clone -b main Kinora_0.4.1_Public_Source.bundle Kinora
cd Kinora
node server.mjs
```

Open http://localhost:3000. Node.js 22.13+ is required. On Windows you can also launch START_KINORA.cmd. The complete README, technical docs, test suite, judge guide (docs/JUDGE_GUIDE.md) and Devpost draft are inside the bundle. The code contains no runtime database or API credentials.

To import the actual files and genuine history into this GitHub repository, the repository owner can run from that clone after signing in to GitHub CLI or Git Credential Manager:

```sh
git remote set-url origin https://github.com/shivamsatyam932/Kinora.git
git push -u origin main:release-0.4.1
```

Then choose `release-0.4.1` as the default branch in GitHub Settings. This is an ordinary non-destructive push; do not rewrite unrelated history.

## Verified public release
Public external browser: no sign-in, computer and clinic ride matched through simulated consent and scheduling, persistence, reset, map, forecast and allocation screens. Separate anonymous public API sessions verified resource creation, matching, persistence, isolation, independent reset and blocked real-mode writes. 21 local and 14 generated Worker test counts passed. Real-world activity is not claimed; hosted multimodal inference remains unconfigured, and the cloud browser used a labelled WebGL fallback.

Approach: shared deterministic matching, component assembly, route-time matching, statistical forecasts, fair allocation, consent, in-app messages, and SQLite / hosted D1 persistence. Original Three.js miniature and architectural map. No paid services used. No competition submission made.
