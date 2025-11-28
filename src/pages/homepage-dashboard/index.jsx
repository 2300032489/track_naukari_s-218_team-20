import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import WelcomeCard from './components/WelcomeCard';
import MetricsCard from './components/MetricsCard';
import QuickActions from './components/QuickActions';
import RecentActivity from './components/RecentActivity';
import UpcomingInterviews from './components/UpcomingInterviews';
import IndustryNews from './components/IndustryNews';
import NavigationShortcuts from './components/NavigationShortcuts';

// Simple Helmet replacement for document head management
const DocumentHead = ({ title, description }) => {
  useEffect(() => {
    if (title) {
      document.title = title;
    }
    
    if (description) {
      let metaDescription = document.querySelector('meta[name="description"]');
      if (!metaDescription) {
        metaDescription = document.createElement('meta');
        metaDescription.setAttribute('name', 'description');
        document.head.appendChild(metaDescription);
      }
      metaDescription.setAttribute('content', description);
    }
  }, [title, description]);

  return null;
};

const HomepageDashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  // Mock user data
  const mockUser = {
    id: 1,
    name: "Priya Sharma",
    email: "priya.sharma@gmail.com",
    role: "Software Engineer",
    location: "Bangalore, Karnataka",
    joinDate: "March 2024",
    profilePicture: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face"
  };

  // Mock metrics data
  const metricsData = [
    {
      title: "Total Applications",
      value: "24",
      subtitle: "This month",
      icon: "FileText",
      trend: "up",
      trendValue: "+12%",
      color: "primary"
    },
    {
      title: "Pending Responses",
      value: "8",
      subtitle: "Awaiting reply",
      icon: "Clock",
      trend: "down",
      trendValue: "-3%",
      color: "warning"
    },
    {
      title: "Interviews Scheduled",
      value: "3",
      subtitle: "Next 7 days",
      icon: "Calendar",
      trend: "up",
      trendValue: "+2",
      color: "success"
    },
    {
      title: "Success Rate",
      value: "18%",
      subtitle: "Interview conversion",
      icon: "TrendingUp",
      trend: "up",
      trendValue: "+5%",
      color: "secondary"
    }
  ];

  // Mock recent activities
  const recentActivities = [
    {
      id: 1,
      type: "application",
      title: "Applied to Senior Developer Position",
      description: "Submitted application with updated resume and cover letter",
      company: "TechCorp Solutions",
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      status: "pending"
    },
    {
      id: 2,
      type: "interview",
      title: "Interview Scheduled",
      description: "Technical round scheduled for Frontend Developer role",
      company: "InnovateTech",
      timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
      status: "completed"
    },
    {
      id: 3,
      type: "response",
      title: "Application Response Received",
      description: "Positive response from HR team, moving to next round",
      company: "StartupXYZ",
      timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000), // 12 hours ago
      status: "completed"
    },
    {
      id: 4,
      type: "follow-up",
      title: "Follow-up Reminder",
      description: "Time to follow up on application submitted last week",
      company: "GlobalTech Inc",
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
      status: "pending"
    }
  ];

  // Mock upcoming interviews
  const upcomingInterviews = [
    {
      id: 1,
      position: "Senior Frontend Developer",
      company: "TechVision Labs",
      companyLogo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=100&fit=crop",
      dateTime: new Date(Date.now() + 24 * 60 * 60 * 1000), // Tomorrow
      type: "video",
      notes: "Technical round - React.js focus"
    },
    {
      id: 2,
      position: "Full Stack Developer",
      company: "InnovateSoft",
      companyLogo: "https://images.unsplash.com/photo-1549923746-c502d488b3ea?w=100&h=100&fit=crop",
      dateTime: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
      type: "in-person",
      notes: "Final round with CTO"
    },
    {
      id: 3,
      position: "React Developer",
      company: "WebSolutions Pro",
      companyLogo: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=100&h=100&fit=crop",
      dateTime: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
      type: "phone",
      notes: "HR screening call"
    }
  ];

  // Mock industry news
  const industryNews = [
    {
      id: 1,
      title: "Indian IT Sector Shows Strong Growth in Q3 2024",
      summary: `The Indian IT industry continues its robust growth trajectory with major companies reporting increased hiring and expansion plans for the upcoming quarter.`,
      category: "Technology",
      source: "TechNews India",
      publishedAt: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
      image: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=200&h=120&fit=crop"
    },
    {
      id: 2,
      title: "Remote Work Trends Reshape Hiring Practices",
      summary: `Companies across India are adapting their recruitment strategies to accommodate the growing demand for flexible work arrangements and remote positions.`,
      category: "Startup",
      source: "Business Today",
      publishedAt: new Date(Date.now() - 8 * 60 * 60 * 1000), // 8 hours ago
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=200&h=120&fit=crop"
    },
    {
      id: 3,
      title: "Fintech Sector Drives Job Creation in Bangalore",
      summary: `Bangalore's fintech ecosystem is experiencing unprecedented growth, creating thousands of new job opportunities across various skill levels and domains.`,
      category: "Finance",
      source: "Economic Times",
      publishedAt: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
      image: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=200&h=120&fit=crop"
    }
  ];

  useEffect(() => {
    // Simulate user authentication check
    setUser(mockUser);
  }, []);

  const handleLogout = () => {
    setUser(null);
    navigate('/login');
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-text-secondary">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <DocumentHead 
        title="Dashboard - JobTracker Pro"
        description="Your personalized job search dashboard with application tracking, interview scheduling, and career insights."
      />
      <Header user={user} onLogout={handleLogout} />
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <WelcomeCard user={user} />
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {metricsData.map((metric, index) => (
            <MetricsCard
              key={index}
              title={metric.title}
              value={metric.value}
              subtitle={metric.subtitle}
              icon={metric.icon}
              trend={metric.trend}
              trendValue={metric.trendValue}
              color={metric.color}
            />
          ))}
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <QuickActions />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Recent Activity */}
          <div className="lg:col-span-2 space-y-8">
            <RecentActivity activities={recentActivities} />
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-8">
            <UpcomingInterviews interviews={upcomingInterviews} />
            <NavigationShortcuts />
          </div>
        </div>

        {/* Industry News Section */}
        <div className="mt-8">
          <IndustryNews newsItems={industryNews} />
        </div>
      </main>
      
      {/* Footer */}
      <footer className="bg-card border-t border-border mt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-6 h-6 bg-primary rounded-md flex items-center justify-center">
                <span className="text-white text-xs font-bold">J</span>
              </div>
              <span className="text-text-primary font-semibold">JobTracker Pro</span>
            </div>
            
            <div className="text-sm text-text-secondary">
              © {new Date().getFullYear()} JobTracker Pro. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomepageDashboard;