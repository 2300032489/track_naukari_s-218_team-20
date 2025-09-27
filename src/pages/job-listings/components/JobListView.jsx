import React from 'react';
import JobCard from './JobCard';
import Icon from '../../../components/AppIcon';


const JobListView = ({ jobs, onSaveJob, onRemoveJob, isAuthenticated, viewMode }) => {
  if (jobs?.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-24 h-24 mx-auto mb-4 bg-muted rounded-full flex items-center justify-center">
          <Icon name="Search" size={32} className="text-text-secondary" />
        </div>
        <h3 className="text-lg font-semibold text-text-primary mb-2">No jobs found</h3>
        <p className="text-text-secondary">
          Try adjusting your search criteria or filters to find more opportunities.
        </p>
      </div>
    );
  }

  const gridClasses = viewMode === 'grid' ?'grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6' :'space-y-4';

  return (
    <div className={gridClasses}>
      {jobs?.map((job) => (
        <JobCard
          key={job?.id}
          job={job}
          onSaveJob={onSaveJob}
          onRemoveJob={onRemoveJob}
          isAuthenticated={isAuthenticated}
        />
      ))}
    </div>
  );
};

export default JobListView;
