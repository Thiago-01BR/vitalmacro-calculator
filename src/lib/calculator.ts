import type {
  ActivityLevel,
  CalculationResult,
  CalculatorFormState,
  Goal,
  MacroPreset,
  UnitSystem,
  ValidationErrors,
} from '@/types/calculator';

export const DEFAULT_FORM_STATE: CalculatorFormState = {
  unit: 'imperial',
  gender: 'male',
  age: '30',
  weight: '175',
  heightFeet: '5',
  heightInches: '10',
  heightCm: '178',
  activityLevel: 'moderately_active',
  goal: 'lose_fat',
};

export interface ActivityOption {
  value: ActivityLevel;
  label: string;
  shortLabel: string;
  description: string;
  multiplier: number;
}

export const ACTIVITY_OPTIONS: ActivityOption[] = [
  {
    value: 'sedentary',
    label: 'Sedentary',
    shortLabel: 'Sedentary (1.2x)',
    description: 'Desk job with little or no formal weekly exercise',
    multiplier: 1.2,
  },
  {
    value: 'lightly_active',
    label: 'Lightly Active',
    shortLabel: 'Lightly Active (1.375x)',
    description: 'Light exercise or sports 1–3 days per week',
    multiplier: 1.375,
  },
  {
    value: 'moderately_active',
    label: 'Moderately Active',
    shortLabel: 'Moderately Active (1.55x)',
    description: 'Moderate workouts or brisk movement 3–5 days per week',
    multiplier: 1.55,
  },
  {
    value: 'very_active',
    label: 'Very Active',
    shortLabel: 'Very Active (1.725x)',
    description: 'Hard training or sports 6–7 days per week',
    multiplier: 1.725,
  },
  {
    value: 'extra_active',
    label: 'Extra Active',
    shortLabel: 'Extra Active (1.9x)',
    description: 'Intense daily training plus a physically demanding job',
    multiplier: 1.9,
  },
];

export interface GoalOption {
  value: Goal;
  label: string;
  shortLabel: string;
  calorieDelta: number;
  description: string;
  badgeText: string;
}

export const GOAL_OPTIONS: GoalOption[] = [
  {
    value: 'lose_fat',
    label: 'Lose Fat',
    shortLabel: 'Lose Fat',
    calorieDelta: -500,
    description: 'Steady -500 kcal deficit for sustainable fat loss (~1 lb/wk)',
    badgeText: '-500 kcal',
  },
  {
    value: 'maintain',
    label: 'Maintain Weight',
    shortLabel: 'Maintain',
    calorieDelta: 0,
    description: 'Eat at maintenance TDEE to stabilize weight & energy',
    badgeText: '0 kcal',
  },
  {
    value: 'build_muscle',
    label: 'Build Muscle',
    shortLabel: 'Build Muscle',
    calorieDelta: 300,
    description: 'Controlled +300 kcal lean surplus to fuel muscle growth',
    badgeText: '+300 kcal',
  },
];

export interface MacroPresetOption {
  value: MacroPreset;
  label: string;
  description: string;
}

export const MACRO_PRESET_OPTIONS: MacroPresetOption[] = [
  {
    value: 'balanced',
    label: 'Balanced',
    description: 'Flexible everyday ratio for steady energy and adherence',
  },
  {
    value: 'high_protein',
    label: 'High Protein',
    description: 'Extra protein for satiety and lean muscle retention',
  },
  {
    value: 'low_carb',
    label: 'Low Carb',
    description: 'Reduced carbohydrates with higher healthy dietary fats',
  },
];

interface MacroSplit {
  protein: number;
  carbs: number;
  fats: number;
}

export const MACRO_SPLITS: Record<Goal, Record<MacroPreset, MacroSplit>> = {
  lose_fat: {
    balanced: { protein: 30, carbs: 40, fats: 30 },
    high_protein: { protein: 40, carbs: 35, fats: 25 },
    low_carb: { protein: 35, carbs: 20, fats: 45 },
  },
  maintain: {
    balanced: { protein: 25, carbs: 45, fats: 30 },
    high_protein: { protein: 35, carbs: 40, fats: 25 },
    low_carb: { protein: 30, carbs: 20, fats: 50 },
  },
  build_muscle: {
    balanced: { protein: 25, carbs: 50, fats: 25 },
    high_protein: { protein: 35, carbs: 45, fats: 20 },
    low_carb: { protein: 35, carbs: 25, fats: 40 },
  },
};

const LBS_TO_KG = 0.45359237;
const INCH_TO_CM = 2.54;

/**
 * Converts weight and height fields smoothly when switching between Imperial and Metric.
 */
