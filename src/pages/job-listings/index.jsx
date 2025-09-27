import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import SearchBar from './components/SearchBar';
import FilterPanel from './components/FilterPanel';
import SortControls from './components/SortControls';
import JobListView from './components/JobListView';
import SavedJobsSection from './components/SavedJobsSection';
import Pagination from './components/Pagination';


const JobListings = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    degree: '',
    category: '',
    experience: '',
    location: '',
    workTypes: [],
    salaryMin: '',
    salaryMax: '',
    postedWithin: ''
  });
  const [sortBy, setSortBy] = useState('relevance');
  const [sortOrder, setSortOrder] = useState('desc');
  const [viewMode, setViewMode] = useState('grid');
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const resultsPerPage = 12;

  // Mock job data
  const mockJobs = [
    {
      id: 1,
      title: "Senior React Developer",
      company: "TechCorp Solutions",
      companyLogo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=100&fit=crop&crop=center",
      location: "Mumbai, Maharashtra",
      workType: "Full-time",
      salaryMin: 1200000,
      salaryMax: 1800000,
      degreeRequired: "Bachelor's Degree",
      experience: "5-8 years",
      skills: ["React", "JavaScript", "TypeScript", "Node.js", "MongoDB"],
      postedDaysAgo: 2,
      applicationDeadline: "2025-10-15",
      daysUntilDeadline: 22,
      category: "technology",
      applicationStatus: null,
      isSaved: false
    },
    {
      id: 2,
      title: "Product Manager",
      company: "InnovateTech",
      companyLogo: "https://images.unsplash.com/photo-1549923746-c502d488b3ea?w=100&h=100&fit=crop&crop=center",
      location: "Bangalore, Karnataka",
      workType: "Full-time",
      salaryMin: 1500000,
      salaryMax: 2500000,
      degreeRequired: "Master's Degree",
      experience: "3-5 years",
      skills: ["Product Strategy", "Analytics", "Agile", "User Research"],
      postedDaysAgo: 1,
      applicationDeadline: "2025-10-20",
      daysUntilDeadline: 27,
      category: "technology",
      applicationStatus: "applied",
      isSaved: true
    },
    {
      id: 3,
      title: "Financial Analyst",
      company: "Global Finance Corp",
      companyLogo: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=100&h=100&fit=crop&crop=center",
      location: "Delhi, NCR",
      workType: "Full-time",
      salaryMin: 800000,
      salaryMax: 1200000,
      degreeRequired: "Bachelor's Degree",
      experience: "2-4 years",
      skills: ["Excel", "Financial Modeling", "SQL", "Python"],
      postedDaysAgo: 3,
      applicationDeadline: "2025-09-30",
      daysUntilDeadline: 7,
      category: "finance",
      applicationStatus: null,
      isSaved: false
    },
    {
      id: 4,
      title: "UX Designer",
      company: "Design Studio Pro",
      companyLogo: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=100&h=100&fit=crop&crop=center",
      location: "Pune, Maharashtra",
      workType: "Full-time",
      salaryMin: 900000,
      salaryMax: 1400000,
      degreeRequired: "Bachelors Degree",
      experience: "3-5 years",
      skills: ["Figma", "Adobe XD", "User Research", "Prototyping"],
      postedDaysAgo: 4,
      applicationDeadline: "2025-10-10",
      daysUntilDeadline: 17,
      category: "design",
      applicationStatus: "interview",
      isSaved: true
    },
    {
      id: 5,
      title: "Data Scientist",
      company: "AI Innovations Ltd",
      companyLogo: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=100&h=100&fit=crop&crop=center",
      location: "Hyderabad, Telangana",
      workType: "Full-time",
      salaryMin: 1400000,
      salaryMax: 2200000,
      degreeRequired: "Master's Degree",
      experience: "4-6 years",
      skills: ["Python", "Machine Learning", "TensorFlow", "SQL", "Statistics"],
      postedDaysAgo: 5,
      applicationDeadline: "2025-10-25",
      daysUntilDeadline: 32,
      category: "technology",
      applicationStatus: null,
      isSaved: false
    },
    {
      id: 6,
      title: "Marketing Manager",
      company: "Brand Builders Inc",
      companyLogo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=center",
      location: "Chennai, Tamil Nadu",
      workType: "Full-time",
      salaryMin: 1000000,
      salaryMax: 1600000,
      degreeRequired: "Bachelor's Degree",
      experience: "3-5 years",
      skills: ["Digital Marketing", "SEO", "Content Strategy", "Analytics"],
      postedDaysAgo: 6,
      applicationDeadline: "2025-10-05",
      daysUntilDeadline: 12,
      category: "marketing",
      applicationStatus: null,
      isSaved: false
    },
    {
      id: 7,
      title: "DevOps Engineer",
      company: "CloudTech Systems",
      companyLogo: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=100&h=100&fit=crop&crop=center",
      location: "Remote",
      workType: "Full-time",
      salaryMin: 1300000,
      salaryMax: 2000000,
      degreeRequired: "Bachelor's Degree",
      experience: "4-7 years",
      skills: ["AWS", "Docker", "Kubernetes", "Jenkins", "Terraform"],
      postedDaysAgo: 7,
      applicationDeadline: "2025-10-18",
      daysUntilDeadline: 25,
      category: "technology",
      applicationStatus: null,
      isSaved: true
    },
    {
      id: 8,
      title: "HR Business Partner",
      company: "People First Solutions",
      companyLogo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=100&fit=crop&crop=center",
      location: "Mumbai, Maharashtra",
      workType: "Full-time",
      salaryMin: 1100000,
      salaryMax: 1700000,
      degreeRequired: "Master's Degree",
      experience: "5-8 years",
      skills: ["HR Strategy", "Talent Management", "Employee Relations", "Analytics"],
      postedDaysAgo: 8,
      applicationDeadline: "2025-10-12",
      daysUntilDeadline: 19,
      category: "hr",
      applicationStatus: null,
      isSaved: false
    }
  ];

  const [jobs, setJobs] = useState(mockJobs);
  const [filteredJobs, setFilteredJobs] = useState(mockJobs);
  const [savedJobs, setSavedJobs] = useState([]);

  // Initialize user and saved jobs
  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      const parsedUser = JSON.parse(userData);
      setUser(parsedUser);
      
      // Load saved jobs for this user
      const savedJobsData = localStorage.getItem(`savedJobs_${parsedUser?.id}`);
      if (savedJobsData) {
        const savedJobIds = JSON.parse(savedJobsData);
        const savedJobsList = mockJobs?.filter(job => savedJobIds?.includes(job?.id));
        setSavedJobs(savedJobsList);
      }
    }
  }, []);

  // Filter and sort jobs
  useEffect(() => {
    let filtered = [...jobs];

    // Apply search filter
    if (searchQuery) {
      filtered = filtered?.filter(job =>
        job?.title?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        job?.company?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        job?.skills?.some(skill => skill?.toLowerCase()?.includes(searchQuery?.toLowerCase())) ||
        job?.location?.toLowerCase()?.includes(searchQuery?.toLowerCase())
      );
    }

    // Apply filters
    if (filters?.degree) {
      filtered = filtered?.filter(job => 
        job?.degreeRequired?.toLowerCase()?.includes(filters?.degree?.toLowerCase())
      );
    }

    if (filters?.category) {
      filtered = filtered?.filter(job => job?.category === filters?.category);
    }

    if (filters?.experience) {
      filtered = filtered?.filter(job => 
        job?.experience?.toLowerCase()?.includes(filters?.experience?.toLowerCase())
      );
    }

    if (filters?.location) {
      filtered = filtered?.filter(job =>
        job?.location?.toLowerCase()?.includes(filters?.location?.toLowerCase())
      );
    }

    if (filters?.workTypes && filters?.workTypes?.length > 0) {
      filtered = filtered?.filter(job =>
        filters?.workTypes?.some(type => 
          job?.workType?.toLowerCase()?.includes(type?.toLowerCase())
        )
      );
    }

    if (filters?.salaryMin) {
      filtered = filtered?.filter(job => 
        job?.salaryMax >= parseInt(filters?.salaryMin)
      );
    }

    if (filters?.salaryMax) {
      filtered = filtered?.filter(job => 
        job?.salaryMin <= parseInt(filters?.salaryMax)
      );
    }

    if (filters?.postedWithin) {
      const days = parseInt(filters?.postedWithin);
      filtered = filtered?.filter(job => job?.postedDaysAgo <= days);
    }

    // Apply sorting
    filtered?.sort((a, b) => {
      let comparison = 0;
      
      switch (sortBy) {
        case 'date':
          comparison = a?.postedDaysAgo - b?.postedDaysAgo;
          break;
        case 'salary':
          comparison = (a?.salaryMax || 0) - (b?.salaryMax || 0);
          break;
        case 'company':
          comparison = a?.company?.localeCompare(b?.company);
          break;
        case 'title':
          comparison = a?.title?.localeCompare(b?.title);
          break;
        case 'location':
          comparison = a?.location?.localeCompare(b?.location);
          break;
        case 'deadline':
          comparison = a?.daysUntilDeadline - b?.daysUntilDeadline;
          break;
        default: // relevance
          comparison = 0;
      }
      
      return sortOrder === 'desc' ? -comparison : comparison;
    });

    setFilteredJobs(filtered);
    setCurrentPage(1);
  }, [jobs, searchQuery, filters, sortBy, sortOrder]);

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleClearFilters = () => {
    setFilters({
      degree: '',
      category: '',
      experience: '',
      location: '',
      workTypes: [],
      salaryMin: '',
      salaryMax: '',
      postedWithin: ''
    });
  };

  const handleSortChange = (newSortBy, newSortOrder) => {
    setSortBy(newSortBy);
    setSortOrder(newSortOrder);
  };

  const handleSaveJob = async (jobId) => {
    if (!user) return;
    
    setIsLoading(true);
    try {
      const job = jobs?.find(j => j?.id === jobId);
      if (job) {
        const updatedSavedJobs = [...savedJobs, job];
        setSavedJobs(updatedSavedJobs);
        
        // Update localStorage
        const savedJobIds = updatedSavedJobs?.map(j => j?.id);
        localStorage.setItem(`savedJobs_${user?.id}`, JSON.stringify(savedJobIds));
        
        // Update job in main list
        setJobs(prevJobs => 
          prevJobs?.map(j => j?.id === jobId ? { ...j, isSaved: true } : j)
        );
      }
    } catch (error) {
      console.error('Error saving job:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRemoveJob = async (jobId) => {
    if (!user) return;
    
    setIsLoading(true);
    try {
      const updatedSavedJobs = savedJobs?.filter(job => job?.id !== jobId);
      setSavedJobs(updatedSavedJobs);
      
      // Update localStorage
      const savedJobIds = updatedSavedJobs?.map(j => j?.id);
      localStorage.setItem(`savedJobs_${user?.id}`, JSON.stringify(savedJobIds));
      
      // Update job in main list
      setJobs(prevJobs => 
        prevJobs?.map(j => j?.id === jobId ? { ...j, isSaved: false } : j)
      );
    } catch (error) {
      console.error('Error removing job:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    navigate('/login');
  };

  // Pagination
  const totalResults = filteredJobs?.length;
  const totalPages = Math.ceil(totalResults / resultsPerPage);
  const startIndex = (currentPage - 1) * resultsPerPage;
  const endIndex = startIndex + resultsPerPage;
  const currentJobs = filteredJobs?.slice(startIndex, endIndex);

  return (
    <div className="min-h-screen bg-background">
      <Header user={user} onLogout={handleLogout} />
      
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-text-primary mb-2">Job Listings</h1>
          <p className="text-text-secondary">
            Discover and save job opportunities that match your career goals
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <SearchBar
            onSearch={handleSearch}
            onFilterToggle={() => setIsFilterOpen(!isFilterOpen)}
            searchQuery={searchQuery}
          />
        </div>

        {/* Saved Jobs Section */}
        <SavedJobsSection
          savedJobs={savedJobs}
          onRemoveJob={handleRemoveJob}
          isAuthenticated={!!user}
        />

        <div className="flex gap-6">
          {/* Filter Panel */}
          <div className="w-80 flex-shrink-0">
            <FilterPanel
              filters={filters}
              onFiltersChange={handleFiltersChange}
              onClearFilters={handleClearFilters}
              isOpen={isFilterOpen}
              onToggle={() => setIsFilterOpen(!isFilterOpen)}
            />
          </div>

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Sort Controls */}
            <div className="mb-6">
              <SortControls
                sortBy={sortBy}
                sortOrder={sortOrder}
                onSortChange={handleSortChange}
                viewMode={viewMode}
                onViewModeChange={setViewMode}
                totalResults={totalResults}
              />
            </div>

            {/* Loading State */}
            {isLoading && (
              <div className="flex items-center justify-center py-12">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                <span className="ml-3 text-text-secondary">Loading jobs...</span>
              </div>
            )}

            {/* Job List */}
            {!isLoading && (
              <div className="mb-8">
                <JobListView
                  jobs={currentJobs}
                  onSaveJob={handleSaveJob}
                  onRemoveJob={handleRemoveJob}
                  isAuthenticated={!!user}
                  viewMode={viewMode}
                />
              </div>
            )}

            {/* Pagination */}
            {!isLoading && totalPages > 1 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                totalResults={totalResults}
                resultsPerPage={resultsPerPage}
                onPageChange={setCurrentPage}
              />
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Overlay */}
      {isFilterOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 lg:hidden">
          <div className="absolute right-0 top-0 h-full w-80 bg-background overflow-y-auto">
            <FilterPanel
              filters={filters}
              onFiltersChange={handleFiltersChange}
              onClearFilters={handleClearFilters}
              isOpen={isFilterOpen}
              onToggle={() => setIsFilterOpen(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default JobListings;