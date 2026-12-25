# Over 85% of Women Aged 35–59 in Perimenopause Didn’t Recognize These 7 Hidden Signs at First

Mobile-first quiz funnel for MenoWise, a perimenopause education brand. The free quiz is educational. It does not diagnose, cure, or treat perimenopause or any other condition.

After the quiz, the answers are analyzed for a few seconds. The result stays blurred until the visitor enters a name and email. The reading itself is free.

The paid follow-up product currently uses the working title **The Stage Guide**, shown at $27 with a compare-at price of $47. The name can change later. The code STAY10 is revealed only after a visitor tries to leave checkout.

## Characters and images

The seven women on the site are fictional and were created with AI. One stands for each of the seven signs the quiz asks about. They are defined in `lib/characters.ts`, along with the question and result pattern each one appears beside. Use them only for a thought or a scenario, never as a customer, reviewer, or clinician. The footer and the FAQ say so.

- `public/images/woman-*.webp`: portraits
- `public/images/face-*.webp`: small face crops for avatars
- `public/images/scene-*.webp`: everyday scenes
- `public/images/cast-together.webp` and `og-named.jpg`: the group, and the link preview
- `public/images/stage-guide-product.webp`: The Stage Guide

Landing copy (signs, moments, FAQ) lives in `lib/landing.ts`. The FAQ structured data is built from the same list.

## Local setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy the same commit to Vercel and Render

Both platforms should watch the GitHub repo `marcbz/Oral-Health` and deploy the `main` branch. A push to `main` then builds that same commit on both.

Vercel:

- Framework Preset: Next.js
- Root Directory: empty
- Output Directory override: off
- `vercel.json` sets the framework to Next.js so a preset of Other cannot serve only the `public` folder

Render:

- Branch: `main`
- Root Directory: empty
- Build Command: `npm ci && npm run build`
- Start Command: `npm start`
- `render.yaml` describes the same service. A Blueprint uses that file. A manually created service still needs these dashboard values.

After either platform finishes, `/` should return the quiz page. Image URLs under `/images/` working while `/` returns 404 means Vercel is serving `public` as a static folder instead of the Next.js app.

## Environment variables

| Name | Where it is used |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL and metadata |
| `NEXT_PUBLIC_CHECKOUT_URL` | Product checkout. If empty, CTAs go to `/offer` |
| `NEXT_PUBLIC_META_PIXEL_ID` | Optional Meta Pixel |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Optional GA4 |
| `SENDER_API_TOKEN` | Server-only Sender.net token |
| `SENDER_GROUP_ID` | Sender group that starts the welcome automation |
| `SENDER_API_URL` | Defaults to `https://api.sender.net/v2/subscribers` |

The Sender token is read only in `/api/lead`. It is never sent to the browser.

## Sender.net setup

Create these custom fields before launch:

- `pattern`
- `score`
- `quiz_answers`
- `consent`
- `source`
- `last_quiz_at`

Create a group for quiz leads and set its ID as `SENDER_GROUP_ID`.

Start the automation with **Subscriber joins a group**, using that same group. Suggested sequence:

1. Send “Your stage reading is ready”. Lead with the free reading, not the product.
2. Wait 1 day, then a short note on what to track for that pattern.
3. Wait 1 day, then the appointment note.
4. Wait 2 days, then offer the working-title guide.
5. Send STAY10 only in the exit-offer email, not in the first result email.

Use conditional content if the stage patterns need different sequences.

If Sender is unavailable, the API logs the failure and the visitor still reaches `/result`.

## Scoring

The stage pattern comes from the short cycle questions, in this order:

- Surgery, treatment, or a hormonal IUD: changed-cycle pattern
- 12 months since the last period: after-periods pattern
- A skipped period: later-stage pattern
- Hard to tell, or a change with no clear shorter or longer cycle: hard-to-read pattern
- Shorter or longer cycles: early-stage pattern
- No change: still-regular pattern

Sleep, heat, mood, focus, joints, and the lab answer add a symptom load: Light, Noticeable, or Heavy. The number stored with the lead is that load scaled from 0 to 100. The result page shows the pattern, the load, and the changes that showed up. It does not show a concern rating.

## Checks

```bash
npx tsc --noEmit
npm run check:scoring
npm run lint
npm run build
```

Before launch, submit a test lead with an email you control and confirm the subscriber, group, automation, and custom fields in Sender.
