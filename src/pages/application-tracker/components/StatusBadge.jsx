import React from 'react';

const StatusBadge = ({ status }) => {
  const getStatusConfig = (status) => {
    switch (status) {
      case 'Applied':
        return {
          color: 'bg-blue-100 text-blue-800 border-blue-200',
          icon: '📝'
        };
      case 'Under Review':
        return {
          color: 'bg-yellow-100 text-yellow-800 border-yellow-200',
          icon: '👀'
        };
      case 'Interview Scheduled':
        return {
          color: 'bg-purple-100 text-purple-800 border-purple-200',
          icon: '📅'
        };
      case 'Rejected':
        return {
          color: 'bg-red-100 text-red-800 border-red-200',
          icon: '❌'
        };
      case 'Offer Received':
        return {
          color: 'bg-green-100 text-green-800 border-green-200',
          icon: '🎉'
        };
      default:
        return {
          color: 'bg-gray-100 text-gray-800 border-gray-200',
          icon: '📋'
        };
    }
  };

  const config = getStatusConfig(status);

  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${config?.color}`}>
      <span className="mr-1">{config?.icon}</span>
      {status}
    </span>
  );
};

export default StatusBadge;