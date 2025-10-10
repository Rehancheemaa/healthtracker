import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// ✅ Auth pages (inside /pages/auth)
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';

// ✅ Main pages
import Dashboard from './pages/Dashboard';
import AddChildPage from './pages/AddChildPage';
import VaccinationSchedule from './pages/VaccinationSchedule';
import NotificationPage from './pages/NotificationPage';
import CertificatePage from './pages/CertificatePage';
import AboutPage from './pages/AboutPage';

// ✅ Pet & Health related pages (ensure correct relative paths)
import AddPetPage from './pages/AddPetPage';
import HealthRecordsPage from './pages/HealthRecordsPage';
import ReportsPage from './pages/ReportsPage';
import RemindersPage from './pages/RemindersPage';
import AddVaccinePage from './pages/AddVaccinePage';
import PetDetailsPage from './pages/PetDetailsPage';
import ChildDetailsPage from './pages/ChildDetailsPage';
import Home from 'pages/Home';

const AppRoutes: React.FC = () => {
  return (
    <Routes>
      {/* Default redirect */}
      <Route path="/" element={<Navigate to="/home" replace />} />

      {/* Authentication */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Main application routes */}
      <Route path="/home" element={<Home />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/add-child" element={<AddChildPage />} />
      <Route path="/add-pet" element={<AddPetPage />} />
      <Route path="/vaccinations" element={<VaccinationSchedule />} />
      <Route path="/add-vaccine" element={<AddVaccinePage />} />
      <Route path="/notifications" element={<NotificationPage />} />
      <Route path="/certificates" element={<CertificatePage />} />
      <Route path="/records" element={<HealthRecordsPage />} />
      <Route path="/reminders" element={<RemindersPage />} />
      <Route path="/reports" element={<ReportsPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/child-details" element={<ChildDetailsPage />} />
      <Route path="/pet-details" element={<PetDetailsPage />} />

      {/* Catch-all route */}
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
};

export default AppRoutes;
