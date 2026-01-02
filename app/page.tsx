import Hero from '@/components/Hero';
import AboutSection from '@/components/AboutSection';
import ExperienceSection from '@/components/ExperienceSection';
import ExcellenceSection from '@/components/ExcellenceSection';
import CommunitySection from '@/components/CommunitySection';
import VisionMissionSection from '@/components/VisionMissionSection';
import ProjectsSection from '@/components/ProjectsSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <AboutSection />
      <ExperienceSection />
      <ExcellenceSection />
      <ProjectsSection />
      <CommunitySection />
      <VisionMissionSection />
      <Footer />
    </main>
  );
}
