import { ArrowUpRight, CheckCircle2, Sparkles } from 'lucide-react';
import {
  AFFILIATE_RECOMMENDATIONS,
  GOAL_RECOMMENDATION_META,
} from '@/config/affiliates';
import type { Goal } from '@/types/calculator';

interface AffiliateRecommendationsProps {
  goal: Goal;
}

export function AffiliateRecommendations({
  goal,
}: AffiliateRecommendationsProps) {
  const recommendations = AFFILIATE_RECOMMENDATIONS[goal];
  const meta = GOAL_RECOMMENDATION_META[goal];

  return (
    <section
      aria-labelledby="recommended-next-step-heading"
      className="mt-8 rounded-2xl border border-emerald-100 bg-gradient-to-b from-emerald-50/60 to-white p-5 shadow-sm sm:p-7"
    >
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            {meta.headingNote}
          </div>
          <h2
            id="recommended-next-step-heading"
            className="mt-2.5 font-display text-xl font-bold tracking-tight text-slate-900 sm:text-2xl"
          >
            Recommended Next Step for Your Goal
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-slate-600">
            {meta.subtitle}
          </p>
        </div>

        <span className="shrink-0 text-[11px] font-medium uppercase tracking-wider text-slate-400">
          Affiliate Partner Picks
        </span>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
        {recommendations.map((item) => (
          <article
            key={item.id}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
                  {item.category}
                </span>
                <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
                  {item.badge}
                </span>
              </div>

              <h3 className="mt-3 font-display text-lg font-bold text-slate-900">
                {item.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>

              <ul className="mt-4 space-y-2">
                {item.highlights.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2 text-xs font-medium text-slate-700 sm:text-sm"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-slate-100 pt-4">
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
              >
                {item.ctaText}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
