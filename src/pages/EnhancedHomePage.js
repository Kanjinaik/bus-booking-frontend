import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  Search, 
  MapPin, 
  Calendar, 
  Users, 
  Star, 
  Shield,
  Wifi,
  Coffee,
  Tv,
  Zap,
  TrendingUp,
  Headphones,
  Bus
} from 'lucide-react';
import realTimeService from '../services/realTimeService';
import {
  Container,
  Button,
  Card,
  Input,
  Badge,
  GradientText,
  ResponsiveGrid,
  LoadingSpinner,
  fadeInUpVariants,
  scaleInVariants
} from '../styles/DesignSystem';

export default function EnhancedHomePage() {
  const navigate = useNavigate();
  const [searchData, setSearchData] = useState({
    from: '',
    to: '',
    date: '',
    passengers: 1
  });
  const [popularRoutes, setPopularRoutes] = useState([]);
  const [featuredBuses, setFeaturedBuses] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [liveStats, setLiveStats] = useState({
    activeBuses: 0,
    happyCustomers: 0,
    routesCovered: 0,
    onTimePerformance: 0
  });

  useEffect(() => {
    // Initialize real-time service
    realTimeService.connect();
    
    // Load initial data
    loadPopularRoutes();
    loadFeaturedBuses();
    loadLiveStats();
    
    // Subscribe to real-time updates
    realTimeService.subscribe('stats-update', updateLiveStats);
    
    return () => {
      realTimeService.disconnect();
    };
  }, []);

  const loadPopularRoutes = async () => {
    const routes = [
      { from: 'Mumbai', to: 'Pune', price: 450, bookings: 1250, rating: 4.5 },
      { from: 'Delhi', to: 'Jaipur', price: 650, bookings: 980, rating: 4.3 },
      { from: 'Bangalore', to: 'Chennai', price: 750, bookings: 890, rating: 4.6 },
      { from: 'Kolkata', to: 'Bhubaneswar', price: 550, bookings: 720, rating: 4.4 },
    ];
    setPopularRoutes(routes);
  };

  const loadFeaturedBuses = async () => {
    const buses = [
      {
        id: 1,
        name: 'Luxury Express',
        type: 'Premium',
        amenities: ['WiFi', 'AC', 'Charging', 'Entertainment'],
        rating: 4.8,
        price: 1200,
        image: 'https://images.unsplash.com/photo-1544620347-c7fd4bdc15c3?w=400'
      },
      {
        id: 2,
        name: 'Comfort Travels',
        type: 'Standard',
        amenities: ['AC', 'Charging'],
        rating: 4.5,
        price: 800,
        image: 'https://images.unsplash.com/photo-1570125909517-53cb28c4a35c?w=400'
      },
      {
        id: 3,
        name: 'Sleeper Pro',
        type: 'Sleeper',
        amenities: ['WiFi', 'AC', 'Bed', 'Blanket'],
        rating: 4.7,
        price: 1500,
        image: 'https://images.unsplash.com/photo-1468657985963-a6a0a2b0fd2e?w=400'
      }
    ];
    setFeaturedBuses(buses);
  };

  const loadLiveStats = () => {
    setLiveStats({
      activeBuses: 1250,
      happyCustomers: 50000,
      routesCovered: 250,
      onTimePerformance: 94
    });
  };

  const updateLiveStats = (newStats) => {
    setLiveStats(prev => ({ ...prev, ...newStats }));
  };

  const handleSearch = async () => {
    if (!searchData.from || !searchData.to || !searchData.date) {
      alert('Please fill all search fields');
      return;
    }

    setIsLoading(true);
    
    // Simulate search delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsLoading(false);
    navigate('/search-bus', { state: searchData });
  };

  const handleQuickSearch = (from, to) => {
    setSearchData(prev => ({
      ...prev,
      from,
      to,
      date: new Date().toISOString().split('T')[0]
    }));
  };

  const amenities = [
    { icon: Wifi, label: 'Free WiFi', color: 'blue' },
    { icon: Coffee, label: 'Refreshments', color: 'green' },
    { icon: Tv, label: 'Entertainment', color: 'purple' },
    { icon: Shield, label: 'Safety First', color: 'red' },
    { icon: Zap, label: 'Fast Booking', color: 'yellow' },
    { icon: Headphones, label: '24/7 Support', color: 'indigo' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-purple-600/10" />
        <Container className="relative py-20">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUpVariants}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Your Journey Begins with
              <GradientText> BusHub</GradientText>
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Experience seamless bus travel with real-time tracking, comfortable seats, and unbeatable prices
            </p>
            
            {/* Enhanced Search Bar */}
            <Card className="p-6 max-w-4xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <Input
                    placeholder="From City"
                    value={searchData.from}
                    onChange={(e) => setSearchData({...searchData, from: e.target.value})}
                    className="pl-10"
                  />
                </div>
                
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <Input
                    placeholder="To City"
                    value={searchData.to}
                    onChange={(e) => setSearchData({...searchData, to: e.target.value})}
                    className="pl-10"
                  />
                </div>
                
                <div className="relative">
                  <Calendar className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <Input
                    type="date"
                    value={searchData.date}
                    onChange={(e) => setSearchData({...searchData, date: e.target.value})}
                    className="pl-10"
                  />
                </div>
                
                <Button
                  onClick={handleSearch}
                  disabled={isLoading}
                  className="relative overflow-hidden group"
                >
                  {isLoading ? (
                    <LoadingSpinner size="20px" />
                  ) : (
                    <>
                      <Search className="w-5 h-5 mr-2" />
                      Search Buses
                      <div className="absolute inset-0 bg-white/20 transform translate-x-full group-hover:translate-x-0 transition-transform" />
                    </>
                  )}
                </Button>
              </div>
              
              {/* Quick Search Options */}
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="text-sm text-gray-500">Popular routes:</span>
                {popularRoutes.slice(0, 3).map((route, index) => (
                  <button
                    key={index}
                    onClick={() => handleQuickSearch(route.from, route.to)}
                    className="text-sm px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
                  >
                    {route.from} → {route.to}
                  </button>
                ))}
              </div>
            </Card>
          </motion.div>
        </Container>
      </section>

      {/* Live Stats Section */}
      <section className="py-16 bg-white">
        <Container>
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUpVariants}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">Real-Time Statistics</h2>
            <p className="text-gray-600">Join thousands of satisfied travelers</p>
          </motion.div>
          
          <ResponsiveGrid>
            {[
              { icon: Bus, label: 'Active Buses', value: liveStats.activeBuses.toLocaleString(), color: 'blue' },
              { icon: Users, label: 'Happy Customers', value: (liveStats.happyCustomers / 1000).toFixed(0) + 'K+', color: 'green' },
              { icon: MapPin, label: 'Routes Covered', value: liveStats.routesCovered + '+', color: 'purple' },
              { icon: TrendingUp, label: 'On-Time Performance', value: liveStats.onTimePerformance + '%', color: 'orange' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial="hidden"
                animate="visible"
                variants={scaleInVariants}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-6 text-center hover:shadow-xl transition-shadow">
                  <div className={`w-12 h-12 bg-${stat.color}-100 rounded-lg flex items-center justify-center mx-auto mb-4`}>
                    <stat.icon className={`w-6 h-6 text-${stat.color}-600`} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{stat.value}</h3>
                  <p className="text-gray-600">{stat.label}</p>
                </Card>
              </motion.div>
            ))}
          </ResponsiveGrid>
        </Container>
      </section>

      {/* Featured Buses */}
      <section className="py-16 bg-gray-50">
        <Container>
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUpVariants}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">Featured Bus Services</h2>
            <p className="text-gray-600">Travel in comfort with our premium partners</p>
          </motion.div>
          
          <ResponsiveGrid>
            {featuredBuses.map((bus, index) => (
              <motion.div
                key={bus.id}
                initial="hidden"
                animate="visible"
                variants={scaleInVariants}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="overflow-hidden hover:shadow-2xl transition-all duration-300 group">
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={bus.image} 
                      alt={bus.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <Badge variant="info" className="absolute top-4 left-4">
                      {bus.type}
                    </Badge>
                    <div className="absolute top-4 right-4 flex items-center space-x-1 bg-white/90 backdrop-blur px-2 py-1 rounded-full">
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      <span className="text-sm font-medium">{bus.rating}</span>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2">{bus.name}</h3>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {bus.amenities.map((amenity, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {amenity}
                        </Badge>
                      ))}
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-500">Starting from</p>
                        <p className="text-2xl font-bold text-blue-600">₹{bus.price}</p>
                      </div>
                      <Button size="sm" onClick={() => navigate('/search-bus')}>
                        Book Now
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </ResponsiveGrid>
        </Container>
      </section>

      {/* Amenities Section */}
      <section className="py-16 bg-white">
        <Container>
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUpVariants}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">Why Choose BusHub?</h2>
            <p className="text-gray-600">We make your journey comfortable and memorable</p>
          </motion.div>
          
          <ResponsiveGrid>
            {amenities.map((amenity, index) => (
              <motion.div
                key={index}
                initial="hidden"
                animate="visible"
                variants={scaleInVariants}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 hover:scale-110 transition-transform">
                  <amenity.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{amenity.label}</h3>
                <p className="text-gray-600 text-sm">Experience the best in class service</p>
              </motion.div>
            ))}
          </ResponsiveGrid>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <Container className="text-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUpVariants}
          >
            <h2 className="text-4xl font-bold mb-4">Ready to Start Your Journey?</h2>
            <p className="text-xl mb-8 text-blue-100">
              Join 50,000+ satisfied travelers who trust BusHub
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                variant="outline" 
                size="lg"
                onClick={() => navigate('/search-bus')}
                className="bg-white text-blue-600 hover:bg-gray-50"
              >
                Search Buses Now
              </Button>
              <Button 
                size="lg"
                onClick={() => navigate('/register')}
                className="bg-white/20 backdrop-blur border-white text-white hover:bg-white/30"
              >
                Sign Up for Deals
              </Button>
            </div>
          </motion.div>
        </Container>
      </section>
    </div>
  );
}
