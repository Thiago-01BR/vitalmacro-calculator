interface AdSenseSlotProps {
  slotId: string;
  label?: string;
  variant?: 'leaderboard' | 'in-article';
}

/**
 * ============================================================================
 * GOOGLE ADSENSE PLACEHOLDER COMPONENT
 * ============================================================================
 * Unobtrusive, CLS-safe container reserved for future Google AdSense units.
 *
 * How to activate AdSense later:
 * 1. Add your Google AdSense <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX" crossOrigin="anonymous" />
 *    to `src/app/layout.tsx` (using next/script).
 * 2. Replace the placeholder box below with your AdSense <ins> tag:
 *
 *    <ins
 *      className="adsbygoogle"
 *      style={{ display: 'block' }}
 *      data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
 *      data-ad-slot={slotId}
 *      data-ad-format={variant === 'in-article' ? 'fluid' : 'auto'}
 *      data-full-width-responsive="true"
 *    />
 *
 * 3. Trigger `(window.adsbygoogle = window.adsbygoogle || []).push({});` inside a client effect.
 */
export function AdSenseSlot({
  slotId,
  label = 'Advertisement',
  variant = 'leaderboard',
}: AdSenseSlotProps) {
  const heightClass =
    variant === 'leaderboard'
      ? 'min-h-[96px] sm:min-h-[110px]'
      : 'min-h-[120px] sm:min-h-[140px]';

  return (
    <aside
      aria-label={label}
      data-adsense-slot={slotId}
      className="my-8 sm:my-10"
    >
      <div
        className={`flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50/70 px-4 py-3 text-center ${heightClass}`}
      >
        <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">
          {label}
        </span>
        <p className="mt-1 text-xs text-slate-400">
          Google AdSense Responsive Unit ({slotId})
        </p>
      </div>
    </aside>
  );
}
