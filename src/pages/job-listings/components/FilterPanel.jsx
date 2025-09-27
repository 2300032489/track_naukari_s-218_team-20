import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const FilterPanel = ({ filters, onFiltersChange, onClearFilters, isOpen, onToggle }) => {
  const [localFilters, setLocalFilters] = useState(filters);

  const degreeOptions = [
    { value: '', label: 'Any Degree' },
    { value: 'bachelor', label: 'Bachelor\'s Degree' },
    { value: 'master', label: 'Master\'s Degree' },
    { value: 'phd', label: 'PhD' },
    { value: 'diploma', label: 'Diploma' },
    { value: 'certificate', label: 'Certificate' }
  ];

  const categoryOptions = [
    { value: '', label: 'All Categories' },
    { value: 'technology', label: 'Technology' },
    { value: 'finance', label: 'Finance' },
    { value: 'healthcare', label: 'Healthcare' },
    { value: 'education', label: 'Education' },
    { value: 'marketing', label: 'Marketing' },
    { value: 'sales', label: 'Sales' },
    { value: 'hr', label: 'Human Resources' },
    { value: 'operations', label: 'Operations' },
    { value: 'consulting', label: 'Consulting' },
    { value: 'design', label: 'Design' }
  ];

  const experienceOptions = [
    { value: '', label: 'Any Experience' },
    { value: 'fresher', label: 'Fresher (0-1 years)' },
    { value: 'junior', label: 'Junior (1-3 years)' },
    { value: 'mid', label: 'Mid-level (3-5 years)' },
    { value: 'senior', label: 'Senior (5-8 years)' },
    { value: 'lead', label: 'Lead (8+ years)' }
  ];

  const workTypeOptions = [
    { value: 'full-time', label: 'Full-time' },
    { value: 'part-time', label: 'Part-time' },
    { value: 'contract', label: 'Contract' },
    { value: 'internship', label: 'Internship' },
    { value: 'freelance', label: 'Freelance' }
  ];

  const locationOptions = [
    { value: '', label: 'All Locations' },
    { value: 'mumbai', label: 'Mumbai' },
    { value: 'delhi', label: 'Delhi' },
    { value: 'bangalore', label: 'Bangalore' },
    { value: 'hyderabad', label: 'Hyderabad' },
    { value: 'chennai', label: 'Chennai' },
    { value: 'pune', label: 'Pune' },
    { value: 'kolkata', label: 'Kolkata' },
    { value: 'ahmedabad', label: 'Ahmedabad' },
    { value: 'remote', label: 'Remote' }
  ];

  const handleFilterChange = (key, value) => {
    const updatedFilters = { ...localFilters, [key]: value };
    setLocalFilters(updatedFilters);
    onFiltersChange(updatedFilters);
  };

  const handleWorkTypeChange = (workType, checked) => {
    const currentWorkTypes = localFilters?.workTypes || [];
    let updatedWorkTypes;
    
    if (checked) {
      updatedWorkTypes = [...currentWorkTypes, workType];
    } else {
      updatedWorkTypes = currentWorkTypes?.filter(type => type !== workType);
    }
    
    handleFilterChange('workTypes', updatedWorkTypes);
  };

  const handleClearAll = () => {
    const clearedFilters = {
      degree: '',
      category: '',
      experience: '',
      location: '',
      workTypes: [],
      salaryMin: '',
      salaryMax: '',
      postedWithin: ''
    };
    setLocalFilters(clearedFilters);
    onClearFilters();
  };

  return (
    <div className={`bg-card border border-border rounded-lg transition-all duration-300 ${
      isOpen ? 'block' : 'hidden lg:block'
    }`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <h3 className="text-lg font-semibold text-text-primary flex items-center">
          <Icon name="Filter" size={20} className="mr-2" />
          Filters
        </h3>
        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="sm" onClick={handleClearAll}>
            Clear All
          </Button>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={onToggle}
            className="lg:hidden"
          >
            <Icon name="X" size={16} />
          </Button>
        </div>
      </div>
      {/* Filter Content */}
      <div className="p-4 space-y-6">
        {/* Degree Filter */}
        <div>
          <Select
            label="Degree Requirement"
            options={degreeOptions}
            value={localFilters?.degree || ''}
            onChange={(value) => handleFilterChange('degree', value)}
            className="w-full"
          />
        </div>

        {/* Category Filter */}
        <div>
          <Select
            label="Job Category"
            options={categoryOptions}
            value={localFilters?.category || ''}
            onChange={(value) => handleFilterChange('category', value)}
            className="w-full"
          />
        </div>

        {/* Experience Filter */}
        <div>
          <Select
            label="Experience Level"
            options={experienceOptions}
            value={localFilters?.experience || ''}
            onChange={(value) => handleFilterChange('experience', value)}
            className="w-full"
          />
        </div>

        {/* Location Filter */}
        <div>
          <Select
            label="Location"
            options={locationOptions}
            value={localFilters?.location || ''}
            onChange={(value) => handleFilterChange('location', value)}
            searchable
            className="w-full"
          />
        </div>

        {/* Work Type Filter */}
        <div>
          <label className="block text-sm font-medium text-text-primary mb-3">
            Work Type
          </label>
          <div className="space-y-2">
            {workTypeOptions?.map((option) => (
              <Checkbox
                key={option?.value}
                label={option?.label}
                checked={(localFilters?.workTypes || [])?.includes(option?.value)}
                onChange={(e) => handleWorkTypeChange(option?.value, e?.target?.checked)}
              />
            ))}
          </div>
        </div>

        {/* Salary Range */}
        <div>
          <label className="block text-sm font-medium text-text-primary mb-3">
            Salary Range (₹ per annum)
          </label>
          <div className="grid grid-cols-2 gap-3">
            <Input
              type="number"
              placeholder="Min salary"
              value={localFilters?.salaryMin || ''}
              onChange={(e) => handleFilterChange('salaryMin', e?.target?.value)}
            />
            <Input
              type="number"
              placeholder="Max salary"
              value={localFilters?.salaryMax || ''}
              onChange={(e) => handleFilterChange('salaryMax', e?.target?.value)}
            />
          </div>
        </div>

        {/* Posted Within */}
        <div>
          <Select
            label="Posted Within"
            options={[
              { value: '', label: 'Any time' },
              { value: '1', label: 'Last 24 hours' },
              { value: '3', label: 'Last 3 days' },
              { value: '7', label: 'Last week' },
              { value: '14', label: 'Last 2 weeks' },
              { value: '30', label: 'Last month' }
            ]}
            value={localFilters?.postedWithin || ''}
            onChange={(value) => handleFilterChange('postedWithin', value)}
            className="w-full"
          />
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;