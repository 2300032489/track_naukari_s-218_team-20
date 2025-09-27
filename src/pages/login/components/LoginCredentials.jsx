import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const LoginCredentials = () => {
  const [isVisible, setIsVisible] = useState(false);

  const mockCredentials = [
    {
      role: 'Admin',
      username: 'admin@jobtracker.com',
      password: 'Admin@123',
      description: 'Full system access'
    },
    {
      role: 'Job Seeker',
      username: 'john.doe@gmail.com',
      password: 'JobSeeker@456',
      description: 'Standard user account'
    },
    {
      role: 'Recruiter',
      username: 'recruiter@company.com',
      password: 'Recruiter@789',
      description: 'Recruiter dashboard access'
    }
  ];

  const copyToClipboard = (text) => {
    navigator.clipboard?.writeText(text);
    // You could add a toast notification here
  };

  return (
    <div className="mt-8">
      <Button
        variant="outline"
        size="sm"
        onClick={() => setIsVisible(!isVisible)}
        iconName={isVisible ? 'ChevronUp' : 'ChevronDown'}
        iconPosition="right"
        fullWidth
      >
        {isVisible ? 'Hide' : 'Show'} Demo Credentials
      </Button>
      {isVisible && (
        <div className="mt-4 p-4 bg-gray-50 rounded-lg border">
          <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center">
            <Icon name="Key" size={16} className="mr-2" />
            Demo Login Credentials
          </h3>
          
          <div className="space-y-3">
            {mockCredentials?.map((cred, index) => (
              <div key={index} className="bg-white p-3 rounded border">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded">
                    {cred?.role}
                  </span>
                  <span className="text-xs text-gray-500">{cred?.description}</span>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-600">Username:</span>
                    <div className="flex items-center space-x-2">
                      <code className="text-xs bg-gray-100 px-2 py-1 rounded font-mono">
                        {cred?.username}
                      </code>
                      <button
                        onClick={() => copyToClipboard(cred?.username)}
                        className="text-gray-400 hover:text-gray-600"
                      >
                        <Icon name="Copy" size={14} />
                      </button>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-600">Password:</span>
                    <div className="flex items-center space-x-2">
                      <code className="text-xs bg-gray-100 px-2 py-1 rounded font-mono">
                        {cred?.password}
                      </code>
                      <button
                        onClick={() => copyToClipboard(cred?.password)}
                        className="text-gray-400 hover:text-gray-600"
                      >
                        <Icon name="Copy" size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <p className="text-xs text-gray-500 mt-3 text-center">
            Click the copy icons to copy credentials to clipboard
          </p>
        </div>
      )}
    </div>
  );
};

export default LoginCredentials;