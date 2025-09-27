import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

const SearchBar = ({ onSearch, onFilterToggle, searchQuery, suggestions = [] }) => {
  const [query, setQuery] = useState(searchQuery || '');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [activeSuggestion, setActiveSuggestion] = useState(-1);
  const inputRef = useRef(null);
  const suggestionsRef = useRef(null);

  const mockSuggestions = [
    'React Developer',
    'Frontend Developer',
    'Backend Developer',
    'Full Stack Developer',
    'Data Scientist',
    'Product Manager',
    'UI/UX Designer',
    'DevOps Engineer',
    'Business Analyst',
    'Marketing Manager',
    'Sales Executive',
    'HR Manager',
    'Financial Analyst',
    'Software Engineer',
    'Mobile Developer'
  ];

  const filteredSuggestions = query?.length > 0 
    ? mockSuggestions?.filter(suggestion =>
        suggestion?.toLowerCase()?.includes(query?.toLowerCase())
      )?.slice(0, 8)
    : [];

  useEffect(() => {
    setQuery(searchQuery || '');
  }, [searchQuery]);

  const handleInputChange = (e) => {
    const value = e?.target?.value;
    setQuery(value);
    setShowSuggestions(value?.length > 0);
    setActiveSuggestion(-1);
  };

  const handleSearch = (searchTerm = query) => {
    onSearch(searchTerm);
    setShowSuggestions(false);
    setActiveSuggestion(-1);
    inputRef?.current?.blur();
  };

  const handleSuggestionClick = (suggestion) => {
    setQuery(suggestion);
    handleSearch(suggestion);
  };

  const handleKeyDown = (e) => {
    if (!showSuggestions || filteredSuggestions?.length === 0) {
      if (e?.key === 'Enter') {
        handleSearch();
      }
      return;
    }

    switch (e?.key) {
      case 'ArrowDown':
        e?.preventDefault();
        setActiveSuggestion(prev => 
          prev < filteredSuggestions?.length - 1 ? prev + 1 : prev
        );
        break;
      case 'ArrowUp':
        e?.preventDefault();
        setActiveSuggestion(prev => prev > 0 ? prev - 1 : -1);
        break;
      case 'Enter':
        e?.preventDefault();
        if (activeSuggestion >= 0) {
          handleSuggestionClick(filteredSuggestions?.[activeSuggestion]);
        } else {
          handleSearch();
        }
        break;
      case 'Escape':
        setShowSuggestions(false);
        setActiveSuggestion(-1);
        inputRef?.current?.blur();
        break;
      default:
        break;
    }
  };

  const handleFocus = () => {
    if (query?.length > 0) {
      setShowSuggestions(true);
    }
  };

  const handleBlur = (e) => {
    // Delay hiding suggestions to allow for clicks
    setTimeout(() => {
      if (!suggestionsRef?.current?.contains(e?.relatedTarget)) {
        setShowSuggestions(false);
        setActiveSuggestion(-1);
      }
    }, 150);
  };

  return (
    <div className="relative w-full">
      <div className="flex items-center space-x-3">
        {/* Mobile Filter Toggle */}
        <Button
          variant="outline"
          size="icon"
          onClick={onFilterToggle}
          className="lg:hidden flex-shrink-0"
        >
          <Icon name="Filter" size={20} />
        </Button>

        {/* Search Input */}
        <div className="relative flex-1">
          <div className="relative">
            <Icon 
              name="Search" 
              size={20} 
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary" 
            />
            <Input
              ref={inputRef}
              type="text"
              placeholder="Search jobs, companies, or skills..."
              value={query}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              onFocus={handleFocus}
              onBlur={handleBlur}
              className="pl-10 pr-12"
            />
            {query && (
              <button
                onClick={() => {
                  setQuery('');
                  onSearch('');
                  setShowSuggestions(false);
                }}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-text-secondary hover:text-text-primary transition-colors"
              >
                <Icon name="X" size={16} />
              </button>
            )}
          </div>

          {/* Search Suggestions */}
          {showSuggestions && filteredSuggestions?.length > 0 && (
            <div 
              ref={suggestionsRef}
              className="absolute top-full left-0 right-0 mt-1 bg-popover border border-border rounded-md shadow-elevated z-50 max-h-64 overflow-y-auto"
            >
              {filteredSuggestions?.map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => handleSuggestionClick(suggestion)}
                  className={`w-full text-left px-4 py-3 hover:bg-muted transition-colors flex items-center ${
                    index === activeSuggestion ? 'bg-muted' : ''
                  }`}
                >
                  <Icon name="Search" size={16} className="mr-3 text-text-secondary" />
                  <span className="text-sm text-popover-foreground">{suggestion}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Search Button */}
        <Button
          variant="default"
          onClick={() => handleSearch()}
          className="flex-shrink-0"
        >
          <Icon name="Search" size={16} className="mr-2" />
          <span className="hidden sm:inline">Search</span>
        </Button>
      </div>
    </div>
  );
};

export default SearchBar;