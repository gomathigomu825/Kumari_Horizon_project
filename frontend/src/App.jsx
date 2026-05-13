import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Context Providers
import { AuthProvider } from './context/AuthContext';
import { BookingProvider } from './context/BookingContext';
import { ThemeProvider } from './context/ThemeContext';
import { FavoriteProvider } from './context/FavoriteContext';
import { LanguageProvider } from './context/LanguageContext';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true };
  }
  componentDidCatch(error, errorInfo) {
    this.setState({ error, errorInfo });
    console.error("ErrorBoundary caught an error", error, errorInfo);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '20px', background: '#ffebee', color: '#c62828', height: '100vh', overflow: 'auto' }}>
          <h2>Something went wrong in the React App.</h2>
          <details style={{ whiteSpace: 'pre-wrap' }}>
            <summary>Click for error details</summary>
            {this.state.error && this.state.error.toString()}
            <br />
            {this.state.errorInfo && this.state.errorInfo.componentStack}
          </details>
        </div>
      );
    }
    return this.props.children;
  }
}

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
const Emergency = lazy(() => import('./pages/Emergency'));
const PaymentPage = lazy(() => import('./pages/PaymentPage'));
const BookingConfirmation = lazy(() => import('./pages/BookingConfirmation'));
const HotelBooking = lazy(() => import('./pages/HotelBooking'));
const AdminPanel = lazy(() => import('./pages/AdminPanel'));
const PlaceDetailPage = lazy(() => import('./pages/PlaceDetailPage'));

function App() {
  return (
    <ErrorBoundary>
      <Router>
        <AuthProvider>
          <BookingProvider>
            <FavoriteProvider>
              <ThemeProvider>
                <LanguageProvider>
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
                        <Route path="/places/:id" element={<PlaceDetailPage />} />
                        <Route path="/favorites" element={<Favorites />} />
                        <Route path="/culture" element={<Culture />} />
                        <Route path="/culture/art-forms" element={<Culture />} />
                        <Route path="/culture/festivals" element={<Culture />} />
                        <Route path="/culture/cuisine" element={<Culture />} />
                        <Route path="/culture/handicrafts" element={<Culture />} />
                        <Route path="/emergency" element={<Emergency />} />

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
                        <Route path="/hotel-booking/:hotelId" element={<HotelBooking />} />
                        <Route path="/payment/:id" element={
                          <ProtectedRoute>
                            <PaymentPage />
                          </ProtectedRoute>
                        } />
                        <Route path="/booking-confirmation/:id" element={
                          <ProtectedRoute>
                            <BookingConfirmation />
                          </ProtectedRoute>
                        } />
                        <Route path="/dashboard" element={
                          <ProtectedRoute>
                            <Dashboard />
                          </ProtectedRoute>
                        } />
                        <Route path="/admin" element={
                          <ProtectedRoute>
                            <AdminPanel />
                          </ProtectedRoute>
                        } />
                      </Routes>
                    </Layout>
                  </Suspense>
                  <Toaster position="top-right" />
                </LanguageProvider>
              </ThemeProvider>
            </FavoriteProvider>
          </BookingProvider>
        </AuthProvider>
      </Router>
    </ErrorBoundary>
  );
}

export default App;
