import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import ApplicationTracker from './pages/application-tracker';
import LoginPage from './pages/login';
import HomepageDashboard from './pages/homepage-dashboard';
import SignUp from './pages/sign-up';
import JobListings from './pages/job-listings';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<ApplicationTracker />} />
        <Route path="/application-tracker" element={<ApplicationTracker />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/homepage-dashboard" element={<HomepageDashboard />} />
        <Route path="/sign-up" element={<SignUp />} />
        <Route path="/job-listings" element={<JobListings />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
