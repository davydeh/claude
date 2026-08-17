---
name: pandora-wizard
description: Scaffold a new project from the Pandora (Laravel 13 + Inertia + React) starter kit, optionally paired with the Atlas (Expo) mobile app, wired and verified end-to-end. Use when the user says "/pandora-wizard", "new laravel project", "new app from Atlas and Pandora", "bootstrap a new mobile project", or wants to scaffold either the backend alone or the mobile + backend pair. Run "/pandora-wizard deploy" to deploy an already-scaffolded app to Laravel Forge.
---

# Pandora Wizard

Scaffolds new projects from the Pandora starter kit, alone or paired with the Atlas Expo app.
Reuses each kit's `setup.sh` — never re-implement its steps. Adds URL wiring, API type sync,
and an auth round-trip gate for the paired mode. Never marches past a failed gate.

**Three modes** (read `$ARGUMENTS`):

| `$ARGUMENTS` | Mode | What runs |
|---|---|---|
| `api` | **backend only** | Phase A — one Laravel app, verified locally |
| `full` | **paired** | Phases 0–3 — Laravel backend + Expo app, verified together |
| `deploy` | **deploy continuation** | Phases 4–6 — against an already-scaffolded project |
| empty | ask | Ask backend-only or paired, then run that mode |

**Repos:** `git@github.com:davydeh/pandora.git` · `git@github.com:davydeh/atlas.git`

Default location: `~/projects`. Ask if the user wants somewhere else.

---

## What Pandora includes

- Laravel 13 + PHP 8.5 + Inertia v3 + React 19 + TypeScript 7
- Fortify (headless auth with 2FA/TOTP)
- Wayfinder (type-safe routing)
- Actions pattern for business logic
- UUID primary keys
- Vite+ with Bun, Oxlint
- PHPStan MAX + Rector + Pint strict + Pest v4
- Spatie backup, sitemap, image
- Flash messages with sonner toasts
- PWA support (service worker, manifest)
- S3 per-user storage isolation
- Feature flags (payment, invitation)
- GitHub Actions CI

Atlas adds an Expo app (SDK 56) wired to Pandora's Sanctum mobile API, with `sync-api-types`
and `verify-backend` scripts.

---

## Mode: backend only (`$ARGUMENTS` == "api")

### Phase A — Scaffold and verify one Laravel app

Ask for the **project name** (kebab-case, e.g. `my-saas-app`) if `$ARGUMENTS` carries no name.
Refuse to start if `<location>/<name>` already exists.

```bash
cd <location>
PROJECT_NAME=<name> bash <(curl -fsSL https://raw.githubusercontent.com/davydeh/pandora/main/setup.sh)
```

Non-interactive is preferred when an agent runs it — setting `PROJECT_NAME` skips every prompt,
including the agent-launch question. Omit `PROJECT_NAME` only when the user is at the keyboard.

The script does everything end-to-end: clone, rename/scrub identity (composer.json,
`.env.example` APP_NAME + APP_URL, webmanifest, README title), `cp .env.example .env` *before*
installing dependencies, `php artisan key:generate`, SQLite migrate, asset build, initial commit
— and finishes with a verification block that fails loudly if `.env` is incomplete, APP_KEY is
missing, migrations didn't run, or the build manifest is absent. If it fails, read its error
output and fix what it reports.

If the display name differs from the slug, switch both env files over. Quote the value —
Laravel's dotenv parser rejects an unquoted `APP_NAME` containing a space:

```bash
cd <name>
sed -i '' "s|APP_NAME=<name>|APP_NAME=\"<APP_NAME>\"|g" .env .env.example
php artisan db:seed --force   # dev admin, local only: davydeh@gmail.com / testpass
git add -A && git commit -q --amend --no-edit
```

Then report: available at `http://<name>.test` under Herd, `composer run dev` to start,
`composer test` to verify. Offer the remote wiring (`git remote add origin … && git push -u origin main`)
and ask whether they want to strip features they don't need (PWA, S3 storage, payment flags).

**Stop here.** Deploying a backend-only project follows the same Phase 4 as paired mode.

---

## Mode: paired (`$ARGUMENTS` == "full")

Layout — siblings, separate git remotes:

```
<location>/<slug>-api/      # Pandora backend (Herd serves http://<slug>-api.test)
<location>/<slug>-mobile/   # Atlas Expo app
```

Use the same bundle id in both repos: it's Atlas's `__BUNDLE_ID__` now, and later becomes
Pandora's `APPLE_CLIENT_ID` audience when Apple Sign-In is enabled (deferred — see Phase 6 and
`MANUAL_SETUP.md`). The local flow does not wire it into Pandora yet, so keeping it consistent
now just saves a re-key later.

### Phase 0 — Inputs & preflight

Ask for, in one message: **app display name**, **slug** (kebab-case), **bundle id**
(e.g. `com.you.acme`), and **location** (default `~/projects`).

Preflight — abort naming the missing tool if any fail:

```bash
php -v && composer --version && bun --version && git --version && npx expo --version
```

Refuse to start if `<location>/<slug>-api` or `<location>/<slug>-mobile` already exists — tell
the user to pick another slug, or to run `/pandora-wizard deploy` if they meant to continue.

### Phase 1 — Scaffold backend

Same as Phase A, with `<slug>-api` as the project name:

```bash
cd <location>
PROJECT_NAME=<slug>-api bash <(curl -fsSL https://raw.githubusercontent.com/davydeh/pandora/main/setup.sh)
cd <slug>-api
sed -i '' "s|APP_NAME=<slug>-api|APP_NAME=\"<APP_NAME>\"|g" .env .env.example
php artisan db:seed --force
git add -A && git commit -q --amend --no-edit
```

