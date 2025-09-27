import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const WelcomeCard = ({ user }) => {
  const currentHour = new Date()?.getHours();
  const getGreeting = () => {
    if (currentHour < 12) return 'Good Morning';
    if (currentHour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-subtle">
      <div className="flex items-center space-x-4">
        <div className="relative">
          <div className="w-16 h-16 rounded-full overflow-hidden bg-muted">
            <Image
              src={user?.profilePicture || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"}
              alt={`${user?.name}'s profile`}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-success rounded-full border-2 border-card flex items-center justify-center">
            <Icon name="Check" size={12} color="white" />
          </div>
        </div>
        
        <div className="flex-1">
          <h1 className="text-2xl font-semibold text-text-primary">
            {getGreeting()}, {user?.name}!
          </h1>
          <p className="text-text-secondary mt-1">
            {user?.role} • Ready to advance your career today?
          </p>
          <div className="flex items-center mt-2 text-sm text-text-secondary">
            <Icon name="MapPin" size={14} className="mr-1" />
            <span>{user?.location}</span>
            <span className="mx-2">•</span>
            <Icon name="Calendar" size={14} className="mr-1" />
            <span>Member since {user?.joinDate}</span>
          </div>
        </div>
        
        <div className="hidden sm:flex items-center space-x-2">
          <div className="text-right">
            <p className="text-sm font-medium text-text-primary">Profile Strength</p>
            <p className="text-xs text-text-secondary">85% Complete</p>
          </div>
          <div className="w-12 h-12 relative">
            <svg className="w-12 h-12 transform -rotate-90" viewBox="0 0 36 36">
              <path
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="var(--color-muted)"
                strokeWidth="2"
              />
              <path
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="var(--color-primary)"
                strokeWidth="2"
                strokeDasharray="85, 100"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-xs font-semibold text-primary">85%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeCard;