import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button';

const QuickActions = () => {
  const navigate = useNavigate();

  const actions = [
    {
      label: 'Add New Application',
      icon: 'Plus',
      variant: 'default',
      onClick: () => navigate('/application-tracker')
    },
    {
      label: 'View All Jobs',
      icon: 'Search',
      variant: 'outline',
      onClick: () => navigate('/job-listings')
    },
    {
      label: 'Update Profile',
      icon: 'User',
      variant: 'secondary',
      onClick: () => navigate('/profile')
    }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-subtle">
      <h3 className="text-lg font-semibold text-text-primary mb-4">Quick Actions</h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {actions?.map((action, index) => (
          <Button
            key={index}
            variant={action?.variant}
            iconName={action?.icon}
            iconPosition="left"
            onClick={action?.onClick}
            fullWidth
            className="justify-start"
          >
            {action?.label}
          </Button>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;