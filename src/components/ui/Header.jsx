import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = ({ user, onLogout }) => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isAuthenticated = !!user;
  const isAuthPage = location?.pathname === '/login' || location?.pathname === '/sign-up';

  const navigationItems = [
    { label: 'Dashboard', path: '/homepage-dashboard', icon: 'LayoutDashboard' },
    { label: 'Jobs', path: '/job-listings', icon: 'Briefcase' },
    { label: 'Applications', path: '/application-tracker', icon: 'FileText' },
    { label: 'Profile', path: '/profile', icon: 'User' }
  ];

  const handleProfileToggle = () => {
    setIsProfileOpen(!isProfileOpen);
  };

  const handleMobileMenuToggle = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleLogout = () => {
    setIsProfileOpen(false);
    setIsMobileMenuOpen(false);
    if (onLogout) onLogout();
  };

  return (
    <header className="bg-surface border-b border-border sticky top-0 z-100 shadow-subtle">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between h-16 px-6">
          {/* Logo */}
          <Link to={isAuthenticated ? '/homepage-dashboard' : '/'} className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
              <Icon name="Target" size={20} color="white" />
            </div>
            <span className="text-xl font-semibold text-text-primary">JobTracker Pro</span>
          </Link>

          {/* Desktop Navigation */}
          {isAuthenticated && !isAuthPage && (
            <nav className="hidden md:flex items-center space-x-8">
              {navigationItems?.map((item) => {
                const isActive = location?.pathname === item?.path;
                return (
                  <Link
                    key={item?.path}
                    to={item?.path}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-smooth ${
                      isActive
                        ? 'text-primary bg-primary/10' :'text-text-secondary hover:text-text-primary hover:bg-muted'
                    }`}
                  >
                    <Icon name={item?.icon} size={16} />
                    <span>{item?.label}</span>
                  </Link>
                );
              })}
            </nav>
          )}

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            {isAuthenticated && !isAuthPage ? (
              <>
                {/* User Profile Dropdown */}
                <div className="relative">
                  <button
                    onClick={handleProfileToggle}
                    className="flex items-center space-x-2 p-2 rounded-md hover:bg-muted transition-smooth"
                  >
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                      <Icon name="User" size={16} color="white" />
                    </div>
                    <span className="hidden sm:block text-sm font-medium text-text-primary">
                      {user?.name || 'User'}
                    </span>
                    <Icon name="ChevronDown" size={16} className="text-text-secondary" />
                  </button>

                  {/* Profile Dropdown */}
                  {isProfileOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-popover border border-border rounded-md shadow-elevated z-300">
                      <div className="py-1">
                        <Link
                          to="/profile"
                          className="flex items-center px-4 py-2 text-sm text-popover-foreground hover:bg-muted transition-smooth"
                          onClick={() => setIsProfileOpen(false)}
                        >
                          <Icon name="User" size={16} className="mr-2" />
                          Profile Settings
                        </Link>
                        <Link
                          to="/settings"
                          className="flex items-center px-4 py-2 text-sm text-popover-foreground hover:bg-muted transition-smooth"
                          onClick={() => setIsProfileOpen(false)}
                        >
                          <Icon name="Settings" size={16} className="mr-2" />
                          Settings
                        </Link>
                        <div className="border-t border-border my-1"></div>
                        <button
                          onClick={handleLogout}
                          className="flex items-center w-full px-4 py-2 text-sm text-destructive hover:bg-muted transition-smooth"
                        >
                          <Icon name="LogOut" size={16} className="mr-2" />
                          Sign Out
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Mobile Menu Toggle */}
                <button
                  onClick={handleMobileMenuToggle}
                  className="md:hidden p-2 rounded-md hover:bg-muted transition-smooth"
                >
                  <Icon name={isMobileMenuOpen ? "X" : "Menu"} size={20} />
                </button>
              </>
            ) : (
              !isAuthPage && (
                <div className="flex items-center space-x-3">
                  <Link to="/login">
                    <Button variant="ghost" size="sm">
                      Sign In
                    </Button>
                  </Link>
                  <Link to="/sign-up">
                    <Button variant="default" size="sm">
                      Get Started
                    </Button>
                  </Link>
                </div>
              )
            )}
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isAuthenticated && isMobileMenuOpen && (
          <div className="md:hidden border-t border-border bg-surface">
            <nav className="px-6 py-4 space-y-2">
              {navigationItems?.map((item) => {
                const isActive = location?.pathname === item?.path;
                return (
                  <Link
                    key={item?.path}
                    to={item?.path}
                    className={`flex items-center space-x-3 px-3 py-3 rounded-md text-sm font-medium transition-smooth ${
                      isActive
                        ? 'text-primary bg-primary/10' :'text-text-secondary hover:text-text-primary hover:bg-muted'
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <Icon name={item?.icon} size={18} />
                    <span>{item?.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
        )}
      </div>
      {/* Mobile Menu Backdrop */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-25 z-150 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
      {/* Profile Dropdown Backdrop */}
      {isProfileOpen && (
        <div
          className="fixed inset-0 z-200"
          onClick={() => setIsProfileOpen(false)}
        />
      )}
    </header>
  );
};

export default Header;