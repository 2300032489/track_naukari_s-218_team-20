import React from 'react';
import Icon from '../../../components/AppIcon';

const ProgressIndicator = ({ currentStep, totalSteps }) => {
  const steps = [
    { number: 1, title: 'Personal Info', icon: 'User' },
    { number: 2, title: 'Account Setup', icon: 'Lock' }
  ];

  return (
    <div className="mb-8">
      <div className="flex items-center justify-center space-x-8">
        {steps?.map((step, index) => (
          <div key={step?.number} className="flex items-center">
            <div className="flex flex-col items-center">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-smooth ${
                currentStep >= step?.number
                  ? 'bg-primary border-primary text-white' :'bg-white border-gray-300 text-text-secondary'
              }`}>
                {currentStep > step?.number ? (
                  <Icon name="Check" size={20} />
                ) : (
                  <Icon name={step?.icon} size={20} />
                )}
              </div>
              <span className={`text-sm font-medium mt-2 ${
                currentStep >= step?.number ? 'text-primary' : 'text-text-secondary'
              }`}>
                {step?.title}
              </span>
            </div>
            
            {index < steps?.length - 1 && (
              <div className={`w-16 h-0.5 mx-4 ${
                currentStep > step?.number ? 'bg-primary' : 'bg-gray-300'
              }`} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProgressIndicator;