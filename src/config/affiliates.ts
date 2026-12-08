import type { Goal } from '@/types/calculator';

/**
 * ============================================================================
 * AFFILIATE RECOMMENDATIONS CONFIGURATION
 * ============================================================================
 * Swap in your ClickBank hoplinks, Amazon Associates links, or direct partner
 * tracking URLs below. Every card renders dynamically based on the user's
 * selected goal ("lose_fat" | "maintain" | "build_muscle").
 *
 * Tips for highest conversion:
 * - Amazon Associates: link directly to a high-rated digital food scale,
 *   whey isolate protein, or meal prep containers using your `?tag=yourtag-20`.
 * - ClickBank / Direct Partners: replace `url` with your hoplink or tracking
 *   redirect URL (e.g., `https://hop.clickbank.net/?affiliate=...`).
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
    headingNote: 'Fat Loss Toolkit',
    subtitle:
      'Turn your calorie deficit into predictable weekly fat loss with accurate tracking and high-satiety nutrition.',
  },
  maintain: {
    headingNote: 'Consistency & Balance',
    subtitle:
      'Lock in your maintenance TDEE effortlessly with tools that make everyday macro habits automatic.',
  },
  build_muscle: {
    headingNote: 'Lean Muscle Stack',
    subtitle:
      'Hit your daily protein and +300 kcal surplus cleanly so extra calories fuel strength and recovery.',
  },
};

export const AFFILIATE_RECOMMENDATIONS: Record<
  Goal,
  [AffiliateRecommendation, AffiliateRecommendation]
> = {
  lose_fat: [
    {
      id: 'lose-fat-meal-plan',
      badge: 'Top Pick for Fat Loss',
      category: 'Structured Nutrition',
      title: 'Custom High-Protein Fat Loss Meal Plan',
      description:
        'Eliminate macro guesswork with done-for-you weekly grocery lists and calorie-counted recipes built around a sustainable deficit.',
      highlights: [
        'Pre-portioned recipes matched to your daily calories',
        'High-volume, filling meals to prevent evening cravings',
        'Instant digital access with printable prep checklists',
      ],
      ctaText: 'View Custom Meal Plans',
      // TODO: Replace with your ClickBank hoplink or partner meal plan URL
      url: 'https://example.com/affiliate/fat-loss-meal-plan',
    },
    {
      id: 'lose-fat-food-scale',
      badge: 'Essential Gear',
      category: 'Kitchen Precision',
      title: 'Digital Kitchen Food Scale & Macro Prep Kit',
      description:
        'Studies show eyeballing portions can hide 300–500 untracked calories a day. Measure proteins, oils, and carbs in seconds.',
      highlights: [
        '0.1g / 1g precision sensor with instant oz/g toggle',
        'Tare function for zero-mess bowl and plate weighing',
        'Pairs seamlessly with any macro tracking app',
      ],
      ctaText: 'Check Top-Rated Food Scales',
      // TODO: Replace with your Amazon Associates affiliate link (?tag=your-tag-20)
      url: 'https://example.com/affiliate/amazon-digital-food-scale',
    },
  ],
  maintain: [
    {
      id: 'maintain-macro-cookbook',
      badge: 'Reader Favorite',
      category: 'Everyday Recipes',
      title: '20-Minute Macro-Friendly Cookbook',
      description:
        'Stay effortlessly within your maintenance calories with quick, family-friendly breakfasts, lunches, and dinners.',
      highlights: [
        'Exact calories and P/C/F macros listed per serving',
        'Budget-friendly ingredients from any local grocery store',
        'Smart swaps for takeout favorites without feeling restricted',
      ],
      ctaText: 'Explore Macro Recipes',
      // TODO: Replace with your Amazon or ClickBank affiliate link
      url: 'https://example.com/affiliate/macro-cookbook',
    },
    {
      id: 'maintain-meal-containers',
      badge: 'Time Saver',
      category: 'Weekly Prep',
      title: 'Portion-Control Glass Meal Prep Containers',
      description:
        'Prep 3–4 days of balanced meals in under an hour so busy workdays never derail your maintenance targets.',
      highlights: [
        'Leak-proof BPA-free lids, microwave and dishwasher safe',
        'Pre-sized compartments help keep portions consistent',
        'Durable borosilicate glass with zero odor retention',
      ],
      ctaText: 'See Prep Container Sets',
      // TODO: Replace with your Amazon Associates affiliate link (?tag=your-tag-20)
      url: 'https://example.com/affiliate/meal-prep-containers',
    },
  ],
  build_muscle: [
    {
      id: 'build-muscle-protein',
      badge: 'Best Value Per Gram',
      category: 'Clean Supplementation',
      title: 'Grass-Fed Whey Isolate Protein Powder',
      description:
        'Hit your daily muscle-building protein target cleanly without excess fats or sugars—fast-digesting for post-workout recovery.',
      highlights: [
        '25g+ complete protein and ~110 kcal per scoop',
        'Third-party tested for purity with low lactose',
        'Mixes smoothly in shakes, oats, or yogurt bowls',
      ],
      ctaText: 'Compare Clean Whey Isolates',
      // TODO: Replace with your Amazon Associates or supplement partner link
      url: 'https://example.com/affiliate/whey-isolate-protein',
    },
    {
      id: 'build-muscle-creatine-program',
      badge: 'Strength & Hypertrophy',
      category: 'Performance Stack',
      title: 'Micronized Creatine + Hypertrophy Guide',
      description:
        'Maximize your +300 kcal lean surplus by pairing progressive overload training with the most researched strength supplement.',
      highlights: [
        'Supports higher training volume and lean mass gains',
        'Pure unflavored creatine monohydrate (5g daily)',
        'Pairs with structured 4-day & 5-day lifting splits',
      ],
      ctaText: 'View Strength & Creatine Picks',
      // TODO: Replace with your Amazon Associates or ClickBank affiliate link
      url: 'https://example.com/affiliate/creatine-hypertrophy-stack',
    },
  ],
};
