import './globals.css';

export const metadata = {
  metadataBase: new URL('https://nv-arte.com'),
  title: 'N & V Arte | Original Paintings & Premium Canvas Prints India',
  description:
    'Discover original Indian art, contemporary paintings, and gallery-wrapped canvas prints from ₹1,499. Free insured shipping across India, interactive 3D wall preview, and custom dimensions.',
  keywords: [
    'original paintings',
    'canvas prints India',
    'wall art',
    'living room paintings',
    'bedroom wall art',
    'devotional art',
    'abstract paintings',
    'custom canvas art',
    '3D room wall preview',
    'N & V Arte',
  ],
  authors: [{ name: 'N & V Arte Studio' }],
  creator: 'N & V Arte',
  publisher: 'N & V Arte',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: 'N & V Arte: Original Paintings & Canvas Prints',
    description:
      'Browse curated original paintings, devotional masterpieces, contemporary canvas wall art, and custom prints. Free insured shipping across India & 3D wall preview.',
    url: 'https://nv-arte.com',
    siteName: 'N & V Arte',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: 'https://nv-arte.com/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'N & V Arte Art Gallery Collection',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'N & V Arte | Original Paintings & Canvas Prints',
    description:
      'Curated original paintings and luxury canvas wall art for every room. 3D wall visualization and free shipping in India.',
    creator: '@nvarte',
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
  alternates: {
    canonical: 'https://nv-arte.com',
  },
};

export default function RootLayout({ children }) {
  // JSON-LD Structured Data for Rich Search Results
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': 'https://nv-arte.com/#website',
        url: 'https://nv-arte.com',
        name: 'N & V Arte',
        description: 'Original paintings and luxury canvas prints for every room in India',
        potentialAction: {
          '@type': 'SearchAction',
          target: 'https://nv-arte.com/?q={search_term_string}',
          'query-input': 'required name=search_term_string',
        },
      },
      {
        '@type': 'OnlineStore',
        '@id': 'https://nv-arte.com/#store',
        name: 'N & V Arte',
        url: 'https://nv-arte.com',
        logo: 'https://nv-arte.com/logo.png',
        priceRange: '₹1,499 - ₹6,70,000',
        currenciesAccepted: 'INR',
        paymentAccepted: 'UPI, Credit Card, Debit Card, Net Banking, Cash on Delivery',
        hasMerchantReturnPolicy: {
          '@type': 'MerchantReturnPolicy',
          returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
          merchantReturnDays: 7,
          returnMethod: 'https://schema.org/ReturnByMail',
          returnFees: 'https://schema.org/FreeReturn',
        },
      },
      {
        '@type': 'Organization',
        '@id': 'https://nv-arte.com/#organization',
        name: 'N & V Arte',
        url: 'https://nv-arte.com',
        sameAs: ['https://instagram.com/nvarte', 'https://facebook.com/nvarte'],
      },
    ],
  };

  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
