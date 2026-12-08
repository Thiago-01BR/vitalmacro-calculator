# VitalMacro — Free TDEE, Calorie Deficit & Macro Calculator

A fast, mobile-responsive single-page Next.js (App Router) + React + Tailwind CSS application for calculating **BMR**, **TDEE**, **Calorie Deficit / Surplus Targets**, and **Daily Macronutrients** using the **Mifflin-St Jeor equation**.

## Features

- **Imperial & Metric Toggle**: Defaults to Imperial (`lbs`, `ft/in`) with seamless automatic conversion to Metric (`kg`, `cm`).
- **Science-Backed Math**: Mifflin-St Jeor BMR equation multiplied by standard activity factors (`1.2x` to `1.9x`), plus safe minimum calorie floor protection (`1,500 kcal` men / `1,200 kcal` women).
- **Goal-Tailored Targets & Presets**: Instant updates for **Lose Fat (-500 kcal)**, **Maintain Weight (0 kcal)**, and **Build Muscle (+300 kcal)** across **Balanced**, **High Protein**, and **Low Carb** macro splits.
- **Visual Dashboard**: Real-time calorie target, TDEE, BMR, weekly weight-change projection, stacked macro distribution bar, one-click **Copy Results**, and **Recalculate / Reset**.
- **Modular Monetization**:
  - Dynamic 2-card **"Recommended Next Step for Your Goal"** section configured in `src/config/affiliates.ts`.
  - Clean, CLS-safe Google AdSense placeholder slots in `src/components/AdSenseSlot.tsx`.
- **SEO & Compliance Ready**: Complete Open Graph metadata, JSON-LD `SoftwareApplication` + `FAQPage` schema, educational guide, peer-reviewed **Myths vs. Science** fact-check cards (`src/config/scienceMyths.ts`), 6-question FAQ accordion, and Privacy Policy / Terms of Use / Affiliate Disclosure modals.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

For production verification:

```bash
npm run lint
npm run build
```

## Customizing Affiliate Links

Open `src/config/affiliates.ts` and replace the placeholder `url` values under `lose_fat`, `maintain`, and `build_muscle` with your ClickBank hoplinks, Amazon Associates links (`?tag=yourtag-20`), or direct partner links.

## Customizing "Myths vs. Science" Cards

Open `src/config/scienceMyths.ts` to add or update evidence-based entries (for example, summaries and citations from OpenEvidence or PubMed). Cards support category filtering and expandable peer-reviewed citation drawers.

## Enabling Google AdSense

1. Add the AdSense script to `src/app/layout.tsx` using `next/script`.
2. Update `src/components/AdSenseSlot.tsx` following the commented instructions inside that file to render your `<ins className="adsbygoogle">` units.

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the project in [Vercel](https://vercel.com) (framework preset: **Next.js**).
3. Optionally set `NEXT_PUBLIC_SITE_URL` in Vercel Environment Variables to your production domain (e.g., `https://yourdomain.com`) for canonical and Open Graph URLs.
4. Click **Deploy**.
