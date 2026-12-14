import type { Metadata } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { FAQ_ITEMS } from '@/config/faq';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  'https://vitalmacro-calculator.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Free TDEE, Calorie Deficit & Macro Calculator | Mifflin-St Jeor',
  description:
    'Calculate your exact TDEE, daily calorie deficit, and personalized protein, carbs, and fat macros in seconds using the science-backed Mifflin-St Jeor equation.',
  keywords: [
    'TDEE calculator',
    'calorie deficit calculator',
    'macro calculator',
    'Mifflin-St Jeor calculator',
    'BMR calculator',
    'daily calorie calculator',
    'protein carbs fat calculator',
    'weight loss calorie calculator',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: 'VitalMacro',
    title: 'Free TDEE, Calorie Deficit & Macro Calculator | Mifflin-St Jeor',
    description:
      'Instantly calculate your maintenance TDEE, target calorie deficit or surplus, and daily protein, carbs, and fat macros with Balanced, High Protein, and Low Carb presets.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free TDEE, Calorie Deficit & Macro Calculator',
    description:
      'Get your science-backed BMR, TDEE, calorie target, and daily macro breakdown in seconds—100% free, no signup required.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: '9y9P6CWfcwcm6Yv5m1bxT_T_CQQHeyWRfCbz8l2xHJY',
    other: {
      'p:domain_verify': 'd5682940ed309964f0b61b5dd9fbe1c3',
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: 'VitalMacro Free TDEE, Calorie Deficit & Macro Calculator',
        applicationCategory: 'HealthApplication',
        operatingSystem: 'Web',
        url: siteUrl,
        description:
          'Interactive TDEE, BMR, calorie deficit, and macronutrient calculator powered by the Mifflin-St Jeor equation with Imperial and Metric unit support.',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
        featureList: [
          'Mifflin-St Jeor BMR and TDEE calculation',
          'Imperial (lbs, ft/in) and Metric (kg, cm) toggle',
          'Lose Fat, Maintain Weight, and Build Muscle targets',
          'Balanced, High Protein, and Low Carb macro presets',
          'Estimated weekly weight change projection',
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQ_ITEMS.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="min-h-screen bg-white text-slate-900 antialiased selection:bg-emerald-100 selection:text-emerald-950">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
