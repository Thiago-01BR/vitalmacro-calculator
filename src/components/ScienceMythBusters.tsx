'use client';

import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  FlaskConical,
  XCircle,
} from 'lucide-react';
import { useState } from 'react';
import {
  SCIENCE_CATEGORIES,
  SCIENCE_MYTHS,
  type ScienceCategory,
} from '@/config/scienceMyths';

export function ScienceMythBusters() {
  const [selectedCategory, setSelectedCategory] = useState<
    'All' | ScienceCategory
  >('All');
  const [openCitationIds, setOpenCitationIds] = useState<
    Record<string, boolean>
  >({});

  const visibleItems =
    selectedCategory === 'All'
      ? SCIENCE_MYTHS
      : SCIENCE_MYTHS.filter((item) => item.category === selectedCategory);

  const toggleCitations = (id: string) => {
    setOpenCitationIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="science-myths"
      aria-labelledby="science-myths-heading"
      className="scroll-mt-20 border-t border-slate-200/80 pt-12 sm:pt-16"
    >
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-200">
            <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
            Peer-Reviewed Fact Checks
          </span>
          <h2
            id="science-myths-heading"
            className="mt-3 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl"
          >
            Fitness & Nutrition Myths vs. Science
          </h2>
          <p className="mt-2 text-base leading-relaxed text-slate-600">
            Skip conflicting social-media advice. Every takeaway below is
            grounded in randomized controlled trials, MRI hypertrophy studies,
            and clinical meta-analyses.
          </p>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div
        role="group"
        aria-label="Filter myths by category"
        className="mt-6 flex flex-wrap gap-2"
      >
        {SCIENCE_CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              aria-pressed={active}
              className={`min-h-[40px] rounded-full border px-4 py-1.5 text-xs font-semibold transition-all sm:text-sm ${
                active
                  ? 'border-emerald-600 bg-emerald-600 text-white shadow-sm'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Myth vs. Science Cards Grid */}
      <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
        {visibleItems.map((item) => {
          const isOpen = Boolean(openCitationIds[item.id]);
          const isMyth = item.verdict === 'Myth';
          const citationsPanelId = `citations-${item.id}`;

          return (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md sm:p-6"
            >
              <div>
                {/* Header Row: Category & Verdict */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    {item.category}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                      isMyth
                        ? 'border-rose-200 bg-rose-50 text-rose-700'
                        : 'border-amber-200 bg-amber-50 text-amber-800'
                    }`}
                  >
                    {isMyth ? (
                      <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <AlertTriangle
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                    )}
                    {isMyth ? 'Busted Myth' : 'Nuanced Science'}
                  </span>
                </div>

                {/* Popular Myth Claim */}
                <div className="mt-3.5 rounded-xl border border-slate-200/80 bg-slate-50/80 p-3.5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Common Claim
                  </p>
                  <h3 className="mt-1 font-display text-base font-bold leading-snug text-slate-900">
                    &ldquo;{item.myth}&rdquo;
                  </h3>
                </div>

                {/* Scientific Evidence Block */}
                <div className="mt-3.5 rounded-xl border border-emerald-200/80 bg-emerald-50/50 p-3.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                    What the Evidence Shows
                  </div>
                  <p className="mt-1 text-sm font-bold text-slate-900">
                    {item.evidenceHeadline}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {item.summary}
                  </p>
                </div>

                {/* Practical Takeaway */}
                <p className="mt-3.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
                  <span className="font-bold text-slate-900">
                    Practical Takeaway:{' '}
                  </span>
                  {item.practicalTakeaway}
                </p>
              </div>

              {/* Expandable Peer-Reviewed Citations */}
              <div className="mt-4 border-t border-slate-100 pt-3">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={citationsPanelId}
                  onClick={() => toggleCitations(item.id)}
                  className="flex min-h-[38px] w-full items-center justify-between gap-2 rounded-lg px-1.5 py-1 text-left text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-50 hover:text-emerald-700"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <BookOpen className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                    Peer-Reviewed Sources ({item.citations.length})
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-emerald-600' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <ul
                    id={citationsPanelId}
                    className="mt-2 space-y-2 rounded-xl bg-slate-50 p-3 text-xs leading-relaxed text-slate-600"
                  >
                    {item.citations.map((citation) => (
                      <li key={`${citation.authors}-${citation.year}`}>
                        <span className="font-semibold text-slate-800">
                          {citation.authors} ({citation.year}).
                        </span>{' '}
                        <em>{citation.title}.</em>{' '}
                        <span className="font-medium text-emerald-700">
                          {citation.journal}
                        </span>
                        .
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
