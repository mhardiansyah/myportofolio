import Sidebar from "@/components/portfolio/Sidebar";
import HeroSection from "@/components/portfolio/HeroSection";
import AboutSection from "@/components/portfolio/AboutSection";
import SkillsSection from "@/components/portfolio/SkillsSection";
import GitHubSection from "@/components/portfolio/GitHubSection";
import ProjectsSection from "@/components/portfolio/ProjectsSection";
import AchievementsSection from "@/components/portfolio/AchievementsSection";
import ContactSection from "@/components/portfolio/ContactSection";

const Index = () => {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 lg:ml-64">
        <div className="mx-auto max-w-4xl px-6 lg:px-12">
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <GitHubSection />
          <ProjectsSection />
          <AchievementsSection />
          <ContactSection />
        </div>
      </main>
    </div>
  );
};

export default Index;
