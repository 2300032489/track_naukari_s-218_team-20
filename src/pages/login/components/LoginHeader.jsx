import React from 'react';
import Icon from '../../../components/AppIcon';

const LoginHeader = () => {
  return (
    <div className="text-center mb-8">
      {/* Logo */}
      <div className="flex justify-center mb-6">
        <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center shadow-medium">
          <Icon name="Target" size={32} color="white" />
        </div>
      </div>

      {/* Welcome Text */}
      <h1 className="text-3xl font-bold text-gray-900 mb-2">
        Welcome Back
      </h1>
      <p className="text-gray-600 text-lg">
        Sign in to your JobTracker Pro account
      </p>
      
      {/* Subtitle */}
      <p className="text-sm text-gray-500 mt-2">
        Continue your job search journey and track your applications
      </p>
    </div>
  );
};

export default LoginHeader;
