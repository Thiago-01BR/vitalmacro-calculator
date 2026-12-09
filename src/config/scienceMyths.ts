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
  {
    id: 'creatine-hair-loss-kidneys',
    category: 'Strength & Training',
    verdict: 'Myth',
    myth: 'Creatine monohydrate causes hair loss and damages healthy kidneys.',
    evidenceHeadline:
      'Direct clinical trials show zero hair follicle loss, no DHT spike, and strong renal safety.',
    summary:
      'The baldness rumor came from a single 2009 rugby study that never actually measured hair. In 2025, a 12-week randomized placebo-controlled trial directly assessed follicular density, hair thickness, and DHT levels on 5g/day of creatine and found zero differences versus placebo—aligning with decades of safety data in healthy kidneys.',
    practicalTakeaway:
      'Take 3–5g of plain creatine monohydrate daily to preserve strength and lean muscle—even during a fat-loss deficit.',
    citations: [
      {
        authors: 'Lak M, Forbes SC, Ashtary-Larky D, et al.',
        year: 2025,
        title:
          'Does creatine cause hair loss? A 12-week randomized controlled trial',
        journal: 'Journal of the International Society of Sports Nutrition',
      },
      {
        authors: 'Antonio J, Candow DG, Forbes SC, et al.',
        year: 2021,
        title:
          'Common questions and misconceptions about creatine supplementation: what does the scientific evidence really show?',
        journal: 'Journal of the International Society of Sports Nutrition',
      },
    ],
  },
  {
    id: 'sleep-deprivation-fat-vs-muscle-loss',
    category: 'Metabolism',
    verdict: 'Nuanced',
    myth: 'Sleep duration does not matter for fat loss as long as you hit your calorie deficit.',
    evidenceHeadline:
      'Short sleep shifts weight loss away from body fat and toward lean muscle loss.',
    summary:
      'In a controlled crossover trial, dieting adults who slept 5.5 hours instead of 8.5 hours on the exact same calorie deficit lost 55% less body fat and 60% more fat-free muscle mass. A separate clinical trial found that extending sleep by ~1.2 hours helped short-sleeping adults spontaneously eat ~270 fewer calories per day.',
    practicalTakeaway:
      'Aim for 7–8.5 hours of sleep per night so your calorie deficit burns stored body fat rather than hard-earned muscle.',
    citations: [
      {
        authors: 'Nedeltcheva AV, Kilkus JM, Imperial J, Schoeller DA, Penev PD',
        year: 2010,
        title:
          'Insufficient sleep undermines dietary efforts to reduce adiposity',
        journal: 'Annals of Internal Medicine',
      },
      {
        authors: 'Tasali E, Wroblewski K, Kahn E, Kilkus J, Schoeller DA',
        year: 2022,
        title:
          'Effect of Sleep Extension on Objectively Assessed Energy Intake Among Adults With Overweight in Real-life Settings: A Randomized Clinical Trial',
        journal: 'JAMA Internal Medicine',
      },
    ],
  },
  {
    id: 'diet-soda-artificial-sweeteners',
    category: 'Fat Loss',
    verdict: 'Myth',
    myth: 'Diet soda and zero-calorie sweeteners spike insulin and block weight loss.',
    evidenceHeadline:
      'Replacing sugary drinks with zero-calorie beverages reduces weight comparably to water.',
    summary:
      'Across a 1-year randomized clinical trial and a comprehensive JAMA Network Open meta-analysis, substituting sugar-sweetened beverages with low- or no-calorie sweetened drinks consistently reduced body weight, BMI, and body fat—matching (and in adherence-heavy phases slightly outperforming) plain water.',
    practicalTakeaway:
      'Prioritize water first, but feel free to use zero-calorie beverages if they curb sweet cravings and keep your deficit effortless.',
    citations: [
      {
        authors: 'McGlynn ND, Khan TA, Wang L, et al.',
        year: 2022,
        title:
          'Association of Low- and No-Calorie Sweetened Beverages as a Replacement for Sugar-Sweetened Beverages With Body Weight and Cardiometabolic Risk: A Systematic Review and Meta-analysis',
        journal: 'JAMA Network Open',
      },
      {
        authors: 'Peters JC, Beck J, Cardel M, et al.',
        year: 2016,
        title:
          'The effects of water and non-nutritive sweetened beverages on weight loss and weight maintenance: A 1-year randomized clinical trial',
        journal: 'Obesity',
      },
    ],
  },
  {
    id: 'concurrent-cardio-kills-gains',
    category: 'Strength & Training',
    verdict: 'Nuanced',
    myth: 'Doing cardio alongside lifting destroys muscle hypertrophy ("cardio kills gains").',
    evidenceHeadline:
      'Concurrent cardio does not blunt muscle growth or max strength when programmed smartly.',
    summary:
      'Updated meta-analyses pooling dozens of concurrent training studies confirm that adding aerobic cardio to resistance training does not reduce whole-muscle or muscle-fiber hypertrophy. Only explosive power can dip slightly when exhausting cardio is performed immediately before lifting in the same workout.',
    practicalTakeaway:
      'Lift weights first and do cardio afterward (or separate sessions by a few hours) to build muscle and cardiovascular fitness together.',
    citations: [
      {
        authors: 'Schumann M, Feuerbacher JF, Sünkeler M, et al.',
        year: 2022,
        title:
          'Compatibility of Concurrent Aerobic and Strength Training for Skeletal Muscle Size and Function: An Updated Systematic Review and Meta-Analysis',
        journal: 'Sports Medicine',
      },
      {
        authors: 'Lundberg TR, Feuerbacher JF, Sünkeler M, Schumann M',
        year: 2022,
        title:
          'The Effects of Concurrent Aerobic and Strength Training on Muscle Fiber Hypertrophy: A Systematic Review and Meta-Analysis',
        journal: 'Sports Medicine',
      },
    ],
  },
  {
    id: 'ten-thousand-steps-threshold',
    category: 'Fat Loss',
    verdict: 'Myth',
    myth: 'Walking does not improve health or fat loss unless you hit 10,000 steps daily.',
    evidenceHeadline:
      'Major health benefits start around 4,000–6,000 steps and plateau near 7,000–9,000.',
    summary:
      'The famous 10,000-step benchmark originated from a 1965 Japanese pedometer marketing campaign, not clinical science. A Lancet Public Health meta-analysis of nearly 48,000 adults across 15 cohorts found steep mortality and cardiometabolic risk reductions starting at 4,000–6,000 steps/day, leveling off around 6,000–8,000 (ages 60+) and 8,000–10,000 (under 60).',
    practicalTakeaway:
      'Add 2,000–3,000 extra daily steps above your current baseline—consistency around 7,500+ steps beats perfection.',
    citations: [
      {
        authors: 'Paluch AE, Bajpai S, Bassett DR, et al.',
        year: 2022,
        title:
          'Daily steps and all-cause mortality: a meta-analysis of 15 international cohorts',
        journal: 'The Lancet Public Health',
      },
    ],
  },
  {
    id: 'ultra-processed-foods-same-macros',
    category: 'Protein & Macros',
    verdict: 'Nuanced',
    myth: '1,000 calories of ultra-processed snacks keeps you just as full as 1,000 calories of whole foods.',
    evidenceHeadline:
      'Ultra-processed diets trigger ~500 extra calories/day of spontaneous eating via lower satiety.',
    summary:
      'In a landmark NIH inpatient metabolic ward study, volunteers offered ultra-processed versus unprocessed meals matched for presented calories, macronutrients, sugar, sodium, and fiber spontaneously ate roughly 500 more calories per day on the ultra-processed menu due to faster eating rates and weaker gut fullness hormones.',
    practicalTakeaway:
      'Build 80% of your macro targets around minimally processed proteins, fruits, potatoes, oats, and vegetables so hunger stays effortless.',
    citations: [
      {
        authors: 'Hall KD, Ayuketah A, Brychta R, et al.',
        year: 2019,
        title:
          'Ultra-Processed Diets Cause Excess Calorie Intake and Weight Gain: An Inpatient Randomized Controlled Trial of Ad Libitum Food Intake',
        journal: 'Cell Metabolism',
      },
    ],
  },
];
