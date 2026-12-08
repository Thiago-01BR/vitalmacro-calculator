'use client';

import { X } from 'lucide-react';
import { useEffect } from 'react';

export type LegalDocumentType = 'privacy' | 'terms' | 'affiliate';

interface LegalModalProps {
  activeDoc: LegalDocumentType | null;
  onClose: () => void;
}

const LEGAL_DOCUMENTS: Record<
  LegalDocumentType,
  { title: string; updated: string; sections: { heading: string; body: string }[] }
> = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'Last Updated: December 2026',
    sections: [
      {
        heading: '1. Calculator Data & Zero Account Storage',
        body: 'All body metrics you enter into VitalMacro (age, gender, weight, height, activity level, and fitness goal) are processed locally inside your browser to display your TDEE and macronutrient estimates. We do not collect, store, or sell your personal health measurements on external servers.',
      },
      {
        heading: '2. Cookies & Third-Party Advertising (Google AdSense)',
        body: 'We may use third-party advertising partners such as Google AdSense to serve ads when you visit this website. Google and its partners may use cookies or web beacons to display relevant advertisements based on your prior visits to this site or other websites across the internet.',
      },
      {
        heading: '3. Managing Ad Preferences',
        body: 'You may opt out of personalized advertising at any time by visiting Google Ads Settings (https://adssettings.google.com) or by visiting www.aboutads.info. You can also disable cookies through your individual browser settings.',
      },
      {
        heading: '4. Analytics & Server Logs',
        body: 'Like most websites, our hosting provider may collect standard, non-identifying technical logs (such as browser type, device category, and referring URL) solely to maintain site security and performance.',
      },
    ],
  },
  terms: {
    title: 'Terms of Use & Health Disclaimer',
    updated: 'Last Updated: December 2026',
    sections: [
      {
        heading: '1. Informational & Educational Purposes Only',
        body: 'The TDEE, BMR, calorie deficit, and macronutrient calculations provided on VitalMacro are intended strictly for general informational and educational purposes. They do not constitute medical, clinical nutrition, or healthcare advice.',
      },
      {
        heading: '2. Consult a Qualified Healthcare Professional',
        body: 'Before starting a calorie-restricted diet, intense exercise program, or nutritional supplement regimen—especially if you are pregnant, nursing, under 18, have a history of eating disorders, or manage a medical condition—consult a physician or registered dietitian.',
      },
      {
        heading: '3. Accuracy & Limitation of Liability',
        body: 'Predictive formulas such as the Mifflin-St Jeor equation provide statistical estimates rather than exact laboratory measurements. VitalMacro makes no guarantees regarding specific weight loss or muscle gain outcomes and is not liable for actions taken based on calculator results.',
      },
    ],
  },
  affiliate: {
    title: 'Affiliate Disclosure',
    updated: 'Last Updated: December 2026',
    sections: [
      {
        heading: 'FTC Affiliate Relationship Disclosure',
        body: 'VitalMacro is an independent free nutrition resource. To keep our calculators 100% free without paywalls or mandatory signups, some product and program links in our "Recommended Next Step for Your Goal" section are affiliate links.',
      },
      {
        heading: 'Amazon Associates & ClickBank Disclosure',
        body: 'If you click an affiliate link (including links to Amazon.com, ClickBank merchants, or nutrition partners) and make a qualifying purchase, we may earn a small commission at zero additional cost to you. As an Amazon Associate, this site may earn from qualifying purchases.',
      },
      {
        heading: 'Editorial Integrity',
        body: 'Our calorie and macro formulas run independently of any commercial partnership. We only highlight tools, food scales, cookbooks, meal plans, and supplements directly aligned with the goal you select.',
      },
    ],
  },
};

export function LegalModal({ activeDoc, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!activeDoc) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeDoc, onClose]);

  if (!activeDoc) return null;

  const doc = LEGAL_DOCUMENTS[activeDoc];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <h2
              id="legal-modal-title"
              className="font-display text-xl font-bold text-slate-900"
            >
              {doc.title}
            </h2>
            <p className="mt-1 text-xs font-medium text-slate-500">
              {doc.updated}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close legal modal"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 space-y-5">
          {doc.sections.map((section) => (
            <div key={section.heading}>
              <h3 className="text-sm font-bold text-slate-900">
                {section.heading}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {section.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex justify-end border-t border-slate-100 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
