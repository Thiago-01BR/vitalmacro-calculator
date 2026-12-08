export type UnitSystem = 'imperial' | 'metric';

export type Gender = 'male' | 'female';

export type ActivityLevel =
  | 'sedentary'
  | 'lightly_active'
  | 'moderately_active'
  | 'very_active'
  | 'extra_active';

export type Goal = 'lose_fat' | 'maintain' | 'build_muscle';

export type MacroPreset = 'balanced' | 'high_protein' | 'low_carb';

export interface CalculatorFormState {
  unit: UnitSystem;
  gender: Gender;
  age: string;
  weight: string;
  heightFeet: string;
  heightInches: string;
  heightCm: string;
  activityLevel: ActivityLevel;
  goal: Goal;
}

export interface MacroItem {
  grams: number;
  calories: number;
  percentage: number;
}

export interface CalculationResult {
  bmr: number;
  tdee: number;
  targetCalories: number;
  calorieDelta: number;
  isClampedToFloor: boolean;
  minSafeCalories: number;
  weeklyWeightChange: number;
  weeklyWeightUnit: 'lbs' | 'kg';
  proteinPerWeightUnit: number;
  macros: {
    protein: MacroItem;
    carbs: MacroItem;
    fats: MacroItem;
  };
}

export type ValidationErrors = Partial<
  Record<'age' | 'weight' | 'heightFeet' | 'heightInches' | 'heightCm', string>
>;
