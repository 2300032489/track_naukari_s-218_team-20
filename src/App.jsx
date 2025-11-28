import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Import pages
import HomepageDashboard from './pages/homepage-dashboard';
import ApplicationTracker from './pages/application-tracker';
import JobListings from './pages/job-listings';
import Login from './pages/login';
import SignUp from './pages/sign-up';
import Profile from './pages/profile';


// Auth wrapper component (optional - for protected routes)
const ProtectedRoute = ({ children }) => {
  // Add your auth logic here
  const isAuthenticated = true; // Replace with actual auth check
  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/sign-up" element={<SignUp />} />
        
        {/* Protected Routes */}
        <Route 
          path="/" 
          element={
            <ProtectedRoute>
              <HomepageDashboard />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute>
              <HomepageDashboard />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/application-tracker" 
          element={
            <ProtectedRoute>
              <ApplicationTracker />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/job-listings" 
          element={
            <ProtectedRoute>
              <JobListings />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/profile" 
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          } 
        />
      </Routes>
    </Router>
  );
}

export default App;