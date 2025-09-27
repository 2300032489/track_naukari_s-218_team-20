import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import ApplicationTable from './components/ApplicationTable';
import FilterBar from './components/FilterBar';
import AnalyticsSection from './components/AnalyticsSection';

const ApplicationTracker = () => {
  const [user] = useState({
    id: 1,
    name: "Priya Sharma",
    email: "priya.sharma@gmail.com",
    phone: "+91 98765 43210"
  });

  const [applications, setApplications] = useState([
    {
      id: 1,
      company: "Tata Consultancy Services",
      position: "Software Engineer",
      department: "Technology",
      location: "Mumbai, Maharashtra",
      appliedDate: "2025-01-15",
      status: "Under Review",
      nextFollowUp: "2025-01-30",
      notes: "Applied through company website"
    },
    {
      id: 2,
      company: "Infosys Limited",
      position: "Full Stack Developer",
      department: "Digital Services",
      location: "Bangalore, Karnataka",
      appliedDate: "2025-01-12",
      status: "Interview Scheduled",
      nextFollowUp: "2025-01-28",
      notes: "Technical interview scheduled for next week"
    },
    {
      id: 3,
      company: "Wipro Technologies",
      position: "React Developer",
      department: "Engineering",
      location: "Pune, Maharashtra",
      appliedDate: "2025-01-10",
      status: "Applied",
      nextFollowUp: "2025-01-25",
      notes: "Submitted through LinkedIn"
    },
    {
      id: 4,
      company: "HCL Technologies",
      position: "Frontend Developer",
      department: "Digital Solutions",
      location: "Chennai, Tamil Nadu",
      appliedDate: "2025-01-08",
      status: "Rejected",
      nextFollowUp: null,
      notes: "Position filled internally"
    },
    {
      id: 5,
      company: "Tech Mahindra",
      position: "UI/UX Developer",
      department: "Design",
      location: "Hyderabad, Telangana",
      appliedDate: "2025-01-05",
      status: "Offer Received",
      nextFollowUp: "2025-01-27",
      notes: "Salary negotiation in progress"
    },
    {
      id: 6,
      company: "Accenture India",
      position: "Software Developer",
      department: "Technology Consulting",
      location: "Gurgaon, Haryana",
      appliedDate: "2025-01-03",
      status: "Under Review",
      nextFollowUp: "2025-01-26",
      notes: "Referral from colleague"
    },
    {
      id: 7,
      company: "Cognizant Technology",
      position: "Java Developer",
      department: "Application Services",
      location: "Kolkata, West Bengal",
      appliedDate: "2024-12-28",
      status: "Applied",
      nextFollowUp: "2025-01-24",
      notes: "Applied via job portal"
    },
    {
      id: 8,
      company: "IBM India",
      position: "Cloud Developer",
      department: "Cloud & Cognitive",
      location: "Delhi, NCR",
      appliedDate: "2024-12-25",
      status: "Interview Scheduled",
      nextFollowUp: null,
      notes: "Final round interview pending"
    }
  ]);

  const [filters, setFilters] = useState({
    status: '',
    dateFrom: '',
    dateTo: '',
    search: '',
    sortBy: 'appliedDate-desc'
  });

  const [activeTab, setActiveTab] = useState('applications');
  const [filteredApplications, setFilteredApplications] = useState(applications);

  // Filter and sort applications
  useEffect(() => {
    let filtered = [...applications];

    // Status filter
    if (filters?.status) {
      filtered = filtered?.filter(app => app?.status === filters?.status);
    }

    // Date range filter
    if (filters?.dateFrom) {
      filtered = filtered?.filter(app => new Date(app.appliedDate) >= new Date(filters.dateFrom));
    }
    if (filters?.dateTo) {
      filtered = filtered?.filter(app => new Date(app.appliedDate) <= new Date(filters.dateTo));
    }

    // Search filter
    if (filters?.search) {
      const searchTerm = filters?.search?.toLowerCase();
      filtered = filtered?.filter(app => 
        app?.company?.toLowerCase()?.includes(searchTerm) ||
        app?.position?.toLowerCase()?.includes(searchTerm) ||
        app?.location?.toLowerCase()?.includes(searchTerm) ||
        app?.department?.toLowerCase()?.includes(searchTerm)
      );
    }

    // Sort
    const [sortField, sortDirection] = filters?.sortBy?.split('-');
    filtered?.sort((a, b) => {
      let aValue = a?.[sortField];
      let bValue = b?.[sortField];

      if (sortField === 'appliedDate') {
        aValue = new Date(aValue);
        bValue = new Date(bValue);
      } else if (typeof aValue === 'string') {
        aValue = aValue?.toLowerCase();
        bValue = bValue?.toLowerCase();
      }

      if (sortDirection === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    setFilteredApplications(filtered);
  }, [applications, filters]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleClearFilters = () => {
    setFilters({
      status: '',
      dateFrom: '',
      dateTo: '',
      search: '',
      sortBy: 'appliedDate-desc'
    });
  };

  const handleUpdateStatus = (appId, newStatus, notes) => {
    setApplications(prev => prev?.map(app => 
      app?.id === appId 
        ? { 
            ...app, 
            status: newStatus, 
            notes: notes || app?.notes,
            lastUpdated: new Date()?.toISOString()
          }
        : app
    ));
  };

  const handleScheduleFollowUp = (appId, date, message) => {
    setApplications(prev => prev?.map(app => 
      app?.id === appId 
        ? { 
            ...app, 
            nextFollowUp: date,
            followUpMessage: message,
            lastUpdated: new Date()?.toISOString()
          }
        : app
    ));
  };

  const handleExport = () => {
    const csvContent = [
      ['Company', 'Position', 'Department', 'Location', 'Applied Date', 'Status', 'Next Follow-up', 'Notes'],
      ...filteredApplications?.map(app => [
        app?.company,
        app?.position,
        app?.department,
        app?.location,
        app?.appliedDate,
        app?.status,
        app?.nextFollowUp || 'Not set',
        app?.notes || ''
      ])
    ]?.map(row => row?.map(field => `"${field}"`)?.join(','))?.join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL?.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `job-applications-${new Date()?.toISOString()?.split('T')?.[0]}.csv`;
    a?.click();
    window.URL?.revokeObjectURL(url);
  };

  const upcomingFollowUps = applications?.filter(app => app?.nextFollowUp && new Date(app.nextFollowUp) >= new Date())?.sort((a, b) => new Date(a.nextFollowUp) - new Date(b.nextFollowUp))?.slice(0, 3);

  const overdueFollowUps = applications?.filter(app => app?.nextFollowUp && new Date(app.nextFollowUp) < new Date())?.length;

  // Add missing onLogout handler
  const handleLogout = () => {
    // Implement logout logic here
    console.log('User logged out');
  };

  return (
    <div className="min-h-screen bg-background">
      <Header user={user} onLogout={handleLogout} />
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-text-primary">Application Tracker</h1>
              <p className="text-text-secondary mt-2">
                Monitor your job applications and track your progress
              </p>
            </div>
            <div className="mt-4 sm:mt-0">
              <Link to="/job-listings">
                <Button variant="default" iconName="Plus">
                  Add New Application
                </Button>
              </Link>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
            <div className="bg-card border border-border rounded-lg p-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Icon name="FileText" size={20} className="text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-text-secondary">Total Applications</p>
                  <p className="text-xl font-semibold text-text-primary">{applications?.length}</p>
                </div>
              </div>
            </div>
            
            <div className="bg-card border border-border rounded-lg p-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <Icon name="Calendar" size={20} className="text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-text-secondary">Upcoming Follow-ups</p>
                  <p className="text-xl font-semibold text-text-primary">{upcomingFollowUps?.length}</p>
                </div>
              </div>
            </div>
            
            <div className="bg-card border border-border rounded-lg p-4">
              <div className="flex items-center space-x-3">
                <div className={`w-10 h-10 ${overdueFollowUps > 0 ? 'bg-red-100' : 'bg-gray-100'} rounded-lg flex items-center justify-center`}>
                  <Icon name="AlertCircle" size={20} className={overdueFollowUps > 0 ? 'text-red-600' : 'text-gray-600'} />
                </div>
                <div>
                  <p className="text-sm text-text-secondary">Overdue Follow-ups</p>
                  <p className={`text-xl font-semibold ${overdueFollowUps > 0 ? 'text-red-600' : 'text-text-primary'}`}>
                    {overdueFollowUps}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="border-b border-border mb-6">
          <nav className="flex space-x-8">
            <button
              onClick={() => setActiveTab('applications')}
              className={`py-2 px-1 border-b-2 font-medium text-sm transition-smooth ${
                activeTab === 'applications' ?'border-primary text-primary' :'border-transparent text-text-secondary hover:text-text-primary hover:border-gray-300'
              }`}
            >
              <div className="flex items-center space-x-2">
                <Icon name="FileText" size={16} />
                <span>Applications</span>
              </div>
            </button>
            <button
              onClick={() => setActiveTab('analytics')}
              className={`py-2 px-1 border-b-2 font-medium text-sm transition-smooth ${
                activeTab === 'analytics' ?'border-primary text-primary' :'border-transparent text-text-secondary hover:text-text-primary hover:border-gray-300'
              }`}
            >
              <div className="flex items-center space-x-2">
                <Icon name="BarChart3" size={16} />
                <span>Analytics</span>
              </div>
            </button>
          </nav>
        </div>

        {/* Tab Content */}
        {activeTab === 'applications' ? (
          <div>
            <FilterBar
              filters={filters}
              onFilterChange={handleFilterChange}
              onClearFilters={handleClearFilters}
              onExport={handleExport}
              totalApplications={applications?.length}
              filteredCount={filteredApplications?.length}
            />

            {filteredApplications?.length > 0 ? (
              <ApplicationTable
                applications={filteredApplications}
                onUpdateStatus={handleUpdateStatus}
                onScheduleFollowUp={handleScheduleFollowUp}
              />
            ) : (
              <div className="bg-card border border-border rounded-lg p-12 text-center">
                <Icon name="Search" size={48} className="text-text-secondary mx-auto mb-4" />
                <h3 className="text-lg font-medium text-text-primary mb-2">No applications found</h3>
                <p className="text-text-secondary mb-6">
                  {applications?.length === 0 
                    ? "You haven't added any job applications yet." :"Try adjusting your filters to see more results."
                  }
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  {applications?.length === 0 ? (
                    <Link to="/job-listings">
                      <Button variant="default" iconName="Plus">
                        Add Your First Application
                      </Button>
                    </Link>
                  ) : (
                    <Button variant="outline" onClick={handleClearFilters}>
                      Clear All Filters
                    </Button>
                  )}
                </div>
              </div>
            )}
          </div>
        ) : (
          <AnalyticsSection applications={applications} />
        )}

        {/* Upcoming Follow-ups Sidebar */}
        {upcomingFollowUps?.length > 0 && activeTab === 'applications' && (
          <div className="mt-8">
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center">
                <Icon name="Calendar" size={20} className="mr-2" />
                Upcoming Follow-ups
              </h3>
              <div className="space-y-3">
                {upcomingFollowUps?.map(app => (
                  <div key={app?.id} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                    <div>
                      <div className="font-medium text-text-primary">{app?.company}</div>
                      <div className="text-sm text-text-secondary">{app?.position}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium text-text-primary">
                        {new Date(app.nextFollowUp)?.toLocaleDateString('en-IN', {
                          day: '2-digit',
                          month: 'short'
                        })}
                      </div>
                      <div className="text-xs text-text-secondary">
                        {Math.ceil((new Date(app.nextFollowUp) - new Date()) / (1000 * 60 * 60 * 24))} days
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ApplicationTracker;