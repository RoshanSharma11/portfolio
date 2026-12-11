import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { personSchema, websiteSchema, professionalServiceSchema, notableProjectsSchema } from "@/libs/structured-data";
import { Analytics } from "@vercel/analytics/next";
import SiteBackground from "@/components/SiteBackground";

const inter = Inter({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL('https://roshansharma.net'),
  title: {
    default: 'Roshan Sharma | Software Engineer — Backend & Systems Engineering',
    template: '%s | Roshan Sharma',
  },
  description: 'Software engineer and Computer Science undergraduate at NSUT with experience building production applications, transactional backends, concurrent systems, and scalable software.',
  keywords: [
    'Roshan Sharma',
    'Software Engineer',
    'Backend Engineering',
    'Systems Design',
    'Product Engineering',
    'NSUT',
    'Go',
    'TypeScript',
    'Node.js',
    'PostgreSQL',
    'Next.js',
    'UpMentor',
    'GenZFit',
    'Hyve',
    'Matchloop',
    'One Line One Shot',
    'System Design',
    'Concurrency',
    'Distributed Systems',
  ],
  authors: [{ name: 'Roshan Sharma' }],
  creator: 'Roshan Sharma',
  publisher: 'Roshan Sharma',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: 'https://roshansharma.net',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://roshansharma.net',
    title: 'Roshan Sharma | Software Engineer — Backend & Systems Engineering',
    description: 'Software engineer and Computer Science undergraduate at NSUT with experience building production applications, transactional backends, concurrent systems, and scalable software.',
    siteName: 'Roshan Sharma',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Roshan Sharma — Software Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Roshan Sharma | Software Engineer — Backend & Systems Engineering',
    description: 'Software engineer and Computer Science undergraduate at NSUT with experience building production applications, transactional backends, concurrent systems, and scalable software.',
    creator: '@RoshanS25033',
    images: ['/og-image.png'],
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(professionalServiceSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(notableProjectsSchema) }}
        />
      </head>
      <body
        className={`${inter.variable} font-inter antialiased`}
      >
        <SiteBackground />
        <div className="relative z-10">
          {children}
        </div>
        <Analytics />
      </body>
    </html>
  );
}
