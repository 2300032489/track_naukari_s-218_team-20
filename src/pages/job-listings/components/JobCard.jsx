import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const JobCard = ({ job, onSaveJob, onRemoveJob, isAuthenticated }) => {
  const [isSaved, setIsSaved] = useState(job?.isSaved || false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSaveToggle = async () => {
    if (!isAuthenticated) return;
    
    setIsLoading(true);
    try {
      if (isSaved) {
        await onRemoveJob(job?.id);
        setIsSaved(false);
      } else {
        await onSaveJob(job?.id);
        setIsSaved(true);
      }
    } catch (error) {
      console.error('Error toggling job save status:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getUrgencyColor = (daysLeft) => {
    if (daysLeft <= 2) return 'text-destructive';
    if (daysLeft <= 7) return 'text-warning';
    return 'text-success';
  };

  const getApplicationStatusBadge = () => {
    if (!job?.applicationStatus) return null;
    
    const statusConfig = {
      applied: { color: 'bg-blue-100 text-blue-800', label: 'Applied' },
      interview: { color: 'bg-yellow-100 text-yellow-800', label: 'Interview' },
      rejected: { color: 'bg-red-100 text-red-800', label: 'Rejected' },
      offered: { color: 'bg-green-100 text-green-800', label: 'Offered' }
    };

    const config = statusConfig?.[job?.applicationStatus];
    if (!config) return null;

    return (
      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${config?.color}`}>
        {config?.label}
      </span>
    );
  };

  const formatSalary = (min, max) => {
    const formatAmount = (amount) => {
      if (amount >= 10000000) return `₹${(amount / 10000000)?.toFixed(1)}Cr`;
      if (amount >= 100000) return `₹${(amount / 100000)?.toFixed(1)}L`;
      return `₹${amount?.toLocaleString('en-IN')}`;
    };

    if (min && max) {
      return `${formatAmount(min)} - ${formatAmount(max)}`;
    }
    if (min) return `${formatAmount(min)}+`;
    return 'Not disclosed';
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 hover:shadow-medium transition-smooth">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-lg overflow-hidden bg-muted flex-shrink-0">
            <Image 
              src={job?.companyLogo} 
              alt={`${job?.company} logo`}
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-text-primary mb-1">{job?.title}</h3>
            <p className="text-sm text-text-secondary">{job?.company}</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          {getApplicationStatusBadge()}
          <Button
            variant="ghost"
            size="icon"
            onClick={handleSaveToggle}
            loading={isLoading}
            disabled={!isAuthenticated}
            className="text-text-secondary hover:text-primary"
          >
            <Icon 
              name={isSaved ? "Heart" : "Heart"} 
              size={20} 
              className={isSaved ? "fill-current text-destructive" : ""} 
            />
          </Button>
        </div>
      </div>
      {/* Job Details */}
      <div className="space-y-3 mb-4">
        <div className="flex items-center text-sm text-text-secondary">
          <Icon name="MapPin" size={16} className="mr-2" />
          <span>{job?.location}</span>
          {job?.workType && (
            <>
              <span className="mx-2">•</span>
              <span>{job?.workType}</span>
            </>
          )}
        </div>

        <div className="flex items-center text-sm text-text-secondary">
          <Icon name="IndianRupee" size={16} className="mr-2" />
          <span>{formatSalary(job?.salaryMin, job?.salaryMax)}</span>
        </div>

        <div className="flex items-center text-sm text-text-secondary">
          <Icon name="GraduationCap" size={16} className="mr-2" />
          <span>{job?.degreeRequired || 'Any degree'}</span>
        </div>

        <div className="flex items-center text-sm text-text-secondary">
          <Icon name="Briefcase" size={16} className="mr-2" />
          <span>{job?.experience}</span>
        </div>
      </div>
      {/* Skills */}
      {job?.skills && job?.skills?.length > 0 && (
        <div className="mb-4">
          <div className="flex flex-wrap gap-2">
            {job?.skills?.slice(0, 4)?.map((skill, index) => (
              <span 
                key={index}
                className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-accent text-accent-foreground"
              >
                {skill}
              </span>
            ))}
            {job?.skills?.length > 4 && (
              <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-muted text-muted-foreground">
                +{job?.skills?.length - 4} more
              </span>
            )}
          </div>
        </div>
      )}
      {/* Footer */}
      <div className="flex items-center justify-between pt-4 border-t border-border">
        <div className="flex items-center space-x-4 text-xs text-text-secondary">
          <div className="flex items-center">
            <Icon name="Calendar" size={14} className="mr-1" />
            <span>Posted {job?.postedDaysAgo} days ago</span>
          </div>
          {job?.applicationDeadline && (
            <div className={`flex items-center ${getUrgencyColor(job?.daysUntilDeadline)}`}>
              <Icon name="Clock" size={14} className="mr-1" />
              <span>{job?.daysUntilDeadline} days left</span>
            </div>
          )}
        </div>

        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            View Details
          </Button>
          <Button variant="default" size="sm">
            Apply Now
          </Button>
        </div>
      </div>
    </div>
  );
};

export default JobCard;