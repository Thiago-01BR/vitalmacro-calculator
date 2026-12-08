import { Activity } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#calculator"
          className="flex items-center gap-2.5 text-slate-900 transition-opacity hover:opacity-90"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm shadow-emerald-600/20">
            <Activity className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="flex flex-col">
            <span className="font-display text-base font-bold tracking-tight text-slate-900 sm:text-lg">
              VitalMacro
            </span>
            <span className="hidden text-[11px] font-medium leading-none text-slate-500 sm:block">
              Science-Backed Nutrition Tools
            </span>
          </div>
        </a>

        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-4 sm:gap-6"
        >
          <a
            href="#calculator"
            className="text-sm font-medium text-slate-600 transition-colors hover:text-emerald-700"
          >
            Calculator
          </a>
          <a
            href="#how-it-works"
            className="hidden text-sm font-medium text-slate-600 transition-colors hover:text-emerald-700 sm:inline-block"
          >
            How It Works
          </a>
          <a
            href="#science-myths"
            className="hidden text-sm font-medium text-slate-600 transition-colors hover:text-emerald-700 md:inline-block"
          >
            Myths vs. Science
          </a>
          <a
            href="#faq"
            className="text-sm font-medium text-slate-600 transition-colors hover:text-emerald-700"
          >
            FAQ
          </a>
          <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
            100% Free
          </span>
        </nav>
      </div>
    </header>
  );
}
