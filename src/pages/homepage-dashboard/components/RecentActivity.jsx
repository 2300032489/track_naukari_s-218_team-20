import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';


const RecentActivity = ({ activities }) => {
  const getActivityIcon = (type) => {
    switch (type) {
      case 'application': return 'FileText';
      case 'interview': return 'Calendar';
      case 'follow-up': return 'Clock';
      case 'response': return 'Mail';
      default: return 'Activity';
    }
  };

  const getActivityColor = (type) => {
    switch (type) {
      case 'application': return 'text-primary';
      case 'interview': return 'text-success';
      case 'follow-up': return 'text-warning';
      case 'response': return 'text-secondary';
      default: return 'text-text-secondary';
    }
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diffInMinutes = Math.floor((now - time) / (1000 * 60));
    
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-subtle">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-text-primary">Recent Activity</h3>
        <Button variant="ghost" size="sm" iconName="MoreHorizontal" />
      </div>
      <div className="space-y-4">
        {activities?.length === 0 ? (
          <div className="text-center py-8">
            <Icon name="Activity" size={48} className="mx-auto text-text-secondary mb-3" />
            <p className="text-text-secondary">No recent activity</p>
            <p className="text-sm text-text-secondary mt-1">Start applying to jobs to see your activity here</p>
          </div>
        ) : (
          activities?.map((activity) => (
            <div key={activity?.id} className="flex items-start space-x-3 p-3 rounded-md hover:bg-muted transition-smooth">
              <div className={`w-8 h-8 rounded-full bg-muted flex items-center justify-center ${getActivityColor(activity?.type)}`}>
                <Icon name={getActivityIcon(activity?.type)} size={16} />
              </div>
              
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-text-primary">{activity?.title}</p>
                <p className="text-sm text-text-secondary mt-1">{activity?.description}</p>
                <div className="flex items-center mt-2 text-xs text-text-secondary">
                  <Icon name="Clock" size={12} className="mr-1" />
                  <span>{formatTimeAgo(activity?.timestamp)}</span>
                  {activity?.company && (
                    <>
                      <span className="mx-2">•</span>
                      <span>{activity?.company}</span>
                    </>
                  )}
                </div>
              </div>
              
              {activity?.status && (
                <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                  activity?.status === 'pending' ? 'bg-warning/10 text-warning' :
                  activity?.status === 'completed'? 'bg-success/10 text-success' : 'bg-muted text-text-secondary'
                }`}>
                  {activity?.status}
                </div>
              )}
            </div>
          ))
        )}
      </div>
      {activities?.length > 0 && (
        <div className="mt-4 pt-4 border-t border-border">
          <Button variant="ghost" size="sm" fullWidth>
            View All Activity
          </Button>
        </div>
      )}
    </div>
  );
};

export default RecentActivity;