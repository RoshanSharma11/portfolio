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
    default: 'Roshan Sharma - Software Developer | Hire Expert Developer',
    template: '%s | Roshan Sharma',
  },
  description: 'Roshan Sharma — Software Developer. Production work includes UpMentor, GenZFit, Hyve, Matchloop, and Tool Snitch. Expert in TypeScript, React, Next.js, React Native, Go, and Node.js. Available for remote and freelance software engineering work.',
  keywords: [
    'Roshan Sharma',
    'Software Developer',
    'Software Engineer',
    'Freelance Software Engineer',
    'Backend Developer',
    'Frontend Developer',
    'Hire Software Developer',
    'Remote Software Engineer',
    'Python Developer',
    'TypeScript Developer',
    'Node.js Developer',
    'React Developer',
    'Next.js Developer',
    'UpMentor',
    'GenZFit',
    'Hyve',
    'Matchloop',
    'Tool Snitch',
    'System Design',
    'Scalable Architecture',
    'Distributed Systems',
    'Software Engineer for Hire',
    'Software Developer Portfolio',
    'Web Development Expert',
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
    title: 'Roshan Sharma - Software Developer | Hire Expert Developer',
    description: 'Software Developer. Notable work includes UpMentor, GenZFit, Hyve, Matchloop, and Tool Snitch. Available for remote and freelance work.',
    siteName: 'Roshan Sharma Portfolio',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Roshan Sharma - Software Developer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Roshan Sharma - Software Developer | Hire Expert Developer',
    description: 'Software Developer. Notable work includes UpMentor, GenZFit, Hyve, Matchloop, and Tool Snitch. Available for remote and freelance work.',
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
