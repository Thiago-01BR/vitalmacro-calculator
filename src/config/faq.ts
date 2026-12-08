export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What is a safe calorie deficit for sustainable fat loss?',
    answer:
      'For most adults, a moderate calorie deficit of 300 to 500 calories below your TDEE (maintenance) is the sweet spot. A 500-calorie daily deficit equals 3,500 calories per week, which translates to roughly 1 lb (0.45 kg) of fat loss per week while preserving energy, workout performance, and lean muscle mass. Extremely low-calorie crash diets often trigger fatigue and muscle loss.',
  },
  {
    question: 'How accurate is the Mifflin-St Jeor TDEE equation?',
    answer:
      'Clinical nutrition studies consistently rank the Mifflin-St Jeor equation as one of the most accurate predictive BMR formulas for healthy adults, typically within ±10% of measured resting metabolic rate. Because daily movement varies from person to person, treat your calculated TDEE as an evidence-based starting point for 2–3 weeks and adjust by 100–150 kcal based on your weekly average scale trend.',
  },
  {
    question: 'How much protein do I need per day to lose fat or build muscle?',
    answer:
      'A reliable evidence-based target is 0.7 to 1.0 grams of protein per pound of body weight (1.6 to 2.2 grams per kg). Keeping protein high during a calorie deficit protects lean muscle tissue and keeps hunger under control, while during a muscle-building surplus it supplies the amino acids required for recovery and new tissue growth.',
  },
  {
    question: 'Should I eat back the calories my fitness tracker says I burned?',
    answer:
      'In most cases, no. Your activity multiplier (Sedentary through Extra Active) already builds your weekly workouts and daily movement into your TDEE. Adding fitness watch calorie estimates on top of your TDEE often double-counts exercise and stalls fat loss, especially since wrist trackers can overestimate workout burn by 20% to 40%.',
  },
  {
    question: 'Which macro preset should I choose: Balanced, High Protein, or Low Carb?',
    answer:
      'All three presets drive weight change equally as long as total daily calories match, so adherence is what matters most. Choose High Protein if you lift weights or feel hungry on a deficit; choose Balanced if you enjoy bread, rice, fruit, and steady training fuel; choose Low Carb if you prefer fattier whole foods like eggs, avocado, nuts, and salmon with fewer starches.',
  },
  {
    question: 'How often should I recalculate my TDEE and macros?',
    answer:
      'Recalculate your numbers every 10 to 15 lbs (5 to 7 kg) of weight change, or whenever your weekly activity level changes significantly (such as switching from a desk routine to regular strength training). Smaller bodies burn slightly fewer calories at rest, so updating your stats prevents frustrating fat-loss plateaus.',
  },
];
