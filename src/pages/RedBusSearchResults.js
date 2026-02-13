import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Bus,
  MapPin,
  Clock,
  Star,
  Users,
  Wifi,
  Coffee,
  Tv,
  Zap,
  Shield,
  Filter,
  Search,
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Calendar,
  IndianRupee,
  Award,
  TrendingUp,
  Info,
  X
} from 'lucide-react';
import { Container, Card, Button, Badge, LoadingSpinner } from '../styles/DesignSystem';
import '../styles/InnovativeSearchResults.css';

export default function RedBusSearchResults() {
  const navigate = useNavigate();
  const location = useLocation();
  const { from, to, date } = location.state || {};
  
  const [buses, setBuses] = useState([]);
  const [filteredBuses, setFilteredBuses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState('recommended');
  const [filters, setFilters] = useState({
    busType: [],
    departureTime: [],
    amenities: [],
    priceRange: [0, 5000],
    rating: 0
  });

  const [expandedBus, setExpandedBus] = useState(null);

  useEffect(() => {
    if (!from || !to || !date) {
      navigate('/');
      return;
    }

    // Simulate API call to fetch buses
    setTimeout(() => {
      const mockBuses = generateMockBuses();
      setBuses(mockBuses);
      setFilteredBuses(mockBuses);
      setIsLoading(false);
    }, 1500);
  }, [from, to, date, navigate]);

  const generateMockBuses = () => {
    const busTypes = ['AC Sleeper', 'AC Seater', 'Non-AC Seater', 'Volvo Multi-Axle', 'Mercedes Multi-Axle', 'Scania Multi-Axle'];
    const operators = ['VRL Travels', 'SRS Travels', 'Orange Travels', 'Kesineni Travels', 'Primo Services', 'National Travels'];
    
    return Array.from({ length: 20 }, (_, index) => ({
      id: `bus_${index + 1}`,
      name: operators[Math.floor(Math.random() * operators.length)],
      type: busTypes[Math.floor(Math.random() * busTypes.length)],
      departure: `${6 + Math.floor(Math.random() * 18)}:${Math.random() > 0.5 ? '00' : '30'}`,
      arrival: `${14 + Math.floor(Math.random() * 12)}:${Math.random() > 0.5 ? '00' : '30'}`,
      duration: `${4 + Math.floor(Math.random() * 8)}h ${Math.floor(Math.random() * 60)}m`,
      price: 300 + Math.floor(Math.random() * 2000),
      rating: 3.5 + Math.random() * 1.5,
      totalSeats: 45,
      availableSeats: Math.floor(Math.random() * 45),
      amenities: generateRandomAmenities(),
      cancellation: Math.random() > 0.5,
      liveTracking: Math.random() > 0.3,
      isPrimo: Math.random() > 0.7,
      images: [
        `https://images.unsplash.com/photo-1570126477013-446e18e3c5b3?w=400&h=300&fit=crop`,
        `https://images.unsplash.com/photo-1542319971-9d9f4d5d6e3c?w=400&h=300&fit=crop`
      ]
    }));
  };

  const generateRandomAmenities = () => {
    const allAmenities = ['WiFi', 'Charging Point', 'Reading Light', 'Blanket', 'Water Bottle', 'Snacks', 'Entertainment', 'Toilet', 'CCTV', 'Emergency Exit'];
    const count = 4 + Math.floor(Math.random() * 6);
    return allAmenities.sort(() => 0.5 - Math.random()).slice(0, count);
  };

  const applyFilters = () => {
    let filtered = [...buses];

    // Apply bus type filter
    if (filters.busType.length > 0) {
      filtered = filtered.filter(bus => filters.busType.includes(bus.type));
    }

    // Apply price range filter
    filtered = filtered.filter(bus => bus.price >= filters.priceRange[0] && bus.price <= filters.priceRange[1]);

    // Apply rating filter
    if (filters.rating > 0) {
      filtered = filtered.filter(bus => bus.rating >= filters.rating);
    }

    // Apply amenities filter
    if (filters.amenities.length > 0) {
      filtered = filtered.filter(bus => 
        filters.amenities.every(amenity => bus.amenities.includes(amenity))
      );
    }

    setFilteredBuses(filtered);
  };

  useEffect(() => {
    applyFilters();
  }, [filters, buses]);

  const sortBuses = (type) => {
    let sorted = [...filteredBuses];
    
    switch (type) {
      case 'price-low':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'departure-early':
        sorted.sort((a, b) => {
          const timeA = parseInt(a.departure.split(':')[0]);
          const timeB = parseInt(b.departure.split(':')[0]);
          return timeA - timeB;
        });
        break;
      case 'departure-late':
        sorted.sort((a, b) => {
          const timeA = parseInt(a.departure.split(':')[0]);
          const timeB = parseInt(b.departure.split(':')[0]);
          return timeB - timeA;
        });
        break;
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating);
        break;
      case 'recommended':
      default:
        // Keep original order or apply custom logic
        break;
    }
    
    setFilteredBuses(sorted);
    setSortBy(type);
  };

  const handleBusSelect = (bus) => {
    navigate('/select-seats', {
      state: {
        selectedBus: bus,
        from,
        to,
        date
      }
    });
  };

  const getDepartureTimeCategory = (time) => {
    const hour = parseInt(time.split(':')[0]);
    if (hour >= 6 && hour < 12) return 'morning';
    if (hour >= 12 && hour < 18) return 'afternoon';
    if (hour >= 18 && hour < 24) return 'evening';
    return 'night';
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <LoadingSpinner size="60px" />
          <p className="mt-4 text-gray-600">Searching for buses...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="innovative-search-results">
      {/* Header */}
      <header className="search-header">
        <div className="search-header-container">
          <div className="search-route-info">
            <button
              onClick={() => navigate('/')}
              className="back-btn"
            >
              <ArrowLeft />
            </button>
            <div className="route-details">
              <h1 className="route-title">{from} to {to}</h1>
              <p className="route-date">{date}</p>
            </div>
          </div>
          
          <div className="search-actions">
            <span className="buses-count">
              {filteredBuses.length} buses found
            </span>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="filter-btn"
            >
              <Filter />
              <span>Filters</span>
            </button>
          </div>
        </div>
      </header>

      <div className="search-content">
        {/* Filters Sidebar */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="filters-sidebar"
            >
              <div className="filters-card">
                <div className="filters-header">
                  <h3 className="filters-title">Filters</h3>
                  <button
                    onClick={() => setShowFilters(false)}
                    className="close-filters"
                  >
                    <X />
                  </button>
                </div>

                {/* Bus Type Filter */}
                <div className="filter-section">
                  <h4 className="filter-section-title">Bus Type</h4>
                  <div className="filter-options">
                    {['AC Sleeper', 'AC Seater', 'Non-AC Seater', 'Volvo Multi-Axle'].map(type => (
                      <div key={type} className="filter-option">
                        <input
                          type="checkbox"
                          checked={filters.busType.includes(type)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setFilters(prev => ({
                                ...prev,
                                busType: [...prev.busType, type]
                              }));
                            } else {
                              setFilters(prev => ({
                                ...prev,
                                busType: prev.busType.filter(t => t !== type)
                              }));
                            }
                          }}
                        />
                        <label>{type}</label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div className="filter-section">
                  <h4 className="filter-section-title">Price Range</h4>
                  <div className="price-range-container">
                    <input
                      type="range"
                      min="0"
                      max="5000"
                      value={filters.priceRange[1]}
                      onChange={(e) => setFilters(prev => ({
                        ...prev,
                        priceRange: [prev.priceRange[0], parseInt(e.target.value)]
                      }))}
                      className="price-range-slider"
                    />
                    <div className="price-range-display">
                      <span>₹{filters.priceRange[0]}</span>
                      <span>₹{filters.priceRange[1]}</span>
                    </div>
                  </div>
                </div>

                {/* Rating Filter */}
                <div className="filter-section">
                  <h4 className="filter-section-title">Minimum Rating</h4>
                  <div className="rating-buttons">
                    {[0, 3, 3.5, 4, 4.5].map(rating => (
                      <button
                        key={rating}
                        onClick={() => setFilters(prev => ({ ...prev, rating }))}
                        className={`rating-btn ${filters.rating === rating ? 'active' : ''}`}
                      >
                        {rating === 0 ? 'All' : `${rating}+`}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Amenities Filter */}
                <div className="filter-section">
                  <h4 className="filter-section-title">Amenities</h4>
                  <div className="filter-options">
                    {['WiFi', 'Charging Point', 'Blanket', 'Snacks', 'Entertainment'].map(amenity => (
                      <div key={amenity} className="filter-option">
                        <input
                          type="checkbox"
                          checked={filters.amenities.includes(amenity)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setFilters(prev => ({
                                ...prev,
                                amenities: [...prev.amenities, amenity]
                              }));
                            } else {
                              setFilters(prev => ({
                                ...prev,
                                amenities: prev.amenities.filter(a => a !== amenity)
                              }));
                            }
                          }}
                        />
                        <label>{amenity}</label>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => {
                    setFilters({
                      busType: [],
                      departureTime: [],
                      amenities: [],
                      priceRange: [0, 5000],
                      rating: 0
                    });
                  }}
                  className="clear-filters-btn"
                >
                  Clear Filters
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Content */}
        <div className="main-content">
          {/* Sort Options */}
          <div className="sort-container">
            <div className="sort-section">
              <span className="sort-label">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => sortBuses(e.target.value)}
                className="sort-select"
              >
                <option value="recommended">Recommended</option>
                <option value="price-low">Price (Low to High)</option>
                <option value="price-high">Price (High to Low)</option>
                <option value="departure-early">Departure (Early)</option>
                <option value="departure-late">Departure (Late)</option>
                <option value="rating">Rating</option>
              </select>
            </div>
            
            <div className="view-options">
              <span className="view-label">View:</span>
              <button className="view-btn active">List</button>
              <button className="view-btn">Map</button>
            </div>
          </div>

          {/* Bus Results */}
          <div className="bus-results">
            {filteredBuses.map((bus, index) => (
              <motion.div
                key={bus.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bus-card"
              >
                <div className="bus-header">
                  <div className="bus-info">
                    <div className="bus-badges">
                      {bus.isPrimo && (
                        <div className="primo-badge">Primo</div>
                      )}
                    </div>
                    <h3 className="bus-name">{bus.name}</h3>
                    <p className="bus-type">{bus.type}</p>
                  </div>
                </div>

                {/* Time Info */}
                <div className="bus-timing">
                  <div className="time-point">
                    <div className="departure-time">{bus.departure}</div>
                    <div className="location-name">{from}</div>
                  </div>
                  <div className="duration-info">
                    <div className="duration-arrow"></div>
                    <div className="duration-text">{bus.duration}</div>
                  </div>
                  <div className="time-point">
                    <div className="arrival-time">{bus.arrival}</div>
                    <div className="location-name">{to}</div>
                  </div>
                </div>

                {/* Rating and Features */}
                <div className="bus-features">
                  <div className="rating-section">
                    <div className="rating-stars">
                      <Star className="star-icon" />
                      <Star className="star-icon" />
                      <Star className="star-icon" />
                      <Star className="star-icon" />
                      <Star className="star-icon" />
                    </div>
                    <span className="rating-value">{bus.rating.toFixed(1)}</span>
                    <span className="rating-count">(324)</span>
                  </div>
                  
                  <div className="feature-badges">
                    {bus.cancellation && (
                      <div className="feature-badge">Free Cancellation</div>
                    )}
                    {bus.liveTracking && (
                      <div className="feature-badge">Live Tracking</div>
                    )}
                  </div>
                </div>

                {/* Amenities */}
                <div className="amenities-section">
                  <div className="amenities-list">
                    {bus.amenities.slice(0, 5).map((amenity, idx) => (
                      <span key={idx} className="amenity-tag">
                        {amenity}
                      </span>
                    ))}
                    {bus.amenities.length > 5 && (
                      <button
                        onClick={() => setExpandedBus(expandedBus === bus.id ? null : bus.id)}
                        className="show-more-amenities"
                      >
                        +{bus.amenities.length - 5} more
                      </button>
                    )}
                  </div>
                </div>

                {/* Expanded Amenities */}
                {expandedBus === bus.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="amenities-section"
                  >
                    <div className="amenities-list">
                      {bus.amenities.map((amenity, idx) => (
                        <span key={idx} className="amenity-tag">
                          {amenity}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Seat Info */}
                <div className="bus-footer">
                  <div className="seat-info">
                    <div className="seat-stat">
                      <span className="seat-label">Seats Available</span>
                      <span className="seat-value seats-available">{bus.availableSeats}/{bus.totalSeats}</span>
                    </div>
                    <div className="seat-stat">
                      <span className="seat-label">Fare</span>
                      <span className="seat-value fare-amount">₹{bus.price}</span>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => handleBusSelect(bus)}
                    disabled={bus.availableSeats === 0}
                    className="select-seats-btn"
                  >
                    {bus.availableSeats === 0 ? 'Sold Out' : 'Select Seats'}
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredBuses.length === 0 && (
            <div className="no-results">
              <div className="no-results-icon">
                <Bus />
              </div>
              <h3 className="no-results-title">No buses found</h3>
              <p className="no-results-message">Try adjusting your filters or search for different dates</p>
              <button onClick={() => navigate('/')} className="search-again-btn">
                Search Again
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
