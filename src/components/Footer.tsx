'use client';

import { Activity } from 'lucide-react';
import { useState } from 'react';
import { LegalModal, type LegalDocumentType } from '@/components/LegalModal';

export function Footer() {
  const [activeDoc, setActiveDoc] = useState<LegalDocumentType | null>(null);

  return (
    <>
      <footer className="mt-16 border-t border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-md">
              <div className="flex items-center gap-2 text-slate-900">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-white">
                  <Activity className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="font-display text-base font-bold">
                  VitalMacro
                </span>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-500">
                Educational TDEE, calorie deficit, and macronutrient calculator
                powered by the Mifflin-St Jeor equation. Not intended as medical
                advice.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-600 sm:gap-6">
              <button
                type="button"
                onClick={() => setActiveDoc('privacy')}
                className="py-1 transition-colors hover:text-emerald-700"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setActiveDoc('terms')}
                className="py-1 transition-colors hover:text-emerald-700"
              >
                Terms of Use
              </button>
              <button
                type="button"
                onClick={() => setActiveDoc('affiliate')}
                className="py-1 transition-colors hover:text-emerald-700"
              >
                Affiliate Disclosure
              </button>
            </div>
          </div>

          <div className="mt-8 flex flex-col justify-between gap-2 border-t border-slate-200/80 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
            <p>
              © {new Date().getFullYear()} VitalMacro. All rights reserved.
            </p>
            <p>
              Calculations run 100% locally in your browser for privacy.
            </p>
          </div>
        </div>
      </footer>

      <LegalModal activeDoc={activeDoc} onClose={() => setActiveDoc(null)} />
    </>
  );
}
