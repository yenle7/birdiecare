# Build notes: Birdiecare MVP — Phases 0, 1, 2
**Ticket:** birdiecare-mvp | **Date:** 2026-06-10

## Decisions made during build

- **Tailwind v4 (not v3)**: the installed `tailwindcss` package is v4, which uses CSS-based `@theme {}` blocks instead of `tailwind.config.ts` for token definitions. The `tailwind.config.ts` still exists (for IDE tooling) but the CSS file is the source of truth. Switched PostCSS plugin from `tailwindcss` to `@tailwindcss/postcss`.
- **`yarn` installed per-user** via `~/.npm-global` (no system-level write access). The `package.json` scripts use `vitest run` directly; `test_command` in `agents.config.json` updated to `yarn test`.
- **`vite.config.ts`** uses `/// <reference types="vitest/config" />` triple-slash to get the `test` key type in `defineConfig` — this is the Vitest-recommended approach for Vite 5+.
- **`src/vite-env.d.ts`** with `/// <reference types="vite/client" />` provides CSS module side-effect import declarations.
- **OTP resend flow**: uses `sessionStorage` keys (`birdie_otp_pending`, `birdie_otp_email`) so the OTP input screen survives app kill/reopen (eng-review footgun §OTP session continuity).
- **B12Step**: "Yes — my prenatal" and "Yes — I take separate B12" both set `supplement_b12 = true`; "No / Not sure" sets `null`. Both Yes options share a pressed state.
- **`OnboardingRouter`**: uses a `steps[]` array computed from current inputs (vegan flag inserts 'b12' step). The 'compute' step is excluded from dot-progress indicators. Back nav from 'b12' to 'diet' is handled by `handleDietChange` if vegan is deselected mid-flow.
- **`AuthGate`**: after OTP verify, `supabase.auth.onAuthStateChange` fires automatically — no manual `setState` call needed in `EmailStep.onAuthenticated`. The `resolveState` function checks for a complete profile (non-null `nutrient_targets`) to route onboarding vs dashboard.
- **`computeTargets` stub**: returns hardcoded NIH ODS base values (no personalization). EER placeholder is 2000 kcal. All values are per-nutrient comments with source citations. TODO marked for Phase 3a.

## Deviations from the spec

- **`agents.config.json` `stack_hints`**: updated from "React Native" to "React 19, Vite, TypeScript, Tailwind CSS v4, Supabase JS v2, Vitest" (eng-review blocker #1). `test_command` changed from `yarn vitest run` to `yarn test`.
- **`daily_logs` unique constraint**: removed `created_at` from the constraint per eng-review blocker #3 — the migration has no uniqueness constraint on `(user_id, log_date, food_id)`, only the performance index. Debounce (300ms) in tap handler handles double-tap (Phase 4).
- **Protein formula**: Phase 3a stub hardcodes 71g; the real `Math.max(71, ...)` guard will be in Phase 3a per eng-review blocker #2.
- **WeightsStep design**: plan mockup shows pre-pregnancy weight only on this screen with a "Skip — use average" affordance. Built as two steppers (pre + current) on one screen per plan §2.5 text. The mockup was inconsistent with the spec text; spec text wins.
- **`StepShell`** added as a shared layout wrapper (not in the spec's component list, but necessary to avoid duplicating the progress/nav bar in each step).

## Leftover TODOs

- **`computeTargets` stub**: replace with real personalized formula in Phase 3a. See `src/lib/nutrition/targets.ts` TODO comment.
- **`upsertProfile` in `queries.ts`**: fully implemented — no stub. Phase 2.8 done.
- **Dashboard placeholder**: `App.tsx` shows a "Dashboard coming in Phase 4" placeholder.
- **`tailwind.config.ts`**: kept for IDE tooling but not read by PostCSS at build time in v4. Can be removed or kept as documentation.
- **Supabase migration**: Yen must apply `supabase/migrations/001_initial_schema.sql` manually via the Supabase dashboard SQL editor. See "What Yen must do manually" below.
- **Email OTP**: Yen must enable email OTP in Supabase Auth dashboard (Auth > Providers > Email: enable "Email OTP" or confirm OTP delivery is on). Check "Confirm email" setting matches intended flow.

## Files touched

```
Phase 0:
  package.json, yarn.lock, tsconfig.json, tsconfig.app.json, tsconfig.node.json
  vite.config.ts, tailwind.config.ts, postcss.config.js, index.html
  .env.example, .gitignore, .claude/agents.config.json
  src/main.tsx, src/App.tsx, src/vite-env.d.ts
  src/styles/index.css
  src/test/setup.ts, src/test/smoke.test.ts

Phase 1:
  src/lib/supabase/client.ts, src/lib/supabase/queries.ts
  src/types/index.ts
  src/components/onboarding/EmailStep.tsx
  src/components/layout/AuthGate.tsx
  supabase/migrations/001_initial_schema.sql

Phase 2:
  src/lib/date/pregnancyWeek.ts
  src/lib/nutrition/targets.ts  (computeTargets stub)
  src/components/primitives/{Button,Chip,NumberStepper,DotProgress,SegmentToggle}.tsx
  src/components/layout/OnboardingRouter.tsx
  src/components/onboarding/{StepShell,DueDateStep,WeightsStep,HeightStep,AgeStep,
    ActivityLevelStep,DietStep,B12Step,ComputeTargetsStep}.tsx
  src/App.tsx (updated)
  src/components/layout/AuthGate.tsx (updated)
```

## Test status

- `src/test/smoke.test.ts`: passes (1/1)
- `yarn build` (tsc + vite): clean, no errors or warnings across all 3 phases
- No component-level tests yet — Phase 3a will add 15 nutrition unit tests

## Handoff
**Next:** /review, then /qa
**Open questions for the human:**
1. **Supabase project**: Create it at supabase.com, copy URL + anon key to `.env.local`. Then apply `supabase/migrations/001_initial_schema.sql` via SQL Editor.
2. **Email OTP**: In Supabase Auth dashboard, confirm email OTP is enabled (Auth > Providers > Email). The `signInWithOtp` call uses 6-digit codes, not magic links.
3. **Tailwind v4 `@utility`**: The `pb-safe` custom utility uses the v4 `@utility` directive. If the IDE shows errors on this, it's a Tailwind Language Server version mismatch — the build output is correct.
