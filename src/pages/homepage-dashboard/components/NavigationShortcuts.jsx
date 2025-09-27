import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const NavigationShortcuts = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const shortcuts = [
    {
      title: 'Job Listings',
      description: 'Browse and save job opportunities',
      icon: 'Search',
      path: '/job-listings',
      color: 'primary'
    },
    {
      title: 'Application Tracker',
      description: 'Track your application progress',
      icon: 'FileText',
      path: '/application-tracker',
      color: 'success'
    },
    {
      title: 'Profile Management',
      description: 'Update your professional profile',
      icon: 'User',
      path: '/profile',
      color: 'secondary'
    }
  ];

  const getColorClasses = (color) => {
    switch (color) {
      case 'primary':
        return 'bg-primary/10 text-primary border-primary/20 hover:bg-primary/20';
      case 'success':
        return 'bg-success/10 text-success border-success/20 hover:bg-success/20';
      case 'secondary':
        return 'bg-secondary/10 text-secondary border-secondary/20 hover:bg-secondary/20';
      default:
        return 'bg-muted text-text-secondary border-border hover:bg-muted/80';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-subtle">
      <h3 className="text-lg font-semibold text-text-primary mb-4">Quick Navigation</h3>
      <div className="grid grid-cols-1 gap-3">
        {shortcuts?.map((shortcut) => {
          const isActive = location?.pathname === shortcut?.path;
          
          return (
            <button
              key={shortcut?.path}
              onClick={() => navigate(shortcut?.path)}
              className={`w-full p-4 rounded-lg border text-left transition-smooth ${
                isActive 
                  ? `${getColorClasses(shortcut?.color)} ring-2 ring-offset-2 ring-offset-background` 
                  : `${getColorClasses(shortcut?.color)}`
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className={`w-10 h-10 rounded-lg border flex items-center justify-center ${getColorClasses(shortcut?.color)}`}>
                  <Icon name={shortcut?.icon} size={20} />
                </div>
                
                <div className="flex-1">
                  <h4 className="font-medium text-text-primary">{shortcut?.title}</h4>
                  <p className="text-sm text-text-secondary mt-1">{shortcut?.description}</p>
                </div>
                
                <Icon name="ChevronRight" size={16} className="text-text-secondary" />
              </div>
            </button>
          );
        })}
      </div>
      <div className="mt-4 pt-4 border-t border-border">
        <div className="flex items-center justify-between text-sm">
          <span className="text-text-secondary">Need help getting started?</span>
          <button className="text-primary hover:text-primary/80 font-medium transition-smooth">
            View Guide
          </button>
        </div>
      </div>
    </div>
  );
};

export default NavigationShortcuts;