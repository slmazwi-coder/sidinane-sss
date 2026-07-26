import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { ChatbotWidget } from './components/ChatbotWidget';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Staff } from './pages/Staff';
import { Subjects } from './pages/Subjects';
import { Gallery } from './pages/Gallery';
import { Documents } from './pages/Documents';
import { Achievements } from './pages/Achievements';
import { Activities } from './pages/Activities';
import { Admissions } from './pages/Admissions';
import { Contact } from './pages/Contact';
import { ParentLanding } from './pages/ParentLanding';
import { ParentLogin } from './pages/ParentLogin';
import { ParentPortal } from './pages/ParentPortal';

// Admin imports
import { AdminLogin } from './admin/AdminLogin';
import { AdminLayout } from './admin/AdminLayout';
import { AdminDashboard } from './admin/Dashboard';
import { ProtectedRoute } from './admin/ProtectedRoute';
import { NewsEditor } from './admin/editors/NewsEditor';
import { AboutEditor } from './admin/editors/AboutEditor';
import { AchievementsEditor } from './admin/editors/AchievementsEditor';
import { DocumentsEditor } from './admin/editors/DocumentsEditor';
import { ExtraCurricularEditor } from './admin/editors/ExtraCurricularEditor';
import { ApplicationsEditor } from './admin/editors/ApplicationsEditor';
import { ContactEditor } from './admin/editors/ContactEditor';
import { StudentDocsEditor } from './admin/editors/StudentDocsEditor';

const HomePage = () => (
  <>
    <Hero />
    <Home />
  </>
);

const PageShell = ({ children }: { children: React.ReactNode }) => (
  <>
    <Navbar />
    <main className="flex-grow">{children}</main>
    <Footer />
  </>
);

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<PageShell><HomePage /></PageShell>} />
        <Route path="/about" element={<PageShell><About /></PageShell>} />
        <Route path="/staff" element={<PageShell><Staff /></PageShell>} />
        <Route path="/subjects" element={<PageShell><Subjects /></PageShell>} />
        <Route path="/gallery" element={<PageShell><Gallery /></PageShell>} />
        <Route path="/documents" element={<PageShell><Documents /></PageShell>} />
        <Route path="/achievements" element={<PageShell><Achievements /></PageShell>} />
        <Route path="/activities" element={<PageShell><Activities /></PageShell>} />
        <Route path="/admissions" element={<PageShell><Admissions /></PageShell>} />
        <Route path="/contact" element={<PageShell><Contact /></PageShell>} />

        {/* Parent portal routes */}
        <Route path="/parent" element={<ParentLanding />} />
        <Route path="/parent/login" element={<ParentLogin />} />
        <Route path="/parent/portal" element={<ParentPortal />} />
        <Route path="/learner" element={<Navigate to="/parent" replace />} />
        <Route path="/learner/login" element={<Navigate to="/parent/login" replace />} />

        {/* Admin routes */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}>
          <Route index element={<AdminDashboard />} />
          <Route path="news" element={<NewsEditor />} />
          <Route path="about" element={<AboutEditor />} />
          <Route path="achievements" element={<AchievementsEditor />} />
          <Route path="documents" element={<DocumentsEditor />} />
          <Route path="extra-curricular" element={<ExtraCurricularEditor />} />
          <Route path="applications" element={<ApplicationsEditor />} />
          <Route path="learner-documents" element={<StudentDocsEditor />} />
          <Route path="contact" element={<ContactEditor />} />
        </Route>

        {/* Catch-all: redirect unknown paths to home instead of showing a blank page */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <ChatbotWidget />
    </Router>
  );
}
