'use client';

import dynamic from 'next/dynamic';
import { MotionConfig } from 'framer-motion';

import HeroSection from '@/components/sections/HeroSection';
import AboutPageContent from '@/components/sections/AboutPageContent';
import BehindCodeSection from '@/components/sections/BehindCodeSection';
import ToolsSection from '@/components/sections/ToolsSection';
import CertificatesSection from '@/components/sections/CertificatesSection';
import JourneySection from '@/components/sections/JourneySection';
import ProjectsSection from '@/components/sections/ProjectsSection';
import MusicPlayerTrigger from '@/components/sections/MusicPlayerTrigger';
import QuoteSection from '@/components/sections/QuoteSection';

const ScrollHandler = dynamic(
  () => import('@/components/features/ScrollHandler'),
  {
    ssr: false,
  }
);

export default function HomePage() {
  return (
    <MotionConfig reducedMotion="user">
      <main>
        <ScrollHandler />

        <HeroSection />

        <AboutPageContent />

        <BehindCodeSection />

        <ProjectsSection />

        <ToolsSection />

        <JourneySection />

        <CertificatesSection />

        <QuoteSection />

        <MusicPlayerTrigger />
      </main>
    </MotionConfig>
  );
}
