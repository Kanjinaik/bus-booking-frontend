import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Search,
  Filter,
  Clock,
  MapPin,
  Star,
  Wifi,
  Shield,
  Coffee,
  Tv,
  Zap,
  Users,
  Calendar,
  ChevronDown,
  X,
  SlidersHorizontal
} from 'lucide-react';
import realTimeService from '../services/realTimeService';
import {
  Container,
  Button,
  Card,
  Input,
  Badge,
  GradientText,
  LoadingSpinner,
  fadeInUpVariants,
  scaleInVariants
} from '../styles/DesignSystem';

export default function AdvancedSearchPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchData, setSearchData] = useState({
    from: location.state?.from || '',
    to: location.state?.to || '',
    date: location.state?.date || new Date().toISOString().split('T')[0],
    passengers: location.state?.passengers || 1
  });
  const [filters, setFilters] = useState({
    busType: 'all',
    priceRange: [0, 5000],
    departureTime: 'all',
    amenities: [],
    rating: 0
  });
  const [showFilters, setShowFilters] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [sortBy, setSortBy] = useState('recommended');

  useEffect(() => {
    if (searchData.from && searchData.to && searchData.date) {
      performSearch();
    }
    
    // Subscribe to real-time seat updates
    realTimeService.subscribe('seat-availability', updateSeatAvailability);
    
    return () => {
      realTimeService.unsubscribe('seat-availability', updateSeatAvailability);
    };
  }, [searchData, filters, sortBy]);

  const performSearch = async () => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const mockResults = [
      {
        id: 1,
        name: 'Luxury Express',
        operator: 'Premium Travels',
        type: 'Volvo Multi-Axle',
        departure: '08:00 AM',
        arrival: '12:30 PM',
        duration: '4h 30m',
        from: searchData.from,
        to: searchData.to,
        price: 1200,
        originalPrice: 1500,
        rating: 4.8,
        reviews: 324,
        seatsAvailable: 12,
        totalSeats: 45,
        amenities: ['WiFi', 'AC', 'Charging', 'Entertainment', 'Blanket'],
        image: 'https://images.unsplash.com/photo-1544620347-c7fd4bdc15c3?w=400',
        liveTracking: true,
        onTime: true,
        discount: 20
      },
      {
        id: 2,
        name: 'Comfort Plus',
        operator: 'City Link',
        type: 'Scania AC',
        departure: '09:30 AM',
        arrival: '02:00 PM',
        duration: '4h 30m',
        from: searchData.from,
        to: searchData.to,
        price: 900,
        originalPrice: 900,
        rating: 4.5,
        reviews: 256,
        seatsAvailable: 8,
        totalSeats: 40,
        amenities: ['WiFi', 'AC', 'Charging'],
        image: 'https://images.unsplash.com/photo-1570125909517-53cb28c4a35c?w=400',
        liveTracking: true,
        onTime: true,
        discount: 0
      },
      {
        id: 3,
        name: 'Sleeper Pro',
        operator: 'Night Rider',
        type: 'Sleeper Coach',
        departure: '10:00 PM',
        arrival: '02:30 AM',
        duration: '4h 30m',
        from: searchData.from,
        to: searchData.to,
        price: 1500,
        originalPrice: 1800,
        rating: 4.7,
        reviews: 189,
        seatsAvailable: 5,
        totalSeats: 30,
        amenities: ['WiFi', 'AC', 'Bed', 'Blanket', 'Charging'],
        image: 'https://images.unsplash.com/photo-1468657985963-a6a0a2b0fd2e?w=400',
        liveTracking: true,
        onTime: false,
        discount: 17
      }
    ];
    
    // Apply filters
    let filteredResults = mockResults.filter(bus => {
      if (filters.busType !== 'all' && !bus.type.toLowerCase().includes(filters.busType)) {
        return false;
      }
      if (bus.price < filters.priceRange[0] || bus.price > filters.priceRange[1]) {
        return false;
      }
      if (filters.rating > 0 && bus.rating < filters.rating) {
        return false;
      }
      if (filters.amenities.length > 0) {
        const hasAllAmenities = filters.amenities.every(amenity => 
          bus.amenities.includes(amenity)
        );
        if (!hasAllAmenities) return false;
      }
      return true;
    });
    
    // Apply sorting
    switch (sortBy) {
      case 'price-low':
        filteredResults.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filteredResults.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filteredResults.sort((a, b) => b.rating - a.rating);
        break;
      case 'departure':
        filteredResults.sort((a, b) => a.departure.localeCompare(b.departure));
        break;
      default:
        // Recommended - sort by rating and price
        filteredResults.sort((a, b) => (b.rating * b.reviews) - (a.rating * a.reviews));
    }
    
    setSearchResults(filteredResults);
    setIsLoading(false);
  };

  const updateSeatAvailability = (data) => {
    setSearchResults(prev => 
      prev.map(bus => 
        bus.id === data.busId 
          ? { ...bus, seatsAvailable: data.availableSeats }
          : bus
      )
    );
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({
      busType: 'all',
      priceRange: [0, 5000],
      departureTime: 'all',
      amenities: [],
      rating: 0
    });
  };

  const handleBookNow = (bus) => {
    navigate('/select-seats', { 
      state: { 
        ...searchData, 
        selectedBus: bus 
      } 
    });
  };

  const amenityIcons = {
    'WiFi': Wifi,
    'AC': Shield,
    'Charging': Zap,
    'Entertainment': Tv,
    'Blanket': Coffee,
    'Bed': Users
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Search Header */}
      <div className="bg-white border-b sticky top-16 z-40">
        <Container className="py-4">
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
              onClick={performSearch}
              disabled={isLoading}
              className="relative overflow-hidden group"
            >
              {isLoading ? (
                <LoadingSpinner size="20px" />
              ) : (
                <>
                  <Search className="w-5 h-5 mr-2" />
                  Search Buses
                </>
              )}
            </Button>
          </div>
          
          {/* Filter and Sort Controls */}
          <div className="flex flex-wrap items-center justify-between mt-4 gap-4">
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center space-x-2"
              >
                <SlidersHorizontal className="w-4 h-4" />
                <span>Filters</span>
                {Object.values(filters).filter((v, i) => i !== 1 && v !== 'all' && v !== 0 && v.length > 0).length > 0 && (
                  <Badge variant="info" className="ml-2">
                    {Object.values(filters).filter((v, i) => i !== 1 && v !== 'all' && v !== 0 && v.length > 0).length}
                  </Badge>
                )}
              </Button>
              
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="recommended">Recommended</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Rating</option>
                <option value="departure">Departure Time</option>
              </select>
            </div>
            
            <div className="text-sm text-gray-600">
              {searchResults.length} buses found
            </div>
          </div>
        </Container>
      </div>

      {/* Filters Panel */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-white border-b overflow-hidden"
          >
            <Container className="py-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Bus Type Filter */}
                <div>
                  <h3 className="font-semibold mb-3">Bus Type</h3>
                  <div className="space-y-2">
                    {['all', 'ac', 'non-ac', 'sleeper', 'volvo'].map(type => (
                      <label key={type} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="radio"
                          name="busType"
                          value={type}
                          checked={filters.busType === type}
                          onChange={(e) => handleFilterChange('busType', e.target.value)}
                          className="text-blue-600"
                        />
                        <span className="capitalize">{type.replace('-', ' ')}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Price Range Filter */}
                <div>
                  <h3 className="font-semibold mb-3">Price Range</h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <Input
                        type="number"
                        placeholder="Min"
                        value={filters.priceRange[0]}
                        onChange={(e) => handleFilterChange('priceRange', [parseInt(e.target.value), filters.priceRange[1]])}
                      />
                      <span>-</span>
                      <Input
                        type="number"
                        placeholder="Max"
                        value={filters.priceRange[1]}
                        onChange={(e) => handleFilterChange('priceRange', [filters.priceRange[0], parseInt(e.target.value)])}
                      />
                    </div>
                  </div>
                </div>

                {/* Amenities Filter */}
                <div>
                  <h3 className="font-semibold mb-3">Amenities</h3>
                  <div className="space-y-2">
                    {['WiFi', 'AC', 'Charging', 'Entertainment', 'Blanket'].map(amenity => (
                      <label key={amenity} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={filters.amenities.includes(amenity)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              handleFilterChange('amenities', [...filters.amenities, amenity]);
                            } else {
                              handleFilterChange('amenities', filters.amenities.filter(a => a !== amenity));
                            }
                          }}
                          className="text-blue-600"
                        />
                        <span>{amenity}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex justify-end mt-6 space-x-3">
                <Button variant="outline" onClick={clearFilters}>
                  Clear Filters
                </Button>
                <Button onClick={() => setShowFilters(false)}>
                  Apply Filters
                </Button>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search Results */}
      <Container className="py-8">
        {isLoading ? (
          <div className="flex justify-center py-20">
            <LoadingSpinner size="50px" />
          </div>
        ) : searchResults.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No buses found</h3>
            <p className="text-gray-600 mb-4">Try adjusting your search or filters</p>
            <Button onClick={clearFilters}>Clear Filters</Button>
          </div>
        ) : (
          <div className="space-y-6">
            {searchResults.map((bus, index) => (
              <motion.div
                key={bus.id}
                initial="hidden"
                animate="visible"
                variants={scaleInVariants}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-6 hover:shadow-xl transition-all duration-300">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    {/* Bus Image */}
                    <div className="lg:col-span-3">
                      <div className="relative h-40 rounded-lg overflow-hidden">
                        <img 
                          src={bus.image} 
                          alt={bus.name}
                          className="w-full h-full object-cover"
                        />
                        {bus.discount > 0 && (
                          <Badge variant="error" className="absolute top-2 left-2">
                            {bus.discount}% OFF
                          </Badge>
                        )}
                        {bus.liveTracking && (
                          <Badge variant="success" className="absolute top-2 right-2">
                            Live Tracking
                          </Badge>
                        )}
                      </div>
                    </div>

                    {/* Bus Details */}
                    <div className="lg:col-span-6">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="text-xl font-bold text-gray-900">{bus.name}</h3>
                          <p className="text-gray-600">{bus.operator} • {bus.type}</p>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Star className="w-4 h-4 text-yellow-500 fill-current" />
                          <span className="font-medium">{bus.rating}</span>
                          <span className="text-gray-500">({bus.reviews})</span>
                        </div>
                      </div>

                      <div className="flex items-center space-x-6 mb-4">
                        <div className="flex items-center space-x-2">
                          <Clock className="w-4 h-4 text-gray-400" />
                          <div>
                            <p className="font-medium">{bus.departure}</p>
                            <p className="text-sm text-gray-500">{bus.from}</p>
                          </div>
                        </div>
                        <div className="flex-1">
                          <div className="relative">
                            <div className="h-0.5 bg-gray-300"></div>
                            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white px-2">
                              <span className="text-sm text-gray-600">{bus.duration}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="text-right">
                            <p className="font-medium">{bus.arrival}</p>
                            <p className="text-sm text-gray-500">{bus.to}</p>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {bus.amenities.map((amenity, idx) => {
                          const Icon = amenityIcons[amenity] || Wifi;
                          return (
                            <div key={idx} className="flex items-center space-x-1 px-2 py-1 bg-gray-100 rounded-lg">
                              <Icon className="w-3 h-3 text-gray-600" />
                              <span className="text-xs text-gray-600">{amenity}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Price and Booking */}
                    <div className="lg:col-span-3">
                      <div className="text-right h-full flex flex-col justify-between">
                        <div>
                          {bus.discount > 0 && (
                            <p className="text-sm text-gray-500 line-through">
                              ₹{bus.originalPrice}
                            </p>
                          )}
                          <p className="text-3xl font-bold text-blue-600">
                            ₹{bus.price}
                          </p>
                          <p className="text-sm text-gray-600 mb-3">
                            {bus.seatsAvailable} seats left
                          </p>
                        </div>
                        
                        <div className="space-y-2">
                          {bus.onTime && (
                            <Badge variant="success" className="w-full justify-center">
                              On-Time Performance
                            </Badge>
                          )}
                          <Button 
                            onClick={() => handleBookNow(bus)}
                            disabled={bus.seatsAvailable === 0}
                            className="w-full"
                          >
                            {bus.seatsAvailable === 0 ? 'Sold Out' : 'Book Now'}
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </Container>
    </div>
  );
}
