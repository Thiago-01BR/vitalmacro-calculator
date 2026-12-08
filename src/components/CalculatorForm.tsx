'use client';

import { Flame, RotateCcw, Scale, Sparkles, TrendingUp } from 'lucide-react';
import { ACTIVITY_OPTIONS, GOAL_OPTIONS } from '@/lib/calculator';
import type {
  ActivityLevel,
  CalculatorFormState,
  Gender,
  Goal,
  UnitSystem,
  ValidationErrors,
} from '@/types/calculator';

interface CalculatorFormProps {
  formState: CalculatorFormState;
  errors: ValidationErrors;
  onUnitChange: (unit: UnitSystem) => void;
  onFieldChange: <K extends keyof CalculatorFormState>(
    field: K,
    value: CalculatorFormState[K]
  ) => void;
  onCalculateClick: () => void;
  onReset: () => void;
}

export function CalculatorForm({
  formState,
  errors,
  onUnitChange,
  onFieldChange,
  onCalculateClick,
  onReset,
}: CalculatorFormProps) {
  const isImperial = formState.unit === 'imperial';

  const getGoalIcon = (goal: Goal) => {
    switch (goal) {
      case 'lose_fat':
        return <Flame className="h-4 w-4 shrink-0" aria-hidden="true" />;
      case 'maintain':
        return <Scale className="h-4 w-4 shrink-0" aria-hidden="true" />;
      case 'build_muscle':
        return <TrendingUp className="h-4 w-4 shrink-0" aria-hidden="true" />;
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      {/* Unit System Toggle */}
      <div className="mb-6">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Unit System
          </span>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 transition-colors hover:text-slate-800"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset defaults
          </button>
        </div>
        <div
          role="group"
          aria-label="Unit system"
          className="grid grid-cols-2 rounded-xl bg-slate-100 p-1"
        >
          <button
            type="button"
            onClick={() => onUnitChange('imperial')}
            aria-pressed={isImperial}
            className={`min-h-[44px] rounded-lg px-3 py-2 text-sm font-semibold transition-all ${
              isImperial
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Imperial (lbs, ft/in)
          </button>
          <button
            type="button"
            onClick={() => onUnitChange('metric')}
            aria-pressed={!isImperial}
            className={`min-h-[44px] rounded-lg px-3 py-2 text-sm font-semibold transition-all ${
              !isImperial
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Metric (kg, cm)
          </button>
        </div>
      </div>

      {/* Gender */}
      <div className="mb-5">
        <label className="mb-2 block text-sm font-semibold text-slate-800">
          Gender
        </label>
        <div
          role="group"
          aria-label="Gender"
          className="grid grid-cols-2 gap-2.5"
        >
          {(['male', 'female'] as Gender[]).map((genderOption) => {
            const active = formState.gender === genderOption;
            return (
              <button
                key={genderOption}
                type="button"
                onClick={() => onFieldChange('gender', genderOption)}
                aria-pressed={active}
                className={`min-h-[44px] rounded-xl border px-4 py-2.5 text-sm font-semibold capitalize transition-all ${
                  active
                    ? 'border-emerald-600 bg-emerald-50 text-emerald-800 shadow-sm'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                {genderOption === 'male' ? 'Male' : 'Female'}
              </button>
            );
          })}
        </div>
      </div>

      {/* Age & Weight Row */}
      <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="calc-age"
            className="mb-1.5 block text-sm font-semibold text-slate-800"
          >
            Age
          </label>
          <div className="relative">
            <input
              id="calc-age"
              type="number"
              inputMode="numeric"
              min={15}
              max={100}
              value={formState.age}
              onChange={(e) => onFieldChange('age', e.target.value)}
              placeholder="30"
              aria-invalid={Boolean(errors.age)}
              className={`min-h-[44px] w-full rounded-xl border bg-white px-3.5 py-2.5 pr-14 text-base font-medium text-slate-900 outline-none transition-colors focus:ring-2 ${
                errors.age
                  ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200'
                  : 'border-slate-200 focus:border-emerald-600 focus:ring-emerald-100'
              }`}
            />
            <span className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center text-xs font-medium text-slate-400">
              years
            </span>
          </div>
          {errors.age && (
            <p className="mt-1 text-xs font-medium text-rose-600">
              {errors.age}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="calc-weight"
            className="mb-1.5 block text-sm font-semibold text-slate-800"
          >
            Weight
          </label>
          <div className="relative">
            <input
              id="calc-weight"
              type="number"
              inputMode="decimal"
              step="any"
              value={formState.weight}
              onChange={(e) => onFieldChange('weight', e.target.value)}
              placeholder={isImperial ? '175' : '79'}
              aria-invalid={Boolean(errors.weight)}
              className={`min-h-[44px] w-full rounded-xl border bg-white px-3.5 py-2.5 pr-12 text-base font-medium text-slate-900 outline-none transition-colors focus:ring-2 ${
                errors.weight
                  ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200'
                  : 'border-slate-200 focus:border-emerald-600 focus:ring-emerald-100'
              }`}
            />
            <span className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center text-xs font-medium text-slate-400">
              {isImperial ? 'lbs' : 'kg'}
            </span>
          </div>
          {errors.weight && (
            <p className="mt-1 text-xs font-medium text-rose-600">
              {errors.weight}
            </p>
          )}
        </div>
      </div>

      {/* Height */}
      <div className="mb-5">
        <label
          htmlFor={isImperial ? 'calc-height-feet' : 'calc-height-cm'}
          className="mb-1.5 block text-sm font-semibold text-slate-800"
        >
          Height
        </label>
        {isImperial ? (
          <div className="grid grid-cols-2 gap-3">
            <div>
              <div className="relative">
                <input
                  id="calc-height-feet"
                  type="number"
                  inputMode="numeric"
                  min={3}
                  max={8}
                  value={formState.heightFeet}
                  onChange={(e) => onFieldChange('heightFeet', e.target.value)}
                  placeholder="5"
                  aria-label="Height in feet"
                  aria-invalid={Boolean(errors.heightFeet)}
                  className={`min-h-[44px] w-full rounded-xl border bg-white px-3.5 py-2.5 pr-10 text-base font-medium text-slate-900 outline-none transition-colors focus:ring-2 ${
                    errors.heightFeet
                      ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200'
                      : 'border-slate-200 focus:border-emerald-600 focus:ring-emerald-100'
                  }`}
                />
                <span className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center text-xs font-medium text-slate-400">
                  ft
                </span>
              </div>
              {errors.heightFeet && (
                <p className="mt-1 text-xs font-medium text-rose-600">
                  {errors.heightFeet}
                </p>
              )}
            </div>

            <div>
              <div className="relative">
                <input
                  id="calc-height-inches"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  max={11}
                  value={formState.heightInches}
                  onChange={(e) =>
                    onFieldChange('heightInches', e.target.value)
                  }
                  placeholder="10"
                  aria-label="Height in inches"
                  aria-invalid={Boolean(errors.heightInches)}
                  className={`min-h-[44px] w-full rounded-xl border bg-white px-3.5 py-2.5 pr-10 text-base font-medium text-slate-900 outline-none transition-colors focus:ring-2 ${
                    errors.heightInches
                      ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200'
                      : 'border-slate-200 focus:border-emerald-600 focus:ring-emerald-100'
                  }`}
                />
                <span className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center text-xs font-medium text-slate-400">
                  in
                </span>
              </div>
              {errors.heightInches && (
                <p className="mt-1 text-xs font-medium text-rose-600">
                  {errors.heightInches}
                </p>
              )}
            </div>
          </div>
        ) : (
          <div>
            <div className="relative">
              <input
                id="calc-height-cm"
                type="number"
                inputMode="decimal"
                step="any"
                value={formState.heightCm}
                onChange={(e) => onFieldChange('heightCm', e.target.value)}
                placeholder="178"
                aria-invalid={Boolean(errors.heightCm)}
                className={`min-h-[44px] w-full rounded-xl border bg-white px-3.5 py-2.5 pr-12 text-base font-medium text-slate-900 outline-none transition-colors focus:ring-2 ${
                  errors.heightCm
                    ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200'
                    : 'border-slate-200 focus:border-emerald-600 focus:ring-emerald-100'
                }`}
              />
              <span className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center text-xs font-medium text-slate-400">
                cm
              </span>
            </div>
            {errors.heightCm && (
              <p className="mt-1 text-xs font-medium text-rose-600">
                {errors.heightCm}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Activity Level */}
      <div className="mb-5">
        <label
          htmlFor="calc-activity"
          className="mb-1.5 block text-sm font-semibold text-slate-800"
        >
          Activity Level
        </label>
        <select
          id="calc-activity"
          value={formState.activityLevel}
          onChange={(e) =>
            onFieldChange('activityLevel', e.target.value as ActivityLevel)
          }
          className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none transition-colors focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
        >
          {ACTIVITY_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label} — {option.description} ({option.multiplier}x)
            </option>
          ))}
        </select>
        <p className="mt-1.5 text-xs text-slate-500">
          {
            ACTIVITY_OPTIONS.find(
              (item) => item.value === formState.activityLevel
            )?.description
          }
        </p>
      </div>

      {/* Primary Goal */}
      <div className="mb-6">
        <span className="mb-2 block text-sm font-semibold text-slate-800">
          Primary Goal
        </span>
        <div
          role="group"
          aria-label="Primary goal"
          className="grid grid-cols-1 gap-2.5 sm:grid-cols-3"
        >
          {GOAL_OPTIONS.map((option) => {
            const active = formState.goal === option.value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => onFieldChange('goal', option.value)}
                aria-pressed={active}
                className={`flex min-h-[56px] flex-col items-start justify-between rounded-xl border p-3 text-left transition-all ${
                  active
                    ? 'border-emerald-600 bg-emerald-50/90 text-emerald-950 shadow-sm'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-1.5">
                  <span
                    className={active ? 'text-emerald-600' : 'text-slate-400'}
                  >
                    {getGoalIcon(option.value)}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                      active
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {option.badgeText}
                  </span>
                </div>
                <span className="mt-2 text-sm font-semibold leading-tight">
                  {option.shortLabel}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Action Button */}
      <button
        type="button"
        onClick={onCalculateClick}
        className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-emerald-600/20 transition-all hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 active:scale-[0.99]"
      >
        <Sparkles className="h-4 w-4" aria-hidden="true" />
        Calculate My Calories & Macros
      </button>
      <p className="mt-2.5 text-center text-xs text-slate-500">
        Updates automatically as you type. Powered by Mifflin-St Jeor.
      </p>
    </div>
  );
}
