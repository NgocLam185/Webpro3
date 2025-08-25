import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import './App.css';

// Import components
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import HomePage from './pages/HomePage';
import ToursPage from './pages/ToursPage';
import TourDetailPage from './pages/TourDetailPage';
import DestinationsPage from './pages/DestinationsPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import BookingPage from './pages/BookingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProfilePage from './pages/ProfilePage';
import AdminPage from './pages/AdminPage';
import OfflinePage from './pages/OfflinePage';
import SettingsPage from './pages/SettingsPage';

// Import context providers
import { AuthProvider } from './contexts/AuthContext';
import { BookingProvider } from './contexts/BookingContext';
import { ToursProvider } from './contexts/ToursContext';

// Import utilities
import BackToTop from './components/Common/BackToTop';
import ChatWidget from './components/Common/ChatWidget';
import LoadingOverlay from './components/Common/LoadingOverlay';

function App() {
  return (
    <HelmetProvider>
      <AuthProvider>
        <ToursProvider>
          <BookingProvider>
            <Router>
              <div className="App">
                <Header />
                <main className="main-content">
                  <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/tours" element={<ToursPage />} />
                    <Route path="/tour-detail/:id" element={<TourDetailPage />} />
                    <Route path="/destinations" element={<DestinationsPage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/contact" element={<ContactPage />} />
                    <Route path="/booking" element={<BookingPage />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />
                    <Route path="/profile" element={<ProfilePage />} />
                    <Route path="/settings" element={<SettingsPage />} />
                    <Route path="/admin/*" element={<AdminPage />} />
                    <Route path="/offline" element={<OfflinePage />} />
                  </Routes>
                </main>
                <Footer />
                <BackToTop />
                <ChatWidget />
                <LoadingOverlay />
              </div>
            </Router>
          </BookingProvider>
        </ToursProvider>
      </AuthProvider>
    </HelmetProvider>
  );
}

export default App;