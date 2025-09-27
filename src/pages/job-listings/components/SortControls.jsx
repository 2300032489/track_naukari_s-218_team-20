import React from 'react';
import Icon from '../../../components/AppIcon';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';

const SortControls = ({ sortBy, sortOrder, onSortChange, viewMode, onViewModeChange, totalResults }) => {
  const sortOptions = [
    { value: 'relevance', label: 'Most Relevant' },
    { value: 'date', label: 'Date Posted' },
    { value: 'salary', label: 'Salary' },
    { value: 'company', label: 'Company Name' },
    { value: 'title', label: 'Job Title' },
    { value: 'location', label: 'Location' },
    { value: 'deadline', label: 'Application Deadline' }
  ];

  const handleSortChange = (newSortBy) => {
    if (newSortBy === sortBy) {
      // Toggle sort order if same field
      onSortChange(sortBy, sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      // Set new sort field with default order
      const defaultOrder = newSortBy === 'date' || newSortBy === 'salary' ? 'desc' : 'asc';
      onSortChange(newSortBy, defaultOrder);
    }
  };

  const getSortIcon = () => {
    if (sortOrder === 'asc') return 'ArrowUp';
    if (sortOrder === 'desc') return 'ArrowDown';
    return 'ArrowUpDown';
  };

  return (
    <div className="flex items-center justify-between bg-card border border-border rounded-lg p-4">
      {/* Results Count */}
      <div className="flex items-center space-x-4">
        <span className="text-sm text-text-secondary">
          {totalResults?.toLocaleString('en-IN')} jobs found
        </span>
      </div>
      {/* Sort and View Controls */}
      <div className="flex items-center space-x-4">
        {/* Sort Controls */}
        <div className="flex items-center space-x-2">
          <span className="text-sm text-text-secondary hidden sm:inline">Sort by:</span>
          <div className="flex items-center space-x-1">
            <Select
              options={sortOptions}
              value={sortBy}
              onChange={handleSortChange}
              className="min-w-[140px]"
            />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onSortChange(sortBy, sortOrder === 'asc' ? 'desc' : 'asc')}
              className="text-text-secondary hover:text-text-primary"
            >
              <Icon name={getSortIcon()} size={16} />
            </Button>
          </div>
        </div>

        {/* View Mode Toggle */}
        <div className="flex items-center border border-border rounded-md">
          <Button
            variant={viewMode === 'grid' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => onViewModeChange('grid')}
            className="rounded-r-none border-r border-border"
          >
            <Icon name="Grid3X3" size={16} />
            <span className="hidden sm:ml-2 sm:inline">Grid</span>
          </Button>
          <Button
            variant={viewMode === 'list' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => onViewModeChange('list')}
            className="rounded-l-none"
          >
            <Icon name="List" size={16} />
            <span className="hidden sm:ml-2 sm:inline">List</span>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SortControls;