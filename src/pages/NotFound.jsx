import React from 'react';
import { Link } from 'react-router-dom';
import Icon from './AppIcon';
import Button from './ui/Button';

const NotFound = () => {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-6">
      <div className="max-w-md w-full text-center">
        <div className="mb-8">
          <Icon name="AlertCircle" size={64} className="text-text-secondary mx-auto mb-4" />
          <h1 className="text-6xl font-bold text-text-primary mb-2">404</h1>
          <h2 className="text-2xl font-semibold text-text-primary mb-2">Page Not Found</h2>
          <p className="text-text-secondary">
            Sorry, the page you're looking for doesn't exist or has been moved.
          </p>
        </div>
        
        <div className="space-y-3">
          <Link to="/">
            <Button variant="default" iconName="Home" fullWidth>
              Go to Dashboard
            </Button>
          </Link>
          <Link to="/job-listings">
            <Button variant="outline" iconName="Search" fullWidth>
              Browse Job Listings
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;