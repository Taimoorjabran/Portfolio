'use client';

import React from 'react';
import SiteNavbar from '@/components/site/SiteNavbar';
import HeroSection from '../components/mainPage/HeroSection';
import AboutSection from '../components/mainPage/AboutSection';
import ProjectsSection from '../components/mainPage/ProjectSection';
import SkillsSection from '../components/mainPage/SkillsSection';
import BackToTopButton from '../components/mainPage/BackToTopButton';
import ContactSection from '@/components/mainPage/ContactSection';
import Footer from '@/components/mainPage/Footer';
import ExperienceSection from '@/components/mainPage/ExperienceSection';
import ConsultingSection from '@/components/mainPage/ConsultingSection';
import DemoSection from '@/components/mainPage/DemoSection';

const Home: React.FC = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <SiteNavbar />
      <HeroSection scrollToSection={scrollToSection} />
      <AboutSection />
      <ProjectsSection />
      <ConsultingSection scrollToSection={scrollToSection} />
      <DemoSection scrollToSection={scrollToSection} />
      <SkillsSection />
      <ExperienceSection />
      <ContactSection />
      <Footer />
      <BackToTopButton scrollToSection={scrollToSection} />
    </div>
  );
};

export default Home;