A fresh `main` already includes the Sanctum mobile API and the `/api/openapi.json` doc.

### Phase 2 — Scaffold mobile + wire local

```bash
cd <location>
git clone --depth 1 git@github.com:davydeh/atlas.git <slug>-mobile || \
  git clone --depth 1 https://github.com/davydeh/atlas.git <slug>-mobile
cd <slug>-mobile
APP_NAME="<APP_NAME>" APP_SLUG="<slug>" BUNDLE_ID="<BUNDLE_ID>" bash setup.sh
cp .env.example .env
```

`setup.sh` does not write `.env` — it bakes the chosen identity into `app.config.ts`'s
fallbacks. `.env.example` ships *example* identity values (`My App` / `my-app` /
`com.example.myapp`); left as-is in `.env` those env vars override the correct baked identity at
runtime. So **edit the four `EXPO_PUBLIC_*` lines already in `.env` in place** — replace the
existing lines, do not append, which would create duplicate keys:

```
EXPO_PUBLIC_API_URL=http://<slug>-api.test
EXPO_PUBLIC_APP_NAME=<APP_NAME>
EXPO_PUBLIC_APP_SLUG=<slug>
EXPO_PUBLIC_BUNDLE_ID=<BUNDLE_ID>
```

If `<location>` is not a parked Herd path, link the site so `.test` resolves:

```bash
cd <location>/<slug>-api && herd link <slug>-api
```

### Phase 3 — Local checkpoint (GATE)

Three automated gates first — each exits non-zero on failure, stop on the first that fails:

```bash
# 1. Backend reachable (openapi doc is exposed locally)
curl -fsS http://<slug>-api.test/api/openapi.json > /dev/null && echo "backend up"

# 2. Sync types from the local backend and commit them
cd <location>/<slug>-mobile
EXPO_PUBLIC_API_URL=http://<slug>-api.test bun run sync-api-types
git add src/types/api.ts && git commit -q -m "chore: sync API types from <slug>-api"

# 3. Prove the auth round-trip (hits the backend directly — no app or simulator needed)
EXPO_PUBLIC_API_URL=http://<slug>-api.test bun run verify-backend
```

Then a visual smoke check on the simulator. `bun run ios` is a long-running foreground process
— it builds, starts Metro, and stays attached — so run it in the background or a separate
terminal. It is NOT a command whose exit code gates the flow:

```bash
# 4. Boot Atlas on the iOS simulator (resolves Herd .test via the Mac's DNS — a physical
#    device would not). Backgrounded; watch for the login screen with no network errors.
cd <location>/<slug>-mobile && bun run ios &
```

All four must pass — the first three by exit code, the fourth by confirming the app reaches the
login screen without network errors. If `verify-backend` fails, read its per-step output: a
reachability failure is DNS/Herd (`herd link`, is the site served?); a signup failure is the
API/DB; an authed-read failure is token/Sanctum config. Fix before proceeding — do not deploy a
backend whose round-trip is unproven.

**Stop here.** Report: "Local stack verified against `http://<slug>-api.test`. Log in with the
seeded dev admin — `davydeh@gmail.com` / `testpass`. Start building. When you're ready to ship,
run `/pandora-wizard deploy`."

---

## Mode: deploy (`$ARGUMENTS` == "deploy")

Re-entrant, and works for both backend-only and paired projects. Detect what exists first;
never re-scaffold.

### Phase 4 — Deploy backend to Laravel Forge (manual GATE)

Locate the api project — and the mobile one if it exists. Ask for the slug/location if it isn't
obvious. Then hand off the dashboard steps, since Claude cannot click Forge:

> Deploy `<slug>-api` to Laravel Forge:
>
> 1. Push it to a Git remote if you haven't (`git remote add origin … && git push -u origin main`).
> 2. In Forge: create a site on a server, connect that Git repo, set the deploy branch.
> 3. Environment: set `APP_KEY` (copy from the local `.env`), `APP_URL=https://<your-domain>`,
>    `APP_ENV=production`, and the database vars. Keep `MAIL_MAILER=log` unless mail is set up.
> 4. Provision SSL (Let's Encrypt) and enable "Deploy".
> 5. In the deploy script (or via SSH), run `php artisan migrate --force`.
> 6. Paste the live `https://…` URL back here.

Wait for the live URL. `/api/openapi.json` will 404 in production by design — it's gated to
local/testing, and type sync already happened in Phase 3.

**Backend-only projects stop here.** Report the live URL and that migrations ran.

### Phase 5 — Re-wire & re-verify prod (GATE, paired only)

```bash
cd <location>/<slug>-mobile
# Point .env EXPO_PUBLIC_API_URL at the live URL, then:
EXPO_PUBLIC_API_URL=https://<live-host> bun run verify-backend
```

Must pass — reachability, signup, authed read, cleanup — against prod. No `sync-api-types` here.
If it's already wired and passing, this is a no-op.

### Phase 6 — EAS & handoff (paired only)

```bash
cd <location>/<slug>-mobile
bunx eas init   # writes extra.eas.projectId
```

Then point the user at `docs/MANUAL_SETUP.md` for the optional, deferred work: social sign-in
(Apple/Google client IDs), Sentry, PostHog, push (APNs/FCM), and store listings — all optional
at runtime, add as needed.

Report: "Deployed + wired. `<slug>-mobile` verifies against `https://<live-host>` and EAS is
initialized."
