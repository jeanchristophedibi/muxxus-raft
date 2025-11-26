import {
  FAQ,
  HeroSection,
  SolutionsSection,
  SolutionDetailsSection,
  MobileAppSection,
  SolutionsPathSection,
  SecuritySection,
  PerformanceSection,
  DevelopersSection,
} from '@/components';

export default function Home() {
  return (
    <main>
      <HeroSection />
      <SolutionsSection />
      <SolutionDetailsSection />
      <MobileAppSection />
      <SolutionsPathSection />
      <SecuritySection />
      <PerformanceSection />
      <DevelopersSection />
      <FAQ />
    </main>
  );
}