export function convertFormUnit(
  state: CalculatorFormState,
  nextUnit: UnitSystem
): CalculatorFormState {
  if (state.unit === nextUnit) {
    return state;
  }

  if (nextUnit === 'metric') {
    const lbs = parseFloat(state.weight);
    const feet = parseFloat(state.heightFeet);
    const inches = parseFloat(state.heightInches || '0');

    const nextWeight =
      Number.isFinite(lbs) && lbs > 0 ? String(Math.round(lbs * LBS_TO_KG)) : state.weight;

    const hasValidHeight =
      Number.isFinite(feet) && feet >= 0 && Number.isFinite(inches) && inches >= 0;
    const totalInches = hasValidHeight ? feet * 12 + inches : 0;
    const nextCm =
      totalInches > 0 ? String(Math.round(totalInches * INCH_TO_CM)) : state.heightCm;

    return {
      ...state,
      unit: 'metric',
      weight: nextWeight,
      heightCm: nextCm,
    };
  }

  const kg = parseFloat(state.weight);
  const cm = parseFloat(state.heightCm);

  const nextWeight =
    Number.isFinite(kg) && kg > 0 ? String(Math.round(kg / LBS_TO_KG)) : state.weight;

  let nextFeet = state.heightFeet;
  let nextInches = state.heightInches;

  if (Number.isFinite(cm) && cm > 0) {
    const totalInches = Math.round(cm / INCH_TO_CM);
    nextFeet = String(Math.floor(totalInches / 12));
    nextInches = String(totalInches % 12);
  }

  return {
    ...state,
    unit: 'imperial',
    weight: nextWeight,
    heightFeet: nextFeet,
    heightInches: nextInches,
  };
}

/**
 * Validates form inputs and returns field-level error messages.
 */
export function validateInputs(state: CalculatorFormState): ValidationErrors {
  const errors: ValidationErrors = {};

  const age = parseFloat(state.age);
  if (!Number.isFinite(age) || age < 15 || age > 100) {
    errors.age = 'Enter an age between 15 and 100.';
  }

  const weight = parseFloat(state.weight);
  if (state.unit === 'imperial') {
    if (!Number.isFinite(weight) || weight < 60 || weight > 650) {
      errors.weight = 'Enter a weight between 60 and 650 lbs.';
    }

    const feet = parseFloat(state.heightFeet);
    if (!Number.isFinite(feet) || feet < 3 || feet > 8) {
      errors.heightFeet = 'Feet must be 3–8.';
    }

    const inches =
      state.heightInches.trim() === '' ? 0 : parseFloat(state.heightInches);
    if (!Number.isFinite(inches) || inches < 0 || inches > 11) {
      errors.heightInches = 'Inches must be 0–11.';
    }
  } else {
    if (!Number.isFinite(weight) || weight < 27 || weight > 300) {
      errors.weight = 'Enter a weight between 27 and 300 kg.';
    }

    const cm = parseFloat(state.heightCm);
    if (!Number.isFinite(cm) || cm < 100 || cm > 250) {
      errors.heightCm = 'Enter a height between 100 and 250 cm.';
    }
  }

  return errors;
}

/**
 * Computes BMR (Mifflin-St Jeor), TDEE, goal target calories, weekly rate, and macros.
 */
