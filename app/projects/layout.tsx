import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Projects by Roshan Sharma - Software Development Portfolio',
  description: 'Projects by Roshan Sharma, led by UpMentor, GenZFit, Hyve, Matchloop, and Tool Snitch — production marketplaces, mobile apps, a campus platform, and high-performance backends.',
  keywords: [
    'Roshan Sharma Projects',
    'UpMentor',
    'GenZFit',
    'Hyve',
    'Matchloop',
    'Tool Snitch',
    'Software Developer Portfolio',
    'Software Engineering Case Studies',
  ],
  alternates: {
    canonical: 'https://roshansharma.net/projects',
  },
  openGraph: {
    title: 'Projects by Roshan Sharma - Software Development Portfolio',
    description: 'Notable projects by Roshan Sharma: UpMentor, GenZFit, Hyve, Matchloop, and Tool Snitch.',
    url: 'https://roshansharma.net/projects',
  },
};

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
