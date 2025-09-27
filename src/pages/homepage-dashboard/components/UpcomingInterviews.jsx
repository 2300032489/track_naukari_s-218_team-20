import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';


const UpcomingInterviews = ({ interviews }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow?.setDate(tomorrow?.getDate() + 1);
    
    if (date?.toDateString() === today?.toDateString()) {
      return `Today, ${date?.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}`;
    } else if (date?.toDateString() === tomorrow?.toDateString()) {
      return `Tomorrow, ${date?.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}`;
    } else {
      return date?.toLocaleDateString('en-IN', { 
        day: '2-digit', 
        month: 'short', 
        hour: '2-digit', 
        minute: '2-digit' 
      });
    }
  };

  const getInterviewTypeIcon = (type) => {
    switch (type) {
      case 'video': return 'Video';
      case 'phone': return 'Phone';
      case 'in-person': return 'MapPin';
      default: return 'Calendar';
    }
  };

  const getUrgencyColor = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const hoursUntil = (date - now) / (1000 * 60 * 60);
    
    if (hoursUntil <= 24) return 'border-l-destructive bg-destructive/5';
    if (hoursUntil <= 72) return 'border-l-warning bg-warning/5';
    return 'border-l-primary bg-primary/5';
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-subtle">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-text-primary">Upcoming Interviews</h3>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-text-secondary">{interviews?.length} scheduled</span>
          <Icon name="Calendar" size={16} className="text-text-secondary" />
        </div>
      </div>
      <div className="space-y-3">
        {interviews?.length === 0 ? (
          <div className="text-center py-8">
            <Icon name="Calendar" size={48} className="mx-auto text-text-secondary mb-3" />
            <p className="text-text-secondary">No upcoming interviews</p>
            <p className="text-sm text-text-secondary mt-1">Keep applying to schedule your next interview</p>
          </div>
        ) : (
          interviews?.map((interview) => (
            <div 
              key={interview?.id} 
              className={`border-l-4 pl-4 py-3 rounded-r-md ${getUrgencyColor(interview?.dateTime)}`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <div className="w-8 h-8 rounded-full overflow-hidden bg-muted">
                      <Image
                        src={interview?.companyLogo}
                        alt={`${interview?.company} logo`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="font-medium text-text-primary">{interview?.position}</h4>
                      <p className="text-sm text-text-secondary">{interview?.company}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4 text-sm text-text-secondary">
                    <div className="flex items-center">
                      <Icon name="Clock" size={14} className="mr-1" />
                      <span>{formatDate(interview?.dateTime)}</span>
                    </div>
                    <div className="flex items-center">
                      <Icon name={getInterviewTypeIcon(interview?.type)} size={14} className="mr-1" />
                      <span className="capitalize">{interview?.type}</span>
                    </div>
                  </div>
                  
                  {interview?.notes && (
                    <p className="text-sm text-text-secondary mt-2">{interview?.notes}</p>
                  )}
                </div>
                
                <div className="flex flex-col space-y-1">
                  <button className="p-1 rounded hover:bg-muted transition-smooth">
                    <Icon name="MoreVertical" size={16} className="text-text-secondary" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
      {interviews?.length > 0 && (
        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex space-x-2">
            <Button variant="outline" size="sm" iconName="Calendar" fullWidth>
              View Calendar
            </Button>
            <Button variant="ghost" size="sm" iconName="Plus" fullWidth>
              Add Interview
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default UpcomingInterviews;