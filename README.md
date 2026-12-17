# What Is Your Breath Trying to Tell You?

Mobile-first quiz funnel for an oral health brand. The free quiz is educational. It does not diagnose, cure, or treat gum disease, bad breath, or any medical condition.

The paid follow-up product is **The 30-Day Gum Health Reset**, shown at $27 with a compare-at price of $49. The code STAY10 is revealed only after a visitor tries to leave checkout.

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

1. Send “Your quiz result is ready”. For Pattern C, this first email must prioritize seeing a dentist and must not lead with the product.
2. Wait 1 day, then “The mouthwash trap”.
3. Wait 1 day, then “It was not the mouthwash”.
4. Wait 1 day, then “The unexpected win from tracking your gums”.
5. Wait 1 day, then “The probiotic I hesitate to recommend”.
6. Wait 2 days, then “Your $10 discount expires tonight”. Send STAY10 only in the exit-offer email, not in the first result email.

Use conditional content or separate groups if Pattern A, Pattern B, and Pattern C need different sequences.

If Sender is unavailable, the API logs the failure and the visitor still reaches `/result`.

## Scoring

Raw score is the sum of the nine answers. The maximum raw score is 44. Pattern assignment uses the normalized score `Math.round((raw / 44) * 100)`.

The number shown to the visitor is a concern score. It starts at 47 and rises with the raw score up to 100:

`47 + Math.round((raw / 44) * 53)`

The result and the locked reading show that number as a word rating. Because the displayed score starts at 47, the lowest rating is Raised:

- 47–59: Raised
- 60–74: Bad
- 75–89: Worse
- 90–100: Worst

- Pattern C is forced when question 9 is pain or swelling, or a loose tooth or bleeding that will not stop.
- Otherwise Pattern B is assigned when the gum-tag score is 8 or higher, or the normalized score is 18 or higher.
- Otherwise the result is Pattern A.

The gum-tag score is the sum of scores from answers tagged `gum`.

## Checks

```bash
npx tsc --noEmit
npm run check:scoring
npm run lint
npm run build
```

Before launch, submit a test lead with an email you control and confirm the subscriber, group, automation, and custom fields in Sender.
