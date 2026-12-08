import { Calculator, Flame, Layers } from 'lucide-react';
import { ACTIVITY_OPTIONS } from '@/lib/calculator';

export function EducationalSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="scroll-mt-20 border-t border-slate-200/80 pt-12 sm:pt-16"
    >
      <div className="max-w-3xl">
        <span className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-200">
          Evidence-Based Methodology
        </span>
        <h2
          id="how-it-works-heading"
          className="mt-3 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl"
        >
          How This Calculator Works
        </h2>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          Consistent body composition changes—whether losing body fat,
          maintaining weight, or building lean muscle—come down to energy
          balance and macronutrient quality. Here is the exact three-step
          science behind your numbers.
        </p>
      </div>

      {/* 3 Core Educational Cards */}
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
            <Calculator className="h-5 w-5" aria-hidden="true" />
          </div>
          <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
            1. Resting BMR (Mifflin-St Jeor)
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Your <strong>Basal Metabolic Rate (BMR)</strong> is the energy your
            body burns at complete rest to sustain breathing, circulation, and
            organ function. We use the clinically validated{' '}
            <strong>Mifflin-St Jeor equation</strong>:
          </p>
          <div className="mt-4 space-y-2 rounded-xl bg-slate-50 p-3.5 text-xs font-medium text-slate-700">
            <p>
              <span className="font-bold text-slate-900">Men:</span> (10 × kg) +
              (6.25 × cm) − (5 × age) + 5
            </p>
            <p>
              <span className="font-bold text-slate-900">Women:</span> (10 × kg)
              + (6.25 × cm) − (5 × age) − 161
            </p>
          </div>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
            <Flame className="h-5 w-5" aria-hidden="true" />
          </div>
          <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
            2. Maintenance TDEE
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            <strong>Total Daily Energy Expenditure (TDEE)</strong> multiplies
            your BMR by an activity factor covering daily steps, workouts,
            digestion, and non-exercise movement (NEAT).
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Eating at your TDEE keeps your weight stable over time. This is your
            true metabolic baseline before applying a deficit or surplus.
          </p>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
            <Layers className="h-5 w-5" aria-hidden="true" />
          </div>
          <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
            3. Goal Calories & Macros
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            We adjust your TDEE by <strong>−500 kcal</strong> for steady fat
            loss (~1 lb/week), <strong>0 kcal</strong> for maintenance, or{' '}
            <strong>+300 kcal</strong> for lean muscle gain.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Calories are then divided into grams of <strong>Protein</strong> (4
            kcal/g), <strong>Carbs</strong> (4 kcal/g), and{' '}
            <strong>Dietary Fats</strong> (9 kcal/g) using your chosen macro
            preset.
          </p>
        </article>
      </div>

      {/* Activity Multipliers Reference Table */}
      <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 bg-slate-50/80 px-5 py-4 sm:px-6">
          <h3 className="font-display text-base font-bold text-slate-900">
            Standard TDEE Activity Multipliers
          </h3>
          <p className="mt-0.5 text-xs text-slate-500">
            How weekly training and daily movement scale your resting BMR into
            total daily burn.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <th className="px-5 py-3 sm:px-6">Activity Level</th>
                <th className="px-5 py-3 sm:px-6">Typical Routine</th>
                <th className="px-5 py-3 text-right sm:px-6">Multiplier</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {ACTIVITY_OPTIONS.map((option) => (
                <tr key={option.value} className="hover:bg-slate-50/60">
                  <td className="px-5 py-3.5 font-semibold text-slate-900 sm:px-6">
                    {option.label}
                  </td>
                  <td className="px-5 py-3.5 text-slate-600 sm:px-6">
                    {option.description}
                  </td>
                  <td className="px-5 py-3.5 text-right font-mono text-xs font-bold text-emerald-700 sm:px-6">
                    {option.multiplier}× BMR
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
