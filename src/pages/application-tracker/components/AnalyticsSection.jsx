import React from 'react';
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import Icon from '../../../components/AppIcon';

const AnalyticsSection = ({ applications = [] }) => {
  // Calculate analytics data
  const totalApplications = applications.length;
  const statusCounts = applications.reduce((acc, app) => {
    if (app && app.status) {
      acc[app.status] = (acc[app.status] || 0) + 1;
    }
    return acc;
  }, {});

  const successRate = totalApplications > 0 
    ? ((statusCounts['Offer Received'] || 0) / totalApplications * 100).toFixed(1)
    : '0';

  const responseRate = totalApplications > 0
    ? (((statusCounts['Under Review'] || 0) + (statusCounts['Interview Scheduled'] || 0) + (statusCounts['Offer Received'] || 0)) / totalApplications * 100).toFixed(1)
    : '0';

  // Prepare chart data
  const statusChartData = Object.entries(statusCounts).map(([status, count]) => ({
    status,
    count,
    percentage: totalApplications > 0 ? ((count / totalApplications) * 100).toFixed(1) : '0'
  }));

  const pieChartData = statusChartData.map((item, index) => ({
    ...item,
    color: ['#3B82F6', '#F59E0B', '#8B5CF6', '#EF4444', '#10B981'][index % 5]
  }));

  // Monthly application trend
  const monthlyData = applications.reduce((acc, app) => {
    if (app && app.appliedDate) {
      try {
        const month = new Date(app.appliedDate).toLocaleDateString('en-IN', { month: 'short', year: '2-digit' });
        acc[month] = (acc[month] || 0) + 1;
      } catch (error) {
        console.warn('Invalid date format:', app.appliedDate);
      }
    }
    return acc;
  }, {});

  const trendData = Object.entries(monthlyData).map(([month, count]) => ({
    month,
    applications: count
  })).slice(-6); // Last 6 months

  const statCards = [
    {
      title: 'Total Applications',
      value: totalApplications,
      icon: 'FileText',
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      title: 'Success Rate',
      value: `${successRate}%`,
      icon: 'TrendingUp',
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      title: 'Response Rate',
      value: `${responseRate}%`,
      icon: 'MessageSquare',
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    },
    {
      title: 'Interviews',
      value: statusCounts['Interview Scheduled'] || 0,
      icon: 'Calendar',
      color: 'text-orange-600',
      bgColor: 'bg-orange-100'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat, index) => (
          <div key={index} className="bg-card border border-border rounded-lg p-6 shadow-subtle">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-text-secondary">{stat.title}</p>
                <p className="text-2xl font-bold text-text-primary mt-1">{stat.value}</p>
              </div>
              <div className={`w-12 h-12 ${stat.bgColor} rounded-lg flex items-center justify-center`}>
                <Icon name={stat.icon} size={24} className={stat.color} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Status Distribution */}
        <div className="bg-card border border-border rounded-lg p-6 shadow-subtle">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Application Status Distribution</h3>
          {statusChartData.length > 0 ? (
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieChartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="count"
                  >
                    {pieChartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [value, 'Applications']} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="h-64 flex items-center justify-center text-text-secondary">
              No data available
            </div>
          )}
          
          {/* Legend */}
          <div className="mt-4 space-y-2">
            {pieChartData.map((item, index) => (
              <div key={index} className="flex items-center justify-between text-sm">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <span className="text-text-primary">{item.status}</span>
                </div>
                <span className="text-text-secondary">{item.count} ({item.percentage}%)</span>
              </div>
            ))}
          </div>
        </div>

        {/* Application Trend */}
        <div className="bg-card border border-border rounded-lg p-6 shadow-subtle">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Application Trend (Last 6 Months)</h3>
          {trendData.length > 0 ? (
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis dataKey="month" stroke="#6B7280" />
                  <YAxis stroke="#6B7280" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#FFFFFF', 
                      border: '1px solid #E5E7EB',
                      borderRadius: '8px'
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="applications" 
                    stroke="#3B82F6" 
                    strokeWidth={2}
                    dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="h-64 flex items-center justify-center text-text-secondary">
              No trend data available
            </div>
          )}
        </div>
      </div>

      {/* Performance Insights */}
      <div className="bg-card border border-border rounded-lg p-6 shadow-subtle">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Performance Insights</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Target" size={16} className="text-blue-600" />
              <span className="text-sm font-medium text-blue-800">Application Goal</span>
            </div>
            <p className="text-xs text-blue-700">
              You've applied to {totalApplications} positions this month. Industry average is 15-20 applications per month.
            </p>
          </div>
          
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="TrendingUp" size={16} className="text-green-600" />
              <span className="text-sm font-medium text-green-800">Success Rate</span>
            </div>
            <p className="text-xs text-green-700">
              Your {successRate}% success rate is {parseFloat(successRate) > 5 ? 'above' : 'below'} the industry average of 2-5%.
            </p>
          </div>
          
          <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Clock" size={16} className="text-purple-600" />
              <span className="text-sm font-medium text-purple-800">Follow-up Rate</span>
            </div>
            <p className="text-xs text-purple-700">
              {applications.filter(app => app && app.nextFollowUp).length} of {totalApplications} applications have scheduled follow-ups.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsSection;