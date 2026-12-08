'use client';

import {
  AlertCircle,
  Check,
  Copy,
  Info,
  RotateCcw,
} from 'lucide-react';
import { GOAL_OPTIONS, MACRO_PRESET_OPTIONS } from '@/lib/calculator';
import type {
  CalculationResult,
  Goal,
  MacroPreset,
  UnitSystem,
} from '@/types/calculator';

interface ResultsDashboardProps {
  result: CalculationResult | null;
  goal: Goal;
  unit: UnitSystem;
  macroPreset: MacroPreset;
  copied: boolean;
  onPresetChange: (preset: MacroPreset) => void;
  onCopy: () => void;
  onReset: () => void;
}

export function ResultsDashboard({
  result,
  goal,
  unit,
  macroPreset,
  copied,
  onPresetChange,
  onCopy,
  onReset,
}: ResultsDashboardProps) {
  const goalInfo =
    GOAL_OPTIONS.find((item) => item.value === goal) ?? GOAL_OPTIONS[0];
  const presetInfo =
    MACRO_PRESET_OPTIONS.find((item) => item.value === macroPreset) ??
    MACRO_PRESET_OPTIONS[0];

  if (!result) {
    return (
      <div className="flex h-full min-h-[420px] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50/80 p-8 text-center">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 text-amber-700">
          <AlertCircle className="h-6 w-6" aria-hidden="true" />
        </div>
        <h2 className="font-display text-lg font-bold text-slate-900">
          Complete Your Body Stats
        </h2>
        <p className="mt-1.5 max-w-sm text-sm text-slate-600">
          Enter valid numbers for age, weight, and height to instantly view your
          TDEE, daily calorie target, and customized macro split.
        </p>
        <button
          type="button"
          onClick={onReset}
          className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:bg-slate-50"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Restore Sample Values
        </button>
      </div>
    );
  }

  const deltaLabel =
    result.calorieDelta === 0
      ? 'Maintenance calories (0 kcal adjustment)'
      : result.calorieDelta < 0
      ? `${result.calorieDelta} kcal/day deficit`
      : `+${result.calorieDelta} kcal/day surplus`;

  const weeklyChangeText =
    result.weeklyWeightChange === 0
      ? `0.00 ${result.weeklyWeightUnit}/wk`
      : `${result.weeklyWeightChange > 0 ? '+' : ''}${result.weeklyWeightChange} ${result.weeklyWeightUnit}/wk`;

  const macroCards = [
    {
      key: 'protein',
      name: 'Protein',
      grams: result.macros.protein.grams,
      calories: result.macros.protein.calories,
      percentage: result.macros.protein.percentage,
      barClass: 'bg-emerald-500',
      badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      dotClass: 'bg-emerald-500',
      note: `${result.proteinPerWeightUnit} g per ${
        unit === 'imperial' ? 'lb' : 'kg'
      }`,
    },
    {
      key: 'carbs',
      name: 'Carbohydrates',
      grams: result.macros.carbs.grams,
      calories: result.macros.carbs.calories,
      percentage: result.macros.carbs.percentage,
      barClass: 'bg-sky-500',
      badgeClass: 'bg-sky-50 text-sky-700 border-sky-200',
      dotClass: 'bg-sky-500',
      note: '4 kcal per gram',
    },
    {
      key: 'fats',
      name: 'Dietary Fats',
      grams: result.macros.fats.grams,
      calories: result.macros.fats.calories,
      percentage: result.macros.fats.percentage,
      barClass: 'bg-amber-500',
      badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
      dotClass: 'bg-amber-500',
      note: '9 kcal per gram',
    },
  ];

  return (
    <div
      aria-live="polite"
      className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
    >
      <div>
        {/* Highlighted Daily Calorie Target Hero */}
        <div className="rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950 p-5 text-white shadow-sm sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
              Daily Calorie Target ({goalInfo.label})
            </span>
            <span className="rounded-full bg-emerald-500/20 px-2.5 py-1 text-xs font-semibold text-emerald-200 ring-1 ring-inset ring-emerald-400/30">
              {deltaLabel}
            </span>
          </div>

          <div className="mt-3 flex items-baseline gap-2">
            <span className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              {result.targetCalories.toLocaleString('en-US')}
            </span>
            <span className="text-base font-medium text-slate-300">
              kcal / day
            </span>
          </div>

          {/* TDEE, BMR, Weekly Change Summary Strip */}
          <div className="mt-5 grid grid-cols-3 gap-2.5 border-t border-white/10 pt-4 sm:gap-4">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
                Maintenance TDEE
              </p>
              <p className="mt-0.5 text-base font-bold text-white sm:text-lg">
                {result.tdee.toLocaleString('en-US')}{' '}
                <span className="text-xs font-normal text-slate-300">kcal</span>
              </p>
            </div>
            <div>
              <p className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
                Resting BMR
              </p>
              <p className="mt-0.5 text-base font-bold text-white sm:text-lg">
                {result.bmr.toLocaleString('en-US')}{' '}
                <span className="text-xs font-normal text-slate-300">kcal</span>
              </p>
            </div>
            <div>
              <p className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
                Est. Weekly Rate
              </p>
              <p className="mt-0.5 text-base font-bold text-emerald-300 sm:text-lg">
                {weeklyChangeText}
              </p>
            </div>
          </div>
        </div>

        {/* Safe Minimum Floor Alert */}
        {result.isClampedToFloor && (
          <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-3 text-xs text-amber-900">
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-amber-600"
              aria-hidden="true"
            />
            <p>
              To protect lean tissue and micronutrient intake, your calorie
              target was set to the recommended safe minimum floor of{' '}
              <strong>{result.minSafeCalories.toLocaleString('en-US')} kcal/day</strong>.
            </p>
          </div>
        )}

        {/* Macro Preset Switcher */}
        <div className="mt-6">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-sm font-bold text-slate-900">
              Daily Macronutrient Split
            </h2>
            <span className="text-xs text-slate-500">
              {presetInfo.description}
            </span>
          </div>

          <div
            role="tablist"
            aria-label="Macro presets"
            className="grid grid-cols-3 rounded-xl bg-slate-100 p-1"
          >
            {MACRO_PRESET_OPTIONS.map((option) => {
              const active = macroPreset === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onPresetChange(option.value)}
                  className={`min-h-[40px] rounded-lg px-2 py-1.5 text-xs font-semibold transition-all sm:text-sm ${
                    active
                      ? 'bg-white text-emerald-700 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Visual Stacked Macro Distribution Bar */}
        <div className="mt-5">
          <div className="mb-2 flex h-4 w-full overflow-hidden rounded-full bg-slate-100 p-0.5">
            <div
              style={{ width: `${result.macros.protein.percentage}%` }}
              className="h-full rounded-l-full bg-emerald-500 transition-all duration-300"
              title={`Protein: ${result.macros.protein.percentage}%`}
            />
            <div
              style={{ width: `${result.macros.carbs.percentage}%` }}
              className="mx-0.5 h-full bg-sky-500 transition-all duration-300"
              title={`Carbs: ${result.macros.carbs.percentage}%`}
            />
            <div
              style={{ width: `${result.macros.fats.percentage}%` }}
              className="h-full rounded-r-full bg-amber-500 transition-all duration-300"
              title={`Fats: ${result.macros.fats.percentage}%`}
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
              Protein {result.macros.protein.percentage}%
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium">
              <span className="h-2.5 w-2.5 rounded-full bg-sky-500" />
              Carbs {result.macros.carbs.percentage}%
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium">
              <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
              Fats {result.macros.fats.percentage}%
            </span>
          </div>
        </div>

        {/* 3 Macro Breakdown Cards */}
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {macroCards.map((macro) => (
            <div
              key={macro.key}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                  <span
                    className={`h-2 w-2 rounded-full ${macro.dotClass}`}
                    aria-hidden="true"
                  />
                  {macro.name}
                </span>
                <span
                  className={`rounded-full border px-2 py-0.5 text-[11px] font-semibold ${macro.badgeClass}`}
                >
                  {macro.percentage}%
                </span>
              </div>

              <div className="mt-2.5 flex items-baseline justify-between">
                <span className="font-display text-2xl font-extrabold text-slate-900">
                  {macro.grams}g
                </span>
                <span className="text-xs font-medium text-slate-500">
                  {macro.calories.toLocaleString('en-US')} kcal
                </span>
              </div>

              <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                <div
                  style={{ width: `${macro.percentage}%` }}
                  className={`h-full rounded-full transition-all duration-300 ${macro.barClass}`}
                />
              </div>

              <p className="mt-2 text-[11px] font-medium text-slate-500">
                {macro.note}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Copy & Reset Action Buttons */}
      <div className="mt-6 flex flex-col gap-2.5 border-t border-slate-100 pt-4 sm:flex-row">
        <button
          type="button"
          onClick={onCopy}
          className={`flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-all ${
            copied
              ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
              : 'border-slate-900 bg-slate-900 text-white hover:bg-slate-800'
          }`}
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
              Copied to Clipboard!
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" aria-hidden="true" />
              Copy Results
            </>
          )}
        </button>

        <button
          type="button"
          onClick={onReset}
          className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Recalculate / Reset
        </button>
      </div>
    </div>
  );
}
