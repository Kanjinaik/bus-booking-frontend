import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function DashboardPage() {
  const navigate = useNavigate();

  const menuItems = [
    { title: 'Search Bus', description: 'Find available buses', icon: '🚌', path: '/search-bus' },
    { title: 'My Bookings', description: 'View your booking history', icon: '📋', path: '/my-bookings' },
    { title: 'Track Bus', description: 'Track your bus location', icon: '📍', path: '/tracking' },
    { title: 'Wallet', description: 'Manage your wallet', icon: '💰', path: '/wallet' },
    { title: 'Profile', description: 'Update your profile', icon: '👤', path: '/profile' },
    { title: 'Support', description: 'Get help and support', icon: '🎧', path: '/support' }
  ];

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <h1>Welcome to Bus Booking System</h1>
        <p>Manage your travel with ease</p>
      </div>
      
      <div className="dashboard-grid">
        {menuItems.map((item, index) => (
          <div 
            key={index} 
            className="dashboard-card"
            onClick={() => navigate(item.path)}
          >
            <div className="card-icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </div>

      <div className="dashboard-stats">
        <h2>Your Travel Stats</h2>
        <div className="stats-grid">
          <div className="stat-card">
            <h3>Total Trips</h3>
            <p className="stat-number">12</p>
          </div>
          <div className="stat-card">
            <h3>Upcoming Trips</h3>
            <p className="stat-number">2</p>
          </div>
          <div className="stat-card">
            <h3>Wallet Balance</h3>
            <p className="stat-number">₹2,500</p>
          </div>
        </div>
      </div>
    </div>
  );
}
