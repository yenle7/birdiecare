# Birdiecare — Product Requirements Document (MVP)

**Domain:** birdiecare.co
**Parent brand:** Birdie (sister product: Birdieplay)
**Document version:** v1.0 (MVP scope)
**Status:** Pre-build

---

## 1. The product in one sentence

Birdiecare is a pregnancy nutrition tracker that helps moms hit the 8 nutrients that matter most — without the burden of meal logging, calorie counting, or grams.

## 2. Why this product

Pregnant women care intensely about a small set of nutrients (folate, iron, DHA, choline, calcium, vitamin D, iodine, protein), but most existing apps treat pregnancy nutrition as a checkbox feature buried inside calorie-counting tools. Research consistently shows pregnant women under-consume these specific nutrients despite using prenatal vitamins. The opportunity is a focused, calm, evidence-based product that answers one question every day: did the things that matter happen?

The product is a wedge into a longer roadmap covering the first 1000 days (conception through age 2), but MVP is scoped to pregnancy only.

## 3. Target user

- Primary: women in the United States, ages 25–40, currently pregnant or trying to conceive
- Secondary: women planning pregnancy in the next 6 months, postpartum/breastfeeding moms (future scope)
- Anti-target: bodybuilders, calorie-counters, weight-loss seekers — not the right product for them

The user is health-conscious but time-poor, often anxious about pregnancy outcomes, and frustrated by the meal-logging burden of existing tools. She does not want to count grams.

## 4. Core thesis

- Tracking by **nutrient goal** beats tracking by **food intake**. The user wants to know if she covered her targets, not what her macros were.
- **Hit-the-target tracking** beats precision tracking. "Did you have leafy greens today?" matters more than "exactly how many micrograms of folate."
- **Stage-aware priorities** beat static dashboards. The headline nutrient at week 8 is different from week 32.
- **30 seconds a day** beats a comprehensive food diary. If it takes longer, retention dies.

## 5. MVP scope (what ships)

### 5.1 Onboarding
- Due date entry (single field, calculates current week)
- Trimester confirmation
- Dietary restrictions (vegetarian, vegan, lactose intolerant, gluten-free, pescatarian)
- Conditions affecting nutrition (gestational diabetes, anemia history, hyperemesis) — checkbox only, not a medical diagnosis
- Prenatal vitamin: yes/no, what brand (free text optional)

### 5.2 Daily home screen ("Today")
- Current week + trimester at the top
- "Today's priority" card highlighting one nutrient based on stage and recent gaps
- 8 nutrient rows: folate, iron, choline, DHA, calcium, vitamin D, iodine, protein
- Each row shows: name, status (X of Y servings, or covered ✓), progress bar
- Hydration tracker (separate from the 8 nutrients)
- Prenatal vitamin tracker (single tap)

### 5.3 Tap-to-log screen
- Foods organized **by nutrient** (not by food group, not alphabetically)
- 3–5 food cards per nutrient, each card = 1 serving
- Tapped foods turn green and show "tapped" label
- Completed nutrients collapse into a single "covered ✓" row to free space
- A food can credit multiple nutrients in one tap (e.g., salmon = DHA + choline + vitamin D)
- Filtered by user's dietary restrictions (vegan moms never see beef)

### 5.4 "Can I eat this?" search
- Search box across ~200 commonly-questioned foods
- Each result shows: clear yes / limit / avoid verdict, one-line reason, source citation
- Top categories at launch: deli meat, fish (mercury), soft cheese, sushi, caffeine, alcohol, herbal tea, raw eggs, sprouts
- Source database seeded from FDA, ACOG, and AAP guidance

### 5.5 Weekly summary
- Sent every Sunday morning (push + optional email)
- Shows: nutrients hit consistently, nutrients missed, one specific suggestion for the coming week
- Lightweight grocery suggestion: 3–5 items to add to the next shop based on gaps

### 5.6 Stage-aware behavior
- Trimester 1 (weeks 1–13): folate, choline, hydration emphasized; nausea-friendly food suggestions
- Trimester 2 (weeks 14–27): iron, calcium emphasized; calorie target +340/day
- Trimester 3 (weeks 28–40): DHA, iron emphasized; calorie target +450/day; constipation-aware food suggestions
- Priority nutrient on "Today" card shifts automatically by week

### 5.7 Account
- Email + password OR Apple/Google sign-in
- Account is a **Birdie account** — same credentials work for Birdieplay
- Subscription state visible in Settings

## 6. Explicitly out of scope for MVP

- Postpartum and breastfeeding tracking (v2)
- Infant and toddler tracking (v3)
- Recipe library — partner or skip entirely at MVP
- Meal photos / barcode scanning
- Calorie counting
- Weight tracking
- Community / forum features
- Doctor / RD chat
- Symptom logging beyond what's needed for food suggestions
- Pediatrician export / health record integration
- Apple Health / wearable integrations
- Multiple pregnancy support (twins, etc.) — defer
- Localization beyond English

## 7. Data model (high-level)

### Nutrient targets
For each nutrient, store: target unit (servings/day), trimester adjustment, foods that qualify. Example:

| Nutrient | Trimester 1 | Trimester 2 | Trimester 3 | Notes |
|---|---|---|---|---|
| Folate | 2 servings | 2 servings | 2 servings | Prenatal usually covers; food bonus |
| Iron | 2 servings | 3 servings | 3 servings | Heme iron more bioavailable |
| Choline | 3 servings | 3 servings | 3 servings | 1 egg ≈ 150mg of 450mg target |
| DHA | 1 serving | 1 serving | 1 serving | Fatty fish or supplement |
| Calcium | 3 servings | 3 servings | 3 servings | Dairy or fortified alternative |
| Vitamin D | 1 supplement | 1 supplement | 1 supplement | Hard to get from food |
| Iodine | covered by prenatal | covered by prenatal | covered by prenatal | Iodized salt secondary |
| Protein | 3 servings | 4 servings | 4 servings | Palm-sized portions |

