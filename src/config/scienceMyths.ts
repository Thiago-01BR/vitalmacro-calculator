/**
 * ============================================================================
 * EVIDENCE-BASED FITNESS & NUTRITION MYTHS CONFIGURATION
 * ============================================================================
 * Add, edit, or expand entries below with your own OpenEvidence summaries
 * and peer-reviewed citations. Every card renders automatically in the
 * "Fitness & Nutrition Myths vs. Science" section on the page.
 */

export type ScienceCategory =
  | 'Fat Loss'
  | 'Protein & Macros'
  | 'Strength & Training'
  | 'Metabolism';

export type MythVerdict = 'Myth' | 'Nuanced';

export interface ScienceCitation {
  authors: string;
  year: number;
  title: string;
  journal: string;
}

export interface ScienceMythItem {
  id: string;
  category: ScienceCategory;
  verdict: MythVerdict;
  myth: string;
  evidenceHeadline: string;
  summary: string;
  practicalTakeaway: string;
  citations: ScienceCitation[];
}

export const SCIENCE_CATEGORIES: ('All' | ScienceCategory)[] = [
  'All',
  'Fat Loss',
  'Protein & Macros',
  'Strength & Training',
  'Metabolism',
];

export const SCIENCE_MYTHS: ScienceMythItem[] = [
  {
    id: 'fasted-cardio-fat-loss',
    category: 'Fat Loss',
    verdict: 'Myth',
    myth: 'Fasted cardio burns significantly more body fat than fed workouts.',
    evidenceHeadline:
      'Total 24-hour calorie deficit—not fasted timing—drives fat loss.',
    summary:
      'While exercising before breakfast increases acute fat oxidation during the session itself, your body compensates over the rest of the day. Controlled trials and meta-analyses show identical fat loss and body composition changes between fasted and fed cardio when total daily calories and protein are matched.',
    practicalTakeaway:
      'Choose fasted or fed cardio based strictly on personal preference, digestion comfort, and workout energy.',
    citations: [
      {
        authors: 'Schoenfeld BJ, Aragon AA, Wilborn CD, Krieger JW, Sonmez GT',
        year: 2014,
        title:
          'Body composition changes associated with fasted versus non-fasted aerobic exercise',
        journal: 'Journal of the International Society of Sports Nutrition',
      },
      {
        authors: 'Hackett D, Hagstrom A',
        year: 2017,
        title:
          'Effect of Overnight Fasted Exercise on Weight Loss and Body Composition: A Systematic Review and Meta-Analysis',
        journal: 'Journal of Functional Morphology and Kinesiology',
      },
    ],
  },
  {
    id: 'protein-per-meal-limit',
    category: 'Protein & Macros',
    verdict: 'Myth',
    myth: 'Your body can only absorb 30g of protein per meal—the rest is wasted.',
    evidenceHeadline:
      'Daily protein intake (~1.6–2.2 g/kg) matters most, and larger meals are still utilized.',
    summary:
      'Meta-regression data shows muscle and strength gains plateau around ~1.62 g/kg/day (up to ~2.2 g/kg/day, or ~0.7–1.0 g/lb). Furthermore, recent human isotope-tracer research demonstrated that a large 100g post-exercise protein feeding produced a greater and more prolonged (>12-hour) anabolic response than 25g, without wasted amino acids.',
    practicalTakeaway:
      'Focus on hitting your daily protein target first; whether you eat 3 larger meals or 5 smaller ones is up to your schedule.',
    citations: [
      {
        authors: 'Morton RW, Murphy KT, McKellar SR, et al.',
        year: 2018,
        title:
          'A systematic review, meta-analysis and meta-regression of the effect of protein supplementation on resistance training-induced gains in muscle mass and strength in healthy adults',
        journal: 'British Journal of Sports Medicine',
      },
      {
        authors: 'Trommelen J, van Lieshout GAA, Nyakayiru J, et al.',
        year: 2023,
        title:
          'The anabolic response to protein ingestion during recovery from exercise has no upper limit in magnitude and duration in vivo in humans',
        journal: 'Cell Reports Medicine',
      },
    ],
  },
  {
    id: 'deep-squats-knees-hypertrophy',
    category: 'Strength & Training',
    verdict: 'Myth',
    myth: 'Deep squats wreck your knees and offer no extra growth over half squats.',
    evidenceHeadline:
      'Full squats build more glutes & adductors and are safe for healthy knees.',
    summary:
      'In a 10-week MRI training study, full squats grew gluteus maximus (~6.7% vs. ~2.2%) and adductor (~6.2% vs. ~2.7%) muscle volume roughly three times more than half squats, with comparable quadriceps hypertrophy. Comprehensive biomechanical reviews also find no evidence that properly progressed deep squats injure healthy knee cartilage or spines.',
    practicalTakeaway:
      'Squat to the deepest pain-free range of motion you can control with solid technique and gradual load progression.',
    citations: [
      {
        authors: 'Kubo K, Ikebukuro T, Yata H',
        year: 2019,
        title:
          'Effects of squat training with different depths on lower limb muscle volumes',
        journal: 'European Journal of Applied Physiology',
      },
      {
        authors: 'Hartmann H, Wirth K, Klusemann M',
        year: 2013,
        title:
          'Analysis of the load on the knee joint and vertebral column with changes in squatting depth and weight load',
        journal: 'Sports Medicine',
      },
    ],
  },
  {
    id: 'carbs-at-night-fat-gain',
    category: 'Fat Loss',
    verdict: 'Myth',
    myth: 'Eating carbohydrates after 6 PM automatically turns into body fat.',
    evidenceHeadline:
      'Evening carbs do not block fat loss when daily calories stay in a deficit.',
    summary:
      'Body fat storage depends on total 24-hour energy balance rather than a cutoff clock. In a 6-month randomized trial, participants eating a calorie-restricted diet with carbohydrates concentrated mostly at dinner achieved greater weight loss, better satiety scores, and favorable hormonal profiles compared with spreading carbs earlier in the day.',
    practicalTakeaway:
      'Save more of your daily carb budget for dinner if it helps you feel satisfied and stick to your calorie target.',
    citations: [
      {
        authors: 'Sofer S, Eliraz A, Kaplan S, et al.',
        year: 2011,
        title:
          'Greater weight loss and hormonal changes after 6 months diet with carbohydrates eaten mostly at dinner',
        journal: 'Obesity',
      },
    ],
  },
  {
    id: 'spot-reduction-crunches',
    category: 'Fat Loss',
    verdict: 'Myth',
    myth: 'Doing hundreds of crunches melts belly fat directly from your midsection.',
    evidenceHeadline:
      'You cannot spot-reduce fat; systemic calorie deficits shrink fat everywhere.',
    summary:
      'Targeted core exercises strengthen and build abdominal muscle endurance, but randomized controlled testing shows 6 weeks of dedicated abdominal training alone produces zero significant reduction in body fat percentage, waist circumference, or subcutaneous belly fat when overall diet is unchanged.',
    practicalTakeaway:
      'Use your calculated calorie deficit to reduce body fat overall, and train abs 2–3 times weekly for core strength and posture.',
    citations: [
      {
        authors: 'Vispute SS, Smith JD, LeCheminant JD, Hurley KS',
        year: 2011,
        title: 'The effect of abdominal exercise on abdominal fat',
        journal: 'Journal of Strength and Conditioning Research',
      },
    ],
  },
  {
    id: 'metabolic-damage-starvation-mode',
    category: 'Metabolism',
    verdict: 'Nuanced',
    myth: 'A moderate calorie deficit permanently damages your metabolism and stops fat loss.',
    evidenceHeadline:
      'Metabolic adaptation is modest during dieting and mostly reverses at maintenance.',
    summary:
      'Resting metabolic rate does dip slightly during active weight loss—a normal response called adaptive thermogenesis—partly because smaller bodies burn fewer calories. However, 2-year clinical follow-up research shows this adaptation becomes minimal once weight stabilizes and does not act as a major barrier to keeping weight off.',
    practicalTakeaway:
      'Avoid extreme crash diets, keep protein high, stay active, and recalculate your TDEE every 10–15 lbs lost.',
    citations: [
      {
        authors: 'Martins C, Gower BA, Hill JO, Hunter GR',
        year: 2020,
        title:
          'Metabolic adaptation is not a major barrier to weight-loss maintenance',
        journal: 'The American Journal of Clinical Nutrition',
      },
    ],
  },
];
