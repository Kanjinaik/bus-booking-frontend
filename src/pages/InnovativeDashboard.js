import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Bus,
  MapPin,
  Calendar,
  Users,
  CreditCard,
  TrendingUp,
  Star,
  Bell,
  Settings,
  LogOut,
  Search,
  Target,
  User,
  Activity,
  Award,
  Zap,
  Clock,
  Shield,
  Wifi,
  Coffee,
  Tv
} from 'lucide-react';
import { Container, Card, Button, Badge } from '../styles/DesignSystem';
import '../styles/DashboardPage.css';

export default function InnovativeDashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalBookings: 12,
    upcomingTrips: 2,
    totalSaved: 2500,
    loyaltyPoints: 2450,
    membershipLevel: 'Gold',
    nextLevelPoints: 5000
  });

  const [quickActions, setQuickActions] = useState([
    { id: 1, title: 'Book New Trip', icon: Search, color: 'blue', path: '/search-bus' },
    { id: 2, title: 'Track Bus', icon: MapPin, color: 'green', path: '/tracking' },
    { id: 3, title: 'My Wallet', icon: CreditCard, color: 'purple', path: '/wallet' },
    { id: 4, title: 'Profile Settings', icon: Settings, color: 'gray', path: '/profile' }
  ]);

  const [recentActivity, setRecentActivity] = useState([
    {
      id: 1,
      type: 'booking',
      title: 'Mumbai to Pune',
      description: 'Luxury Express',
      time: '2 hours ago',
      status: 'confirmed',
      icon: Calendar
    },
    {
      id: 2,
      type: 'payment',
      title: 'Wallet Recharge',
      description: '₹1000 added to wallet',
      time: '5 hours ago',
      status: 'completed',
      icon: CreditCard
    },
    {
      id: 3,
      type: 'review',
      title: 'Bus Review',
      description: 'Rated Delhi to Jaipur trip',
      time: '1 day ago',
      status: 'completed',
      icon: Star
    }
  ]);

  const [notifications, setNotifications] = useState([
    { id: 1, title: 'Booking Confirmed', message: 'Your bus to Pune has been confirmed', time: '2 min ago', read: false },
    { id: 2, title: 'Payment Successful', message: '₹1200 payment received', time: '1 hour ago', read: true },
    { id: 3, title: 'Bus Departure Reminder', message: 'Your bus departs in 30 minutes', time: '2 hours ago', read: false }
  ]);

  const [upcomingTrips, setUpcomingTrips] = useState([
    {
      id: 'BK001',
      busName: 'Luxury Express',
      from: 'Mumbai',
      to: 'Pune',
      date: '2024-02-15',
      time: '08:00 AM',
      seats: ['A1', 'A2'],
      status: 'confirmed'
    },
    {
      id: 'BK002',
      busName: 'Royal Bus',
      from: 'Pune',
      to: 'Nashik',
      date: '2024-02-18',
      time: '02:30 PM',
      seats: ['B3'],
      status: 'confirmed'
    }
  ]);

  useEffect(() => {
    // Simulate real-time updates
    const interval = setInterval(() => {
      setStats(prev => ({
        ...prev,
        totalBookings: prev.totalBookings + Math.floor(Math.random() * 3),
        loyaltyPoints: prev.loyaltyPoints + Math.floor(Math.random() * 10)
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const handleNotificationClick = (notificationId) => {
    setNotifications(prev => 
      prev.map(n => 
        n.id === notificationId ? { ...n, read: true } : n
      ));
  };

  const handleLogout = () => {
    localStorage.removeItem('userToken');
    navigate('/login');
  };

  const getActivityIcon = (type) => {
    switch (type) {
      case 'booking': return <Calendar className="w-5 h-5" />;
      case 'payment': return <CreditCard className="w-5 h-5" />;
      case 'review': return <Star className="w-5 h-5" />;
      default: return <Activity className="w-5 h-5" />;
    }
  };

  return (
    <div className="dashboard-page">
      {/* Header */}
      <header className="dashboard-header">
        <div className="dashboard-header-content">
          <div className="dashboard-logo">
            <div className="dashboard-logo-icon">
              <Bus />
            </div>
            <div className="dashboard-title">
              <h1>Dashboard</h1>
              <p>Welcome back, John Doe</p>
            </div>
          </div>
          
          <div className="dashboard-header-actions">
            <div className="dashboard-bell">
              <Bell />
              <div className="dashboard-bell-badge"></div>
            </div>
            <div className="dashboard-user">
              <div className="dashboard-avatar">
                <User className="w-full h-full text-gray-400" />
              </div>
              <button
                onClick={handleLogout}
                className="dashboard-logout"
              >
                <LogOut />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="dashboard-content">
        <div className="dashboard-grid">
          {/* Main Content */}
          <div className="dashboard-main">
            {/* Welcome Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="welcome-card"
            >
              <div className="welcome-header">
                <div className="welcome-title">
                  <h2>Welcome Back!</h2>
                  <p>Ready for your next journey?</p>
                </div>
                <div className="welcome-icon">
                  <Target />
                </div>
              </div>
              
              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-icon blue">
                    <Users />
                  </div>
                  <p className="stat-label">Total Trips</p>
                  <p className="stat-value">{stats.totalBookings}</p>
                </div>
                <div className="stat-card">
                  <div className="stat-icon green">
                    <TrendingUp />
                  </div>
                  <p className="stat-label">Saved</p>
                  <p className="stat-value">₹{stats.totalSaved}</p>
                </div>
              </div>
            </motion.div>

            {/* Membership Status */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="quick-actions"
            >
              <h3>Membership Status</h3>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-gray-600">Current Tier</p>
                  <p className="font-semibold text-gray-900">{stats.membershipLevel}</p>
                </div>
                <Badge variant="success" className="px-4 py-2">
                  {stats.membershipLevel}
                </Badge>
              </div>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Loyalty Points</span>
                  <span className="font-semibold text-gray-900">{stats.loyaltyPoints}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Next Level</span>
                  <span className="font-semibold text-gray-900">{stats.nextLevelPoints} points</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                    style={{ width: `${(stats.loyaltyPoints / stats.nextLevelPoints) * 100}%` }}
                  ></div>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  {Math.round((stats.loyaltyPoints / stats.nextLevelPoints) * 100)}% to {stats.membershipLevel === 'Gold' ? 'Platinum' : 'Gold'}
                </p>
              </div>
            </motion.div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="quick-actions"
            >
              <h3>Quick Actions</h3>
              <div className="quick-actions-grid">
                {quickActions.map((action) => {
                  const Icon = action.icon;
                  return (
                    <button
                      key={action.id}
                      onClick={() => navigate(action.path)}
                      className="quick-action"
                    >
                      <div className={`quick-action-icon ${action.color}`}>
                        <Icon />
                      </div>
                      <span className="quick-action-title">{action.title}</span>
                    </button>
                  );
                })}
              </div>
            </motion.div>

            {/* Stats Cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="stats-cards"
            >
              <div className="stat-card">
                <div className="stat-card-header">
                  <div className="stat-card-info">
                    <p>Upcoming Trips</p>
                    <p>{stats.upcomingTrips}</p>
                  </div>
                  <div className="stat-card-icon blue">
                    <Calendar />
                  </div>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-card-header">
                  <div className="stat-card-info">
                    <p>Loyalty Points</p>
                    <p>{stats.loyaltyPoints}</p>
                  </div>
                  <div className="stat-card-icon yellow">
                    <Star />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="sidebar">
            {/* Recent Activity */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="activity-card"
            >
              <h3>Recent Activity</h3>
              <div className="space-y-3">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="activity-item">
                    <div className={`activity-icon ${activity.status === 'confirmed' ? 'green' : 'blue'}`}>
                      {getActivityIcon(activity.type)}
                    </div>
                    <div className="activity-content">
                      <p>{activity.title}</p>
                      <p>{activity.description}</p>
                    </div>
                    <div className="activity-time">
                      {activity.time}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Notifications */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="notifications-card"
            >
              <div className="flex items-center justify-between mb-4">
                <h3>Notifications</h3>
                <button
                  onClick={() => setNotifications([])}
                  className="clear-all-button"
                >
                  Clear All
                </button>
              </div>
              <div className="space-y-3">
                {notifications.slice(0, 5).map((notification) => (
                  <div 
                    key={notification.id}
                    className={`notification-item ${notification.read ? 'gray' : 'blue'}`}
                    onClick={() => handleNotificationClick(notification.id)}
                  >
                    <div className={`notification-dot ${notification.read ? '' : 'unread'}`}></div>
                    <div className="notification-content">
                      <p className="notification-title">{notification.title}</p>
                      <p className="notification-message">{notification.message}</p>
                      <p className="notification-time">{notification.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Upcoming Trips */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="activity-card"
            >
              <h3>Upcoming Trips</h3>
              <div className="space-y-4">
                {upcomingTrips.map((trip) => (
                  <div key={trip.id} className="activity-item">
                    <div className="activity-icon green">
                      <Bus />
                    </div>
                    <div className="activity-content">
                      <p>{trip.from} → {trip.to}</p>
                      <p>{trip.date} • {trip.time}</p>
                      <div className="flex items-center space-x-2 mt-1">
                        <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">
                          {trip.status}
                        </span>
                        <span className="text-xs text-gray-500">
                          Seats: {trip.seats.join(', ')}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => navigate('/tracking', { state: { bookingId: trip.id } })}
                      >
                        Track
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
