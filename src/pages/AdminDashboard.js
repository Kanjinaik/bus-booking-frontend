import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Card, Button } from '../styles/DesignSystem';
import { BarChart3, BarChart, TrendingUp, Users, DollarSign, Bus, Calendar, MapPin, Activity } from 'lucide-react';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalBuses: 0,
    activeBuses: 0,
    totalBookings: 0,
    todayBookings: 0,
    thisMonthBookings: 0,
    totalRevenue: 0,
    todayRevenue: 0,
    thisMonthRevenue: 0,
    totalUsers: 0,
    activeUsers: 0,
  });

  const [recentBookings, setRecentBookings] = useState([]);
  const [popularRoutes, setPopularRoutes] = useState([]);
  const [todayOccupancy, setTodayOccupancy] = useState([]);

  useEffect(() => {
    // Check if user is admin
    const userData = JSON.parse(localStorage.getItem('userData') || '{}');
    if (userData.role !== 'admin') {
      navigate('/');
      return;
    }

    // Fetch dashboard data
    fetchDashboardData();
  }, [navigate]);

  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem('token');
      
      // Fetch stats
      const statsResponse = await fetch('http://localhost:8000/api/admin/dashboard', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });
      const statsData = await statsResponse.json();
      if (statsData.success) {
        setStats(statsData.data.stats);
        setRecentBookings(statsData.data.recent_bookings);
        setPopularRoutes(statsData.data.popular_routes);
        setTodayOccupancy(statsData.data.today_occupancy);
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(amount);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-green-600 bg-green-100';
      case 'inactive': return 'text-red-600 bg-red-100';
      case 'suspended': return 'text-yellow-600 bg-yellow-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getOccupancyColor = (rate) => {
    if (rate >= 80) return 'text-green-600 bg-green-100';
    if (rate >= 50) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
      <Container>
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-4xl font-bold text-gray-800">Admin Dashboard</h1>
            <div className="flex space-x-4">
              <Button
                onClick={() => navigate('/admin/buses')}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                <Bus className="w-5 h-5 mr-2" />
                Manage Buses
              </Button>
              <Button
                onClick={() => navigate('/admin/bookings')}
                className="bg-green-600 hover:bg-green-700 text-white"
              >
                <Calendar className="w-5 h-5 mr-2" />
                Manage Bookings
              </Button>
              <Button
                onClick={() => navigate('/admin/users')}
                className="bg-purple-600 hover:bg-purple-700 text-white"
              >
                <Users className="w-5 h-5 mr-2" />
                Manage Users
              </Button>
            </div>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="p-6 bg-white rounded-lg shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Buses</p>
                  <p className="text-2xl font-bold text-gray-800">{stats.totalBuses}</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <Bus className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-white rounded-lg shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Active Buses</p>
                  <p className="text-2xl font-bold text-green-600">{stats.activeBuses}</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <Activity className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-white rounded-lg shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Bookings</p>
                  <p className="text-2xl font-bold text-gray-800">{stats.totalBookings}</p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-white rounded-lg shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Today's Bookings</p>
                  <p className="text-2xl font-bold text-blue-600">{stats.todayBookings}</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-white rounded-lg shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Revenue</p>
                  <p className="text-2xl font-bold text-green-600">{formatCurrency(stats.totalRevenue)}</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-white rounded-lg shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Users</p>
                  <p className="text-2xl font-bold text-gray-800">{stats.totalUsers}</p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <Users className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </Card>
          </div>

          {/* Recent Bookings */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <Card className="p-6 bg-white rounded-lg shadow-lg">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Recent Bookings</h2>
              <div className="space-y-4">
                {recentBookings.slice(0, 5).map((booking) => (
                  <div key={booking.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-semibold text-gray-800">#{booking.id}</p>
                      <p className="text-sm text-gray-600">{booking.name}</p>
                      <p className="text-sm text-gray-600">{booking.bus?.name || 'N/A'}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-green-600">{formatCurrency(booking.final_amount || 0)}</p>
                      <p className="text-xs text-gray-500">{booking.payment_status}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6 bg-white rounded-lg shadow-lg">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Popular Routes</h2>
              <div className="space-y-4">
                {popularRoutes.map((route, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-semibold text-gray-800">{route.route}</p>
                      <p className="text-sm text-gray-600">{route.booking_count} bookings</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-green-600">{formatCurrency(route.revenue || 0)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Today's Bus Occupancy */}
          <Card className="p-6 bg-white rounded-lg shadow-lg">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Today's Bus Occupancy</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {todayOccupancy.map((bus) => (
                <div key={bus.id} className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-gray-800">{bus.name}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getOccupancyColor(bus.occupancy_rate)}`}>
                      {bus.occupancy_rate}%
                    </span>
                  </div>
                  <div className="text-sm text-gray-600">
                    <p>{bus.route}</p>
                    <p>{bus.booked_seats}/{bus.total_seats} seats</p>
                  </div>
                  <div className="mt-2">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-green-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${bus.occupancy_rate}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </Container>
    </div>
  );
}
