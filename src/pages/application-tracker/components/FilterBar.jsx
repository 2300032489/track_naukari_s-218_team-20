import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FilterBar = ({ 
  filters, 
  onFilterChange, 
  onClearFilters, 
  onExport,
  totalApplications,
  filteredCount 
}) => {
  const statusOptions = [
    { value: '', label: 'All Statuses' },
    { value: 'Applied', label: 'Applied' },
    { value: 'Under Review', label: 'Under Review' },
    { value: 'Interview Scheduled', label: 'Interview Scheduled' },
    { value: 'Rejected', label: 'Rejected' },
    { value: 'Offer Received', label: 'Offer Received' }
  ];

  const sortOptions = [
    { value: 'appliedDate-desc', label: 'Newest First' },
    { value: 'appliedDate-asc', label: 'Oldest First' },
    { value: 'company-asc', label: 'Company A-Z' },
    { value: 'company-desc', label: 'Company Z-A' },
    { value: 'status-asc', label: 'Status A-Z' }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-4 mb-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
        {/* Left side - Filters */}
        <div className="flex flex-col sm:flex-row sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
          {/* Status Filter */}
          <div className="flex items-center space-x-2">
            <Icon name="Filter" size={16} className="text-text-secondary" />
            <select
              value={filters?.status}
              onChange={(e) => onFilterChange('status', e?.target?.value)}
              className="px-3 py-2 border border-border rounded-md text-sm focus:ring-2 focus:ring-primary focus:border-primary bg-input"
            >
              {statusOptions?.map(option => (
                <option key={option?.value} value={option?.value}>
                  {option?.label}
                </option>
              ))}
            </select>
          </div>

          {/* Date Range */}
          <div className="flex items-center space-x-2">
            <Icon name="Calendar" size={16} className="text-text-secondary" />
            <input
              type="date"
              value={filters?.dateFrom}
              onChange={(e) => onFilterChange('dateFrom', e?.target?.value)}
              className="px-3 py-2 border border-border rounded-md text-sm focus:ring-2 focus:ring-primary focus:border-primary bg-input"
              placeholder="From"
            />
            <span className="text-text-secondary">to</span>
            <input
              type="date"
              value={filters?.dateTo}
              onChange={(e) => onFilterChange('dateTo', e?.target?.value)}
              className="px-3 py-2 border border-border rounded-md text-sm focus:ring-2 focus:ring-primary focus:border-primary bg-input"
              placeholder="To"
            />
          </div>

          {/* Sort */}
          <div className="flex items-center space-x-2">
            <Icon name="ArrowUpDown" size={16} className="text-text-secondary" />
            <select
              value={filters?.sortBy}
              onChange={(e) => onFilterChange('sortBy', e?.target?.value)}
              className="px-3 py-2 border border-border rounded-md text-sm focus:ring-2 focus:ring-primary focus:border-primary bg-input"
            >
              {sortOptions?.map(option => (
                <option key={option?.value} value={option?.value}>
                  {option?.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Right side - Actions */}
        <div className="flex items-center justify-between sm:justify-end space-x-3">
          <div className="text-sm text-text-secondary">
            Showing {filteredCount} of {totalApplications} applications
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              iconName="RotateCcw"
              onClick={onClearFilters}
            >
              Clear
            </Button>
            <Button
              variant="outline"
              size="sm"
              iconName="Download"
              onClick={onExport}
            >
              Export
            </Button>
          </div>
        </div>
      </div>
      {/* Search */}
      <div className="mt-4">
        <div className="relative">
          <Icon name="Search" size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary" />
          <input
            type="text"
            placeholder="Search by company, position, or location..."
            value={filters?.search}
            onChange={(e) => onFilterChange('search', e?.target?.value)}
            className="w-full pl-10 pr-4 py-2 border border-border rounded-md text-sm focus:ring-2 focus:ring-primary focus:border-primary bg-input"
          />
        </div>
      </div>
    </div>
  );
};

export default FilterBar;