export function calculateNutrition(
  state: CalculatorFormState,
  preset: MacroPreset
): CalculationResult | null {
  const errors = validateInputs(state);
  if (Object.keys(errors).length > 0) {
    return null;
  }

  const age = parseFloat(state.age);
  const rawWeight = parseFloat(state.weight);

  const weightKg =
    state.unit === 'imperial' ? rawWeight * LBS_TO_KG : rawWeight;

  const heightCm =
    state.unit === 'imperial'
      ? (parseFloat(state.heightFeet) * 12 +
          (state.heightInches.trim() === ''
            ? 0
            : parseFloat(state.heightInches))) *
        INCH_TO_CM
      : parseFloat(state.heightCm);

  // Mifflin-St Jeor Equation
  const genderOffset = state.gender === 'male' ? 5 : -161;
  const rawBmr = 10 * weightKg + 6.25 * heightCm - 5 * age + genderOffset;
  const bmr = Math.round(rawBmr);

  const activity =
    ACTIVITY_OPTIONS.find((item) => item.value === state.activityLevel) ??
    ACTIVITY_OPTIONS[2];
  const tdee = Math.round(rawBmr * activity.multiplier);

  const goalOption =
    GOAL_OPTIONS.find((item) => item.value === state.goal) ?? GOAL_OPTIONS[0];

  const minSafeCalories = state.gender === 'male' ? 1500 : 1200;
  const rawTarget = tdee + goalOption.calorieDelta;

  let targetCalories = rawTarget;
  let isClampedToFloor = false;

  if (
    state.goal === 'lose_fat' &&
    rawTarget < minSafeCalories &&
    tdee > minSafeCalories
  ) {
    targetCalories = minSafeCalories;
    isClampedToFloor = true;
  } else if (targetCalories < 1000) {
    targetCalories = 1000;
  }

  const calorieDelta = targetCalories - tdee;

  // ~3,500 kcal per lb of body fat or ~7,700 kcal per kg
  const weeklyWeightChange =
    state.unit === 'imperial'
      ? Number(((calorieDelta * 7) / 3500).toFixed(2))
      : Number(((calorieDelta * 7) / 7700).toFixed(2));

  const split = MACRO_SPLITS[state.goal][preset];

  const proteinCalories = Math.round(targetCalories * (split.protein / 100));
  const fatCalories = Math.round(targetCalories * (split.fats / 100));
  const carbCalories = Math.max(0, targetCalories - proteinCalories - fatCalories);

  const proteinGrams = Math.round(proteinCalories / 4);
  const carbsGrams = Math.round(carbCalories / 4);
  const fatsGrams = Math.round(fatCalories / 9);

  const proteinPerWeightUnit = Number((proteinGrams / rawWeight).toFixed(2));

  return {
    bmr,
    tdee,
    targetCalories,
    calorieDelta,
    isClampedToFloor,
    minSafeCalories,
    weeklyWeightChange,
    weeklyWeightUnit: state.unit === 'imperial' ? 'lbs' : 'kg',
    proteinPerWeightUnit,
    macros: {
      protein: {
        grams: proteinGrams,
        calories: proteinCalories,
        percentage: split.protein,
      },
      carbs: {
        grams: carbsGrams,
        calories: carbCalories,
        percentage: split.carbs,
      },
      fats: {
        grams: fatsGrams,
        calories: fatCalories,
        percentage: split.fats,
      },
    },
  };
}

/**
 * Formats a clean plain-text summary for the "Copy Results" button.
 */
export function formatResultsForClipboard(
  state: CalculatorFormState,
  preset: MacroPreset,
  result: CalculationResult
): string {
  const goalLabel =
    GOAL_OPTIONS.find((item) => item.value === state.goal)?.label ?? state.goal;
  const presetLabel =
    MACRO_PRESET_OPTIONS.find((item) => item.value === preset)?.label ?? preset;
  const activityLabel =
    ACTIVITY_OPTIONS.find((item) => item.value === state.activityLevel)?.label ??
    state.activityLevel;

  const weightText =
    state.unit === 'imperial' ? `${state.weight} lbs` : `${state.weight} kg`;
  const heightText =
    state.unit === 'imperial'
      ? `${state.heightFeet} ft ${state.heightInches || 0} in`
      : `${state.heightCm} cm`;

  const weeklyPrefix = result.weeklyWeightChange > 0 ? '+' : '';
  const deltaPrefix = result.calorieDelta > 0 ? '+' : '';

  return [
    'My Daily TDEE & Macro Plan (VitalMacro)',
    '----------------------------------------',
    `Profile: ${state.gender === 'male' ? 'Male' : 'Female'}, Age ${state.age}, ${weightText}, ${heightText}`,
    `Activity: ${activityLabel}`,
    `Goal: ${goalLabel} (${presetLabel} Macros)`,
    '',
    `Target Daily Calories: ${result.targetCalories.toLocaleString('en-US')} kcal/day (${deltaPrefix}${result.calorieDelta} kcal vs TDEE)`,
    `Maintenance TDEE: ${result.tdee.toLocaleString('en-US')} kcal/day`,
    `Basal Metabolic Rate (BMR): ${result.bmr.toLocaleString('en-US')} kcal/day`,
    `Est. Weekly Change: ${weeklyPrefix}${result.weeklyWeightChange} ${result.weeklyWeightUnit}/week`,
    '',
    'Daily Macros:',
    `- Protein: ${result.macros.protein.grams}g (${result.macros.protein.calories} kcal, ${result.macros.protein.percentage}%)`,
    `- Carbs: ${result.macros.carbs.grams}g (${result.macros.carbs.calories} kcal, ${result.macros.carbs.percentage}%)`,
    `- Fats: ${result.macros.fats.grams}g (${result.macros.fats.calories} kcal, ${result.macros.fats.percentage}%)`,
  ].join('\n');
}
