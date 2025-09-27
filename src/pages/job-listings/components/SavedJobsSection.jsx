import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import JobCard from './JobCard';

const SavedJobsSection = ({ savedJobs, onRemoveJob, isAuthenticated }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [selectedJobs, setSelectedJobs] = useState([]);

  const handleSelectJob = (jobId) => {
    setSelectedJobs(prev => 
      prev?.includes(jobId) 
        ? prev?.filter(id => id !== jobId)
        : [...prev, jobId]
    );
  };

  const handleSelectAll = () => {
    if (selectedJobs?.length === savedJobs?.length) {
      setSelectedJobs([]);
    } else {
      setSelectedJobs(savedJobs?.map(job => job?.id));
    }
  };

  const handleBulkRemove = () => {
    selectedJobs?.forEach(jobId => onRemoveJob(jobId));
    setSelectedJobs([]);
  };

  if (!isAuthenticated || savedJobs?.length === 0) {
    return null;
  }

  const displayedJobs = isExpanded ? savedJobs : savedJobs?.slice(0, 3);

  return (
    <div className="bg-card border border-border rounded-lg p-6 mb-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Icon name="Heart" size={20} className="text-destructive fill-current" />
          <h3 className="text-lg font-semibold text-text-primary">
            Saved Jobs ({savedJobs?.length})
          </h3>
        </div>
        
        <div className="flex items-center space-x-2">
          {selectedJobs?.length > 0 && (
            <Button
              variant="destructive"
              size="sm"
              onClick={handleBulkRemove}
            >
              <Icon name="Trash2" size={16} className="mr-2" />
              Remove ({selectedJobs?.length})
            </Button>
          )}
          
          <Button
            variant="ghost"
            size="sm"
            onClick={handleSelectAll}
          >
            {selectedJobs?.length === savedJobs?.length ? 'Deselect All' : 'Select All'}
          </Button>
          
          {savedJobs?.length > 3 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsExpanded(!isExpanded)}
            >
              {isExpanded ? 'Show Less' : `Show All (${savedJobs?.length})`}
              <Icon 
                name={isExpanded ? "ChevronUp" : "ChevronDown"} 
                size={16} 
                className="ml-1" 
              />
            </Button>
          )}
        </div>
      </div>
      {/* Saved Jobs Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
        {displayedJobs?.map((job) => (
          <div key={job?.id} className="relative">
            {/* Selection Checkbox */}
            <div className="absolute top-2 left-2 z-10">
              <input
                type="checkbox"
                checked={selectedJobs?.includes(job?.id)}
                onChange={() => handleSelectJob(job?.id)}
                className="w-4 h-4 text-primary bg-background border-border rounded focus:ring-primary focus:ring-2"
              />
            </div>
            
            <JobCard
              job={{ ...job, isSaved: true }}
              onSaveJob={() => {}}
              onRemoveJob={onRemoveJob}
              isAuthenticated={isAuthenticated}
            />
          </div>
        ))}
      </div>
      {/* Empty State */}
      {savedJobs?.length === 0 && (
        <div className="text-center py-8">
          <Icon name="Heart" size={48} className="mx-auto mb-4 text-text-secondary" />
          <h4 className="text-lg font-medium text-text-primary mb-2">No saved jobs yet</h4>
          <p className="text-text-secondary">
            Start saving jobs you're interested in to keep track of them here.
          </p>
        </div>
      )}
    </div>
  );
};

export default SavedJobsSection;