import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { HandbookProvider } from './context/HandbookContext';
import HandbookLayout from './components/HandbookLayout';

import HomePage from './pages/HomePage';
import InterviewPrepPage from './pages/InterviewPrepPage';
import AIToolsPage from './pages/AIToolsPage';
import CodingToolsPage from './pages/CodingToolsPage';
import GitGithubPage from './pages/GitGithubPage';
import LinkedInNetworkingPage from './pages/LinkedInNetworkingPage';
import ResumePrepPage from './pages/ResumePrepPage';
import CertificationsPage from './pages/CertificationsPage';
import EventsPage from './pages/EventsPage';
import HackathonsPage from './pages/HackathonsPage';
import PaperPublicationsPage from './pages/PaperPublicationsPage';
import StartupEntrepreneurshipPage from './pages/StartupEntrepreneurshipPage';
import ProjectsPage from './pages/ProjectsPage';
import CodingPracticePage from './pages/CodingPracticePage';
import VTUSubjectsPage from './pages/VTUSubjectsPage';
import CgpaSgpaPage from './pages/CgpaSgpaPage';
import TodoCalendarPage from './pages/TodoCalendarPage';
import EmailCommunicationPage from './pages/EmailCommunicationPage';
import BuildInAMinutePage from './pages/BuildInAMinutePage';
import FullHandbookPrintPage from './pages/FullHandbookPrintPage';

function WithLayout({ children }) {
  return <HandbookLayout>{children}</HandbookLayout>;
}

export default function App() {
  return (
    <HandbookProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/print-handbook" element={<FullHandbookPrintPage />} />
          <Route path="/" element={<WithLayout><HomePage /></WithLayout>} />
          <Route path="/interview-preparation" element={<WithLayout><InterviewPrepPage /></WithLayout>} />
          <Route path="/ai-tools" element={<WithLayout><AIToolsPage /></WithLayout>} />
          <Route path="/coding-tools" element={<WithLayout><CodingToolsPage /></WithLayout>} />
          <Route path="/git-github" element={<WithLayout><GitGithubPage /></WithLayout>} />
          <Route path="/linkedin-networking" element={<WithLayout><LinkedInNetworkingPage /></WithLayout>} />
          <Route path="/resume-preparation" element={<WithLayout><ResumePrepPage /></WithLayout>} />
          <Route path="/certifications" element={<WithLayout><CertificationsPage /></WithLayout>} />
          <Route path="/events" element={<WithLayout><EventsPage /></WithLayout>} />
          <Route path="/hackathons" element={<WithLayout><HackathonsPage /></WithLayout>} />
          <Route path="/paper-publications" element={<WithLayout><PaperPublicationsPage /></WithLayout>} />
          <Route path="/startup-entrepreneurship" element={<WithLayout><StartupEntrepreneurshipPage /></WithLayout>} />
          <Route path="/projects" element={<WithLayout><ProjectsPage /></WithLayout>} />
          <Route path="/coding-practice" element={<WithLayout><CodingPracticePage /></WithLayout>} />
          <Route path="/vtu-subjects" element={<WithLayout><VTUSubjectsPage /></WithLayout>} />
          <Route path="/cgpa-sgpa" element={<WithLayout><CgpaSgpaPage /></WithLayout>} />
          <Route path="/todo-calendar" element={<WithLayout><TodoCalendarPage /></WithLayout>} />
          <Route path="/email-communication" element={<WithLayout><EmailCommunicationPage /></WithLayout>} />
          <Route path="/build-in-a-minute" element={<WithLayout><BuildInAMinutePage /></WithLayout>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </HandbookProvider>
  );
}
