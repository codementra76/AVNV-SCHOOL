import React from 'react';
import { MotionConfig } from 'framer-motion';
import { AppProvider } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AnnouncementBar } from './components/AnnouncementBar';
import { AboutSection } from './components/AboutSection';
import { StatsSection } from './components/StatsSection';
import { HeadmasterSection } from './components/HeadmasterSection';
import { AcademicsSection } from './components/AcademicsSection';
import { ITVocationalSection } from './components/ITVocationalSection';
import { ProjectsSection } from './components/ProjectsSection';
import { FacultySection } from './components/FacultySection';
import { FacilitiesSection } from './components/FacilitiesSection';
import { AchievementsSection } from './components/AchievementsSection';
import { GallerySection } from './components/GallerySection';
import { VirtualTourSection } from './components/VirtualTourSection';
import { NoticeBoardSection } from './components/NoticeBoardSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { SmartAssistant } from './components/SmartAssistant';
import { BackToTop } from './components/BackToTop';

export const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <AppProvider>
        <div id="top" className="min-h-screen bg-white text-[#0B1F3A] dark:bg-[#061224] dark:text-slate-100">
          <Navbar />
          <main>
            <HeroSection />
            <AnnouncementBar />
            <AboutSection />
            <StatsSection />
            <HeadmasterSection />
            <AcademicsSection />
            <ITVocationalSection />
            <ProjectsSection />
            <FacultySection />
            <FacilitiesSection />
            <AchievementsSection />
            <GallerySection />
            <VirtualTourSection />
            <NoticeBoardSection />
            <ContactSection />
          </main>
          <Footer />
          <BackToTop />
          <SmartAssistant />
        </div>
      </AppProvider>
    </MotionConfig>
  );
};

export default App;
