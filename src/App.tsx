import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { ProgressProvider } from './context/ProgressContext';
import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/Home/HomePage';
import { DashboardPage } from './pages/Dashboard/DashboardPage';
import { RoadmapPage } from './pages/Roadmap/RoadmapPage';
import { DailyLessonPage } from './pages/DailyLesson/DailyLessonPage';
import { AssessmentsPage } from './pages/Assessments/AssessmentsPage';
import { FinalProjectPage } from './pages/FinalProject/FinalProjectPage';
import { IntroController } from './components/intro/IntroController';

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <ProgressProvider>
        <BrowserRouter>
          <IntroController />
          <Layout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/roadmap" element={<RoadmapPage />} />
              <Route path="/days/:dayNumber" element={<DailyLessonPage />} />
              <Route path="/assessments" element={<AssessmentsPage />} />
              <Route path="/final-project" element={<FinalProjectPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Layout>
        </BrowserRouter>
      </ProgressProvider>
    </ThemeProvider>
  );
};

export default App;
