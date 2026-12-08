import { CheckCircle2, ShieldCheck } from 'lucide-react';
import { AdSenseSlot } from '@/components/AdSenseSlot';
import { EducationalSection } from '@/components/EducationalSection';
import { FaqAccordion } from '@/components/FaqAccordion';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { MacroCalculatorApp } from '@/components/MacroCalculatorApp';
import { ScienceMythBusters } from '@/components/ScienceMythBusters';

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="border-b border-slate-100 bg-gradient-to-b from-slate-50/90 via-white to-white pb-8 pt-8 sm:pb-10 sm:pt-12">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                Mifflin-St Jeor Equation • Instant Results
              </div>

              <h1 className="mt-3.5 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
                Free TDEE, Calorie Deficit &{' '}
                <span className="text-emerald-600">Macro Calculator</span>
              </h1>

              <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
                Find your exact daily calorie burn, safe fat-loss deficit or
                muscle-building surplus, and personalized protein, carbs, and
                fats in seconds.
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-600 sm:text-sm">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                  Imperial & Metric Units
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                  3 Instant Macro Presets
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                  No Email or Signup Required
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content Container */}
        <div className="mx-auto max-w-6xl px-4 pb-6 pt-6 sm:px-6 sm:pt-8 lg:px-8">
          {/* Interactive Calculator + Results + Dynamic Affiliate Cards */}
          <MacroCalculatorApp />

          {/* Google AdSense Slot #1: Below Calculator & Recommendations */}
          <AdSenseSlot
            slotId="below-calculator-slot"
            variant="leaderboard"
            label="Advertisement"
          />

          {/* Educational Guide: BMR, TDEE & Mifflin-St Jeor */}
          <EducationalSection />

          {/* Google AdSense Slot #2: Inside Educational Content Area */}
          <AdSenseSlot
            slotId="in-article-educational-slot"
            variant="in-article"
            label="Advertisement"
          />

          {/* Evidence-Based Myths vs. Science */}
          <ScienceMythBusters />

          {/* Interactive 6-Question FAQ Accordion */}
          <FaqAccordion />
        </div>
      </main>

      <Footer />
    </div>
  );
}