### Food library
~100 foods at launch. Each food has:
- Display name, default serving size description, optional emoji or icon
- Array of nutrients credited (with relative weight: full / partial)
- Dietary tags (vegan, vegetarian, pescatarian, contains-dairy, contains-gluten)
- Safety flags (e.g., salmon = limit 2–3x/week)
- Optional note shown on tap

### "Can I eat this" database
~200 foods at launch. Each entry has:
- Food name + common synonyms (search index)
- Verdict: yes / limit / avoid
- One-sentence reason
- Source (ACOG / AAP / FDA / NIH)
- Optional limit details (e.g., caffeine: under 200mg/day)

## 8. Tech stack (recommended)

This is a recommendation, not a hard requirement. The team should adjust based on existing skills.

- **Frontend (web landing):** Static HTML/CSS, hosted on Vercel or Cloudflare Pages
- **Frontend (app):** React Native + Expo (single codebase for iOS/Android)
- **Backend:** Supabase (auth, database, edge functions) — fast to ship, handles Birdie shared account natively
- **Database:** Postgres (via Supabase)
- **Push notifications:** Expo Notifications
- **Analytics:** PostHog (free tier, privacy-respecting)
- **Email:** Resend or Postmark
- **Payments:** RevenueCat (handles iOS/Android subscriptions cleanly)

## 9. Monetization

- 14-day free trial, no card required
- Subscription pricing TBD (suggested anchor: $7.99/month or $59/year)
- Subscription is **shared with Birdieplay** — one membership, both apps
- Pricing model decision deferred — see open questions

## 10. Compliance & legal

- App is informational, not medical advice. Disclaimer required in onboarding and footer.
- All nutrient claims cite sources (ACOG, AAP, NIH, FDA)
- HIPAA does NOT apply (consumer wellness app, not a covered entity)
- Privacy policy required; collect minimum data (no health records, no insurance info)
- Terms of service must clarify that the product does not replace prenatal care
- "Can I eat this?" entries should always include "consult your provider" caveat for borderline cases
- Avoid claims about specific health outcomes ("prevents X," "guarantees Y")

## 11. Success metrics (MVP)

| Metric | Target by month 3 |
|---|---|
| Signups (waitlist + free trial) | 1,000 |
| Trial → paid conversion | 15% |
| Day-7 retention (free trial users) | 50% |
| Day-30 retention (paid users) | 70% |
| Daily active users / total | 40% |
| Avg taps per active day | 4–8 |
| Weekly summary open rate | 50% |

## 12. Risks & mitigations

| Risk | Likelihood | Mitigation |
|---|---|---|
| Pregnancy nutrition is high-stakes; bad advice creates legal exposure | Medium | Cite every claim; add disclaimers; have an RD review content before launch (post-MVP if budget tight) |
| Nutrient targets vary by individual (BMI, conditions); generic targets may be wrong for some | Medium | Onboarding asks about conditions; flag users with high-risk profiles to consult their provider |
| Solid Starts owns the early-feeding space; we may collide as we expand to postpartum | Medium | Stay differentiated by leading with mom's nutrition during pregnancy (their gap), only handle infant feeding in v3+ |
| Most pregnancy apps fail at retention because pregnancy ends in ~9 months | High | Plan postpartum + breastfeeding extension before MVP launch so the path forward is clear |
| ACOG/NIH guidelines change; data goes stale | Low | Source files are versioned; quarterly review process |

## 13. Open questions

1. Pricing — monthly vs annual emphasis, exact dollar amount, family plan?
2. Can we get a registered dietitian or OB-GYN as a paid advisor before launch? (Strongly recommended)
3. How does the Birdie shared account technically work — single auth across two separate apps, or one app with two product surfaces?
4. Should the "Can I eat this?" search be free / unlocked, used as a top-of-funnel hook?
5. What's the launch geography — US only, or US + Canada + UK + AU at MVP?
6. Push notification strategy — daily reminder time, frequency, message tone?
7. Do we need WIC / Medicaid awareness in the UI given the demographic split?

## 14. Build sequence (suggested)

**Week 1–2:** Landing page + waitlist + brand system finalized
**Week 3–4:** Database schema + nutrient/food library content seeded
**Week 5–8:** Core app (onboarding, daily home, tap-to-log)
**Week 9–10:** "Can I eat this?" search + weekly summary
**Week 11:** Payment integration + Birdie shared account
**Week 12:** Beta with 50 users (recruited from waitlist)
**Week 13–14:** Iterate based on beta feedback
**Week 15+:** Public launch

## 15. The landing page (this MVP file)

The accompanying `index.html` file is the production landing page for birdiecare.co. It is designed to:

- Convert visitors into the 14-day free trial signup flow
- Establish brand tone (warm, caring, informed — not clinical, not anxious-making)
- Demonstrate the product's core mechanic via a phone mockup in the hero
- Walk through the 3-step "how it works" with inline visuals
- List the 6 features that matter
- Compare against generic meal-tracking apps (without naming competitors)
- Provide trust signals (ACOG / AAP / NIH alignment)
- Lightly reference Birdieplay in the footer only

The page is a single HTML file with inline CSS and SVG. No JS dependencies. Drop into any static host (Vercel, Cloudflare Pages, Netlify, S3+CloudFront).

---

*End of PRD.*
