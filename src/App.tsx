import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { AppProvider } from './context/AppContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';

const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const AcademicsPage = lazy(() =>
  import('./pages/AcademicsPage').then((m) => ({ default: m.AcademicsPage }))
);
const ITVocationalPage = lazy(() =>
  import('./pages/ITVocationalPage').then((m) => ({ default: m.ITVocationalPage }))
);
const FacultyPage = lazy(() =>
  import('./pages/FacultyPage').then((m) => ({ default: m.FacultyPage }))
);
const StudentProjectsPage = lazy(() =>
  import('./pages/StudentProjectsPage').then((m) => ({ default: m.StudentProjectsPage }))
);
const ProjectDetailPage = lazy(() =>
  import('./pages/ProjectDetailPage').then((m) => ({ default: m.ProjectDetailPage }))
);
const AchievementsPage = lazy(() =>
  import('./pages/AchievementsPage').then((m) => ({ default: m.AchievementsPage }))
);
const GalleryPage = lazy(() =>
  import('./pages/GalleryPage').then((m) => ({ default: m.GalleryPage }))
);
const NoticesPage = lazy(() =>
  import('./pages/NoticesPage').then((m) => ({ default: m.NoticesPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

const RouteFallback: React.FC = () => (
  <div className="flex min-h-[50vh] items-center justify-center bg-white dark:bg-[#061224]">
    <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#0B1F3A] border-t-[#D4AF37] dark:border-white/20 dark:border-t-[#D4AF37]" />
  </div>
);

export const App: React.FC = () => {
  const basename = import.meta.env.BASE_URL === '/' ? undefined : import.meta.env.BASE_URL;

  return (
    <MotionConfig reducedMotion="user">
      <AppProvider>
        <BrowserRouter basename={basename}>
          <Layout>
            <Suspense fallback={<RouteFallback />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/academics" element={<AcademicsPage />} />
                <Route path="/it-vocational" element={<ITVocationalPage />} />
                <Route path="/faculty" element={<FacultyPage />} />
                <Route path="/student-projects" element={<StudentProjectsPage />} />
                <Route path="/student-projects/:projectId" element={<ProjectDetailPage />} />
                <Route path="/achievements" element={<AchievementsPage />} />
                <Route path="/gallery" element={<GalleryPage />} />
                <Route path="/notices" element={<NoticesPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </Layout>
        </BrowserRouter>
      </AppProvider>
    </MotionConfig>
  );
};

export default App;
