import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Home, 
  Search, 
  BookOpen, 
  MapPin, 
  Wallet, 
  User, 
  Bell, 
  Moon, 
  Sun, 
  Menu,
  X,
  Bus,
  ChevronRight,
  Settings,
  LogOut,
  HelpCircle
} from 'lucide-react';

export default function Navigation() {
  const location = useLocation();
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [notifications, setNotifications] = useState(3);
  const [userProfile, setUserProfile] = useState({
    name: 'John Doe',
    avatar: 'JD',
    email: 'john.doe@example.com'
  });

  const navItems = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/search-bus', label: 'Search Bus', icon: Search },
    { path: '/my-bookings', label: 'My Bookings', icon: BookOpen },
    { path: '/tracking', label: 'Track Bus', icon: MapPin },
    { path: '/wallet', label: 'Wallet', icon: Wallet },
    { path: '/profile', label: 'Profile', icon: User }
  ];

  const isActive = (path) => location.pathname === path;

  useEffect(() => {
    // Check for saved theme preference or default to light mode
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    if (!isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const handleNotificationClick = () => {
    // Clear notifications when clicked
    setNotifications(0);
  };

  const handleLogout = () => {
    // Handle logout logic
    console.log('Logging out...');
  };

  return (
    <>
      <nav className={`modern-nav ${isDarkMode ? 'dark' : 'light'}`}>
        <div className="nav-container">
          {/* Logo Section */}
          <div className="nav-brand">
            <div className="brand-logo">
              <Bus className="brand-icon" size={28} />
              <div className="brand-text">
                <h1>BusHub</h1>
                <span className="tagline">Travel Smart</span>
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="nav-menu desktop-only">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`nav-item ${isActive(item.path) ? 'active' : ''}`}
                >
                  <Icon size={20} className="nav-icon" />
                  <span className="nav-label">{item.label}</span>
                  {isActive(item.path) && <ChevronRight size={16} className="active-indicator" />}
                </Link>
              );
            })}
          </div>

          {/* Right Section */}
          <div className="nav-actions">
            {/* Notifications */}
            <button 
              className="nav-action-btn notification-btn"
              onClick={handleNotificationClick}
            >
              <Bell size={20} />
              {notifications > 0 && (
                <span className="notification-badge">{notifications}</span>
              )}
            </button>

            {/* Dark Mode Toggle */}
            <button 
              className="nav-action-btn theme-toggle"
              onClick={toggleDarkMode}
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {/* User Profile */}
            <div className="user-profile">
              <div className="user-avatar">
                {userProfile.avatar}
              </div>
              <div className="user-dropdown">
                <div className="dropdown-header">
                  <div className="user-info">
                    <h4>{userProfile.name}</h4>
                    <p>{userProfile.email}</p>
                  </div>
                </div>
                <div className="dropdown-menu">
                  <Link to="/profile" className="dropdown-item">
                    <User size={16} />
                    Profile
                  </Link>
                  <Link to="/settings" className="dropdown-item">
                    <Settings size={16} />
                    Settings
                  </Link>
                  <Link to="/help" className="dropdown-item">
                    <HelpCircle size={16} />
                    Help
                  </Link>
                  <div className="dropdown-divider"></div>
                  <button className="dropdown-item logout" onClick={handleLogout}>
                    <LogOut size={16} />
                    Logout
                  </button>
                </div>
              </div>
            </div>

            {/* Mobile Menu Toggle */}
            <button 
              className="nav-action-btn mobile-menu-toggle mobile-only"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className={`mobile-nav ${isMobileMenuOpen ? 'open' : ''}`}>
          <div className="mobile-nav-header">
            <div className="brand-logo">
              <Bus className="brand-icon" size={24} />
              <div className="brand-text">
                <h1>BusHub</h1>
                <span className="tagline">Travel Smart</span>
              </div>
            </div>
          </div>
          <div className="mobile-nav-menu">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`mobile-nav-item ${isActive(item.path) ? 'active' : ''}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <Icon size={20} className="mobile-nav-icon" />
                  <span className="mobile-nav-label">{item.label}</span>
                  {isActive(item.path) && <ChevronRight size={16} className="active-indicator" />}
                </Link>
              );
            })}
          </div>
          <div className="mobile-nav-footer">
            <div className="mobile-user-info">
              <div className="mobile-user-avatar">
                {userProfile.avatar}
              </div>
              <div className="mobile-user-details">
                <h4>{userProfile.name}</h4>
                <p>{userProfile.email}</p>
              </div>
            </div>
            <button className="mobile-logout-btn" onClick={handleLogout}>
              <LogOut size={16} />
              Logout
            </button>
          </div>
        </div>

        {/* Mobile Overlay */}
        {isMobileMenuOpen && (
          <div 
            className="mobile-overlay"
            onClick={() => setIsMobileMenuOpen(false)}
          ></div>
        )}
      </nav>
    </>
  );
}
