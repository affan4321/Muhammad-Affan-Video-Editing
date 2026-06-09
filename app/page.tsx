import { getAllProjects } from '@/lib/projects';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ProjectShelf from '@/components/ProjectShelf';
import SkillsSection from '@/components/SkillsSection';
import ContactSection from '@/components/ContactSection';

export default async function HomePage() {
  const allProjects = await getAllProjects();

  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <ProjectShelf projects={allProjects} />
      <SkillsSection />
      <ContactSection />
    </main>
  );
}
