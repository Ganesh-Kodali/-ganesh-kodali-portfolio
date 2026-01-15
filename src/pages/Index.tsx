import { useState, useCallback } from 'react';
import BootLoader from '@/components/BootLoader';
import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import SkillsSection from '@/components/SkillsSection';
import ExperienceSection from '@/components/ExperienceSection';
import ProjectsSection from '@/components/ProjectsSection';
import ContactSection from '@/components/ContactSection';

const Index = () => {
  const [isBooted, setIsBooted] = useState(false);

  const handleBootComplete = useCallback(() => {
    setIsBooted(true);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Boot loader animation */}
      {!isBooted && <BootLoader onComplete={handleBootComplete} />}

      {/* Main content */}
      {isBooted && (
        <>
          <Navigation />
          <main>
            <HeroSection />
            <AboutSection />
            <SkillsSection />
            <ExperienceSection />
            <ProjectsSection />
            <ContactSection />
          </main>
        </>
      )}
    </div>
  );
};

export default Index;
