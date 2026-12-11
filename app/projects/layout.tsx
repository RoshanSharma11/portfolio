import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Case studies by Roshan Sharma: UpMentor, Matchloop, Hyve, GenZFit, and One Line One Shot — transactional systems, concurrent backends, and production platforms.',
  keywords: [
    'Roshan Sharma Projects',
    'UpMentor',
    'Matchloop',
    'Hyve',
    'GenZFit',
    'One Line One Shot',
    'Software Engineer',
    'Software Engineering Case Studies',
  ],
  alternates: {
    canonical: 'https://roshansharma.net/projects',
  },
  openGraph: {
    title: 'Projects — Roshan Sharma',
    description: 'Case studies by Roshan Sharma: UpMentor, Matchloop, Hyve, GenZFit, and One Line One Shot.',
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
