import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const FormHeader = () => {
  return (
    <div className="text-center mb-8">
      <div className="flex justify-center mb-6">
        <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center shadow-medium">
          <Icon name="UserPlus" size={32} color="white" />
        </div>
      </div>
      
      <h1 className="text-3xl font-bold text-text-primary mb-2">
        Create Your Account
      </h1>
      
      <p className="text-text-secondary text-lg mb-6">
        Join JobTracker Pro and take control of your job search journey
      </p>
      
      <div className="flex items-center justify-center space-x-2 text-sm">
        <span className="text-text-secondary">Already have an account?</span>
        <Link 
          to="/login" 
          className="text-primary hover:text-primary/80 font-medium transition-smooth"
        >
          Sign in here
        </Link>
      </div>
    </div>
  );
};

export default FormHeader;