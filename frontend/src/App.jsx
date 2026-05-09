import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Context Providers
import { AuthProvider } from './context/AuthContext';
import { BookingProvider } from './context/BookingContext';
import { ThemeProvider } from './context/ThemeContext';
import { FavoriteProvider } from './context/FavoriteContext';

// Components
import Layout from './components/layout/Layout';
import Loader from './components/common/Loader';
import ProtectedRoute from './components/common/ProtectedRoute';

// Lazy loaded pages
const Home = lazy(() => import('./pages/Home'));
const Accommodations = lazy(() => import('./pages/Accommodations'));
const AccommodationDetail = lazy(() => import('./pages/AccommodationDetailPage'));
const Booking = lazy(() => import('./pages/BookingPage'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const TripPlanner = lazy(() => import('./pages/TripPlannerPage'));
const VisitingPlaces = lazy(() => import('./pages/VisitingPlaces'));
const ForgotPassword = lazy(() => import('./pages/ForgotPassword'));
const ResetPassword = lazy(() => import('./pages/ResetPassword'));
const Favorites = lazy(() => import('./pages/Favorites'));
const Culture = lazy(() => import('./pages/Culture'));
function App() {
  return (
    <Router>
      <AuthProvider>
        <BookingProvider>
          <FavoriteProvider>
            <ThemeProvider>
              <Suspense fallback={<Loader />}>
                <Layout>
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/forgot-password" element={<ForgotPassword />} />
                    <Route path="/reset-password" element={<ResetPassword />} />
                    <Route path="/accommodations" element={<Accommodations />} />
                    <Route path="/accommodations/:id" element={<AccommodationDetail />} />
                    <Route path="/places" element={<VisitingPlaces />} />
                    <Route path="/favorites" element={<Favorites />} />
                    <Route path="/culture" element={<Culture />} />
                    
                    {/* Protected Routes */}
                    <Route path="/planner" element={
                      <ProtectedRoute>
                        <TripPlanner />
                      </ProtectedRoute>
                    } />
                    <Route path="/booking/:id" element={
                      <ProtectedRoute>
                        <Booking />
                      </ProtectedRoute>
                    } />
                    <Route path="/dashboard" element={
                      <ProtectedRoute>
                        <Dashboard />
                      </ProtectedRoute>
                    } />
                  </Routes>
                </Layout>
              </Suspense>
              <Toaster position="top-right" />
            </ThemeProvider>
          </FavoriteProvider>
        </BookingProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
