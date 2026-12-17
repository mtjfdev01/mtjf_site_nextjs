import {
  Poppins,
  Montserrat,
  Baloo_2,
  Work_Sans,
  IBM_Plex_Mono,
  Noto_Nastaliq_Urdu,
} from 'next/font/google';
import './globals.css';
import AppShell from '@/components/layout/AppShell';
import ThirdPartyTrackers from '@/components/analytics/ThirdPartyTrackers';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-poppins',
});

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
  preload: false,
  variable: '--font-montserrat',
});

const baloo2 = Baloo_2({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  preload: false,
  variable: '--font-baloo-2',
});

const workSans = Work_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
  preload: false,
  variable: '--font-work-sans',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  display: 'swap',
  preload: false,
  variable: '--font-ibm-plex-mono',
});

const notoNastaliqUrdu = Noto_Nastaliq_Urdu({
  subsets: ['arabic'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  preload: false,
  variable: '--font-noto-nastaliq-urdu',
});

export const metadata = {
  metadataBase: new URL('https://mtjfoundation.org'),
  title: {
    default: 'MTJ Foundation',
    template: '%s | MTJ Foundation',
  },
  description:
    'Molana Tariq Jamil (MTJ) Foundation is a non-profit organization in Pakistan dedicated to healthcare, education, clean water, orphan care, and disaster relief.',
  icons: {
    icon: [{ url: '/favicon.webp', type: 'image/webp' }],
    shortcut: '/favicon.webp',
    apple: '/favicon.webp',
  },
  manifest: '/manifest.json',
  openGraph: {
    type: 'website',
    siteName: 'MTJ Foundation',
    locale: 'en_US',
    url: 'https://mtjfoundation.org',
    title: 'MTJ Foundation | Serving Humanity with Compassion',
    description:
      'Molana Tariq Jamil (MTJ) Foundation is a non-profit organization in Pakistan dedicated to healthcare, education, clean water, orphan care, and disaster relief.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MTJ Foundation | Serving Humanity with Compassion',
    description:
      'Molana Tariq Jamil (MTJ) Foundation is a non-profit organization in Pakistan dedicated to healthcare, education, clean water, orphan care, and disaster relief.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#000000',
};

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'NGO',
  name: 'MTJ Foundation',
  alternateName: 'Molana Tariq Jamil Foundation',
  url: 'https://mtjfoundation.org',
  logo: 'https://mtjfoundation.org/logo512.png',
  sameAs: [
    'https://www.facebook.com/MTJFoundationPakistan/',
    'https://www.instagram.com/mtjfoundation_pakistan/',
    'https://www.youtube.com/@MTJFoundation',
    'https://www.linkedin.com/company/mtj-foundation/',
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${poppins.variable} ${montserrat.variable} ${baloo2.variable} ${workSans.variable} ${ibmPlexMono.variable} ${notoNastaliqUrdu.variable}`} suppressHydrationWarning>
      <body className={poppins.className} suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: 'none' }}
            src="https://www.facebook.com/tr?id=1330219438379131&ev=PageView&noscript=1"
            alt=""
          />
          <img
            height="1"
            width="1"
            style={{ display: 'none' }}
            src="https://www.facebook.com/tr?id=2628530690852962&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        <AppShell>{children}</AppShell>
        <ThirdPartyTrackers />
      </body>
    </html>
  );
}
