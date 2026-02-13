import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Bus,
  MapPin,
  Calendar,
  Search,
  Users,
  Clock,
  Star,
  Shield,
  Wifi,
  Coffee,
  Tv,
  Zap,
  TrendingUp,
  Award,
  Headphones,
  CreditCard,
  ArrowRight,
  ChevronRight,
  Filter,
  Menu,
  X,
  User,
  Bell,
  HelpCircle,
  IndianRupee
} from 'lucide-react';
import { Container, Card, Button, Input, Badge } from '../styles/DesignSystem';
import '../styles/InnovativeHomePage.css';

export default function RedBusHomePage() {
  const navigate = useNavigate();
  const [searchData, setSearchData] = useState({
    from: '',
    to: '',
    date: ''
  });
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [stats, setStats] = useState({
    activeBuses: 1250,
    routes: 73000,
    operators: 5200,
    happyCustomers: 56000000
  });

  const [popularRoutes] = useState([
    { from: 'Mumbai', to: 'Pune', price: 450, duration: '3h 30m', buses: 120 },
    { from: 'Delhi', to: 'Jaipur', price: 380, duration: '5h 15m', buses: 85 },
    { from: 'Bangalore', to: 'Chennai', price: 520, duration: '6h 45m', buses: 95 },
    { from: 'Hyderabad', to: 'Bangalore', price: 480, duration: '5h 30m', buses: 110 }
  ]);

  const [topOperators] = useState([
    { name: 'VRL Travels', rating: 4.5, buses: 250, logo: '🚌' },
    { name: 'SRS Travels', rating: 4.3, buses: 180, logo: '🚌' },
    { name: 'Orange Travels', rating: 4.4, buses: 150, logo: '🚌' },
    { name: 'Kesineni Travels', rating: 4.6, buses: 200, logo: '🚌' }
  ]);

  const [offers] = useState([
    { title: 'Save 20% on weekend trips', code: 'WEEKEND20', discount: 20 },
    { title: 'First time user discount', code: 'NEWUSER', discount: 15 },
    { title: 'Group booking offer', code: 'GROUP10', discount: 10 }
  ]);

  useEffect(() => {
    // Simulate real-time stats updates
    const interval = setInterval(() => {
      setStats(prev => ({
        ...prev,
        activeBuses: prev.activeBuses + Math.floor(Math.random() * 10) - 5,
        happyCustomers: prev.happyCustomers + Math.floor(Math.random() * 100)
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const handleSearch = () => {
    if (!searchData.from || !searchData.to || !searchData.date) {
      alert('Please fill in all search fields');
      return;
    }
    
    navigate('/search-bus', { state: searchData });
  };

  const handleSwapLocations = () => {
    setSearchData(prev => ({
      ...prev,
      from: prev.to,
      to: prev.from
    }));
  };

  return (
    <div className="innovative-homepage">
      {/* Header */}
      <header className="innovative-header">
        <div className="header-container">
          {/* Logo */}
          <div className="logo-section">
            <div className="logo-icon">
              <Bus />
            </div>
            <span className="logo-text">redBus</span>
          </div>

          {/* Navigation */}
          <nav className="nav-section">
            <ul className="nav-links">
              <li><button className="nav-link">Bus Tickets</button></li>
              <li><button className="nav-link">Train Tickets</button></li>
              <li><button className="nav-link">Help</button></li>
              <li><button className="nav-link">Account</button></li>
            </ul>

            {/* User Actions */}
            <div className="user-actions">
              <div className="rewards-badge">
                <Award />
                <span>redRewards</span>
              </div>
              
              <button className="signin-btn">
                <User />
                <span>Sign In</span>
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Hero Section with Search */}
      <section className="hero-section">
        <div className="hero-content">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="hero-title"
          >
            India's No. 1 Online Bus Ticket Booking Site
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="hero-subtitle"
          >
            Book bus tickets online with ease. Choose from 5200+ bus operators and 73000+ routes.
          </motion.p>

          {/* Search Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="search-container"
          >
            <div className="search-grid">
              {/* From */}
              <div className="search-input-group">
                <label className="search-label">From</label>
                <div className="search-input-wrapper">
                  <MapPin className="search-icon" />
                  <input
                    type="text"
                    placeholder="Leaving from"
                    value={searchData.from}
                    onChange={(e) => setSearchData({...searchData, from: e.target.value})}
                    className="search-input"
                  />
                </div>
              </div>

              {/* Swap Button */}
              <button
                onClick={handleSwapLocations}
                className="swap-btn"
              >
                <ArrowRight />
              </button>

              {/* To */}
              <div className="search-input-group">
                <label className="search-label">To</label>
                <div className="search-input-wrapper">
                  <MapPin className="search-icon" />
                  <input
                    type="text"
                    placeholder="Going to"
                    value={searchData.to}
                    onChange={(e) => setSearchData({...searchData, to: e.target.value})}
                    className="search-input"
                  />
                </div>
              </div>

              {/* Date */}
              <div className="search-input-group">
                <label className="search-label">Date</label>
                <div className="search-input-wrapper">
                  <Calendar className="search-icon" />
                  <input
                    type="date"
                    value={searchData.date}
                    onChange={(e) => setSearchData({...searchData, date: e.target.value})}
                    className="search-input"
                  />
                </div>
              </div>
            </div>

            {/* Search Button */}
            <button
              onClick={handleSearch}
              className="search-btn"
            >
              <Search />
              <span>Search Buses</span>
            </button>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stats-container">
          {[
            { icon: Bus, label: 'Active Buses', value: stats.activeBuses.toLocaleString() },
            { icon: MapPin, label: 'Routes', value: stats.routes.toLocaleString() },
            { icon: Users, label: 'Operators', value: stats.operators.toLocaleString() },
            { icon: Star, label: 'Happy Customers', value: `${(stats.happyCustomers / 1000000).toFixed(0)}M+` }
          ].map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="stat-card"
              >
                <div className="stat-icon">
                  <Icon />
                </div>
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Popular Routes */}
      <section className="routes-section">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="section-title"
        >
          Popular Routes
        </motion.h2>
        
        <div className="routes-grid">
          {popularRoutes.map((route, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="route-card"
            >
              <div className="route-header">
                <div className="route-info">
                  <div className="route-icon">
                    <Bus />
                  </div>
                  <div className="route-path">
                    <span className="route-city">{route.from}</span>
                    <ChevronRight className="route-arrow" />
                    <span className="route-city">{route.to}</span>
                  </div>
                </div>
              </div>
              
              <div className="route-details">
                <div className="route-detail">
                  <Clock />
                  <span>{route.duration}</span>
                </div>
                <div className="route-detail">
                  <Bus />
                  <span>{route.buses} buses</span>
                </div>
              </div>
              
              <div className="route-price">
                <div className="price-amount">
                  <IndianRupee />
                  {route.price}
                </div>
                <div className="price-label">starting from</div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
