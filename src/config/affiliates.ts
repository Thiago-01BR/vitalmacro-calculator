import type { Goal } from '@/types/calculator';

/**
 * ============================================================================
 * AFFILIATE RECOMMENDATIONS CONFIGURATION
 * ============================================================================
 * Active ClickBank Hoplinks configured across all three fitness goals
 * ("lose_fat" | "maintain" | "build_muscle").
 *
 * You can replace or rotate any `url` below anytime with new ClickBank
 * hoplinks or Amazon Associates links (?tag=yourtag-20).
 */

export interface AffiliateRecommendation {
  id: string;
  badge: string;
  category: string;
  title: string;
  description: string;
  highlights: string[];
  ctaText: string;
  url: string;
}

export const GOAL_RECOMMENDATION_META: Record<
  Goal,
  { headingNote: string; subtitle: string }
> = {
  lose_fat: {
    headingNote: 'Fat Loss & Metabolic Support',
    subtitle:
      'Pair your daily calorie deficit with targeted digestive comfort and cardiometabolic wellness support.',
  },
  maintain: {
    headingNote: 'Daily Vitality & Longevity',
    subtitle:
      'Support healthy circulation, cardiovascular energy, and smooth joint mobility while maintaining your target weight.',
  },
  build_muscle: {
    headingNote: 'Performance & Recovery Stack',
    subtitle:
      'Maximize training blood flow, lifting stamina, and post-workout muscle and joint recovery alongside your surplus.',
  },
};

export const AFFILIATE_RECOMMENDATIONS: Record<
  Goal,
  [AffiliateRecommendation, AffiliateRecommendation]
> = {
  lose_fat: [
    {
      id: 'lose-fat-bellyflush',
      badge: 'Top Pick for Fat Loss',
      category: 'Digestive & Gut Reset',
      title: 'BellyFlush™ Gut Cleanse & Digestive Support',
      description:
        'Shifting into a higher-protein calorie deficit can slow digestion. Support gentle regularity, lighter bloating, and daily gut comfort while you lose weight.',
      highlights: [
        'Botanical blend formulated for healthy digestive flow & regularity',
        'Helps ease occasional bloating and sluggish digestion during diet changes',
        'Simple daily routine designed to complement a structured calorie deficit',
      ],
      ctaText: 'Explore BellyFlush™ Official Offer',
      url: 'https://f38f1riafdwhog85qaqjveaq1w.hop.clickbank.net',
    },
    {
      id: 'lose-fat-cholesterol-wellness',
      badge: 'Metabolic Health',
      category: 'Lipid & Heart Balance',
      title: 'Healthy Cholesterol & Cardiometabolic Protocol',
      description:
        'Many adults start a calorie deficit to improve both their waistline and lab markers. Discover practical daily strategies to support healthy lipid and cholesterol balance.',
      highlights: [
        'Step-by-step nutritional approach for healthy cholesterol levels',
        'Aligns naturally with whole-food macro tracking and fat loss',
        'Clear, actionable guidance for long-term cardiovascular wellness',
      ],
      ctaText: 'View Cholesterol Wellness Guide',
      url: 'https://6c793rm7i93cm2y7nfrcr5xmuu.hop.clickbank.net',
    },
  ],
  maintain: [
    {
      id: 'maintain-venoplus8',
      badge: 'Trending Wellness',
      category: 'Heart & Nitric Oxide',
      title: 'VenoPlus 8™ Heart Health & Nitric Oxide Support',
      description:
        'Support healthy blood flow, vascular elasticity, and steady all-day energy as part of your balanced maintenance nutrition routine.',
      highlights: [
        'Supports natural nitric oxide production and healthy circulation',
        'Nutrient-dense powder scoop formulated for daily cardiovascular care',
        'Helps sustain everyday stamina, focus, and active vitality',
      ],
      ctaText: 'Check VenoPlus 8™ Availability',
      url: 'https://1d706pkgo92lta7fhkt9ym0x3c.hop.clickbank.net',
    },
    {
      id: 'maintain-joint-genesis',
      badge: 'Active Mobility',
      category: 'Joint Cushioning',
      title: 'Joint Genesis™ Daily Joint Comfort & Mobility',
      description:
        'Stay consistent with daily steps, workouts, and an active lifestyle by supporting synovial fluid hydration and smooth, comfortable joint movement.',
      highlights: [
        'Targets joint lubrication, flexibility, and everyday movement comfort',
        'Ideal for active adults keeping up daily walking and resistance workouts',
        'Once-daily capsule backed by modern joint-health nutrition research',
      ],
      ctaText: 'Learn More About Joint Genesis™',
      url: 'https://c614blsbdf2lu983x21el1wyc9.hop.clickbank.net',
    },
  ],
  build_muscle: [
    {
      id: 'build-muscle-venoplus8',
      badge: 'Blood Flow & Stamina',
      category: 'Nitric Oxide Performance',
      title: 'VenoPlus 8™ Nitric Oxide & Circulation Booster',
      description:
        'Healthy nitric oxide levels support oxygen and nutrient delivery to working muscles—helping you power through demanding resistance sessions.',
      highlights: [
        'Promotes nitric oxide signaling for blood flow and workout endurance',
        'Supports nutrient delivery alongside your +300 kcal muscle-building plan',
        'Clean daily scoop that stacks easily with your pre- or post-workout meal',
      ],
      ctaText: 'See VenoPlus 8™ Nitric Oxide Formula',
      url: 'https://1d706pkgo92lta7fhkt9ym0x3c.hop.clickbank.net',
    },
    {
      id: 'build-muscle-balmorex',
      badge: 'Post-Workout Recovery',
      category: 'Muscle & Joint Relief',
      title: 'Balmorex Pro™ Muscle, Back & Joint Recovery Cream',
      description:
        'Heavy squats, presses, and progressive overload put real demand on muscles and joints. Soothe post-training soreness fast so you never miss your next session.',
      highlights: [
        'Fast-absorbing, non-greasy topical recovery cream for back, knees, and shoulders',
        '27-in-1 botanical & soothing complex for targeted post-lifting comfort',
        'Pairs with Joint Genesis™ or progressive strength routines for consistent training',
      ],
      ctaText: 'Explore Balmorex Pro™ Recovery Cream',
      url: 'https://e3e15okel1umkbw-lfq8s28x9v.hop.clickbank.net',
    },
  ],
};
