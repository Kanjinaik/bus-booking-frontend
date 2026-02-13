import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { Bus, Wifi, Shield, Tv, Users, ArrowLeft, ArrowRight, Coffee, Calendar, Clock, Star } from 'lucide-react';
import { Container, Card, Button, Input, Badge } from '../styles/DesignSystem';
import '../styles/InnovativeSeatSelection.css';

export default function InnovativeSeatSelection() {
  const navigate = useNavigate();
  const location = useLocation();
  const { selectedBus, from, to, date } = location.state || {};
  
  const [seats, setSeats] = useState([]);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [activeDeck, setActiveDeck] = useState('lower');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading and generate seats
    setTimeout(() => {
      const generatedSeats = generateSeatLayout();
      setSeats(generatedSeats);
      setIsLoading(false);
    }, 1000);
  }, []);

  const generateSeatLayout = useCallback(() => {
    const layout = { lower: [], upper: [] };
    
    // Generate lower deck seats
    for (let row = 1; row <= 10; row++) {
      for (let col = 1; col <= 4; col++) {
        const seatNumber = `L${row}${col === 1 ? 'A' : col === 2 ? 'B' : col === 3 ? 'C' : 'D'}`;
        const isOccupied = Math.random() > 0.7;
        const isLadies = row <= 2 && col <= 2;
        const isSenior = row >= 8 && col >= 3;
        const isVip = row === 1 && col <= 2;
        
        let status = 'available';
        let price = selectedBus?.price || 1200;
        
        if (isOccupied) {
          status = 'occupied';
        } else if (isLadies) {
          status = 'ladies';
          price = price * 0.9; // 10% discount for ladies
        } else if (isSenior) {
          status = 'senior';
          price = price * 0.8; // 20% discount for senior
        } else if (isVip) {
          status = 'vip';
          price = price * 1.5; // 50% premium for VIP
        }
        
        layout.lower.push({
          id: seatNumber,
          row,
          col,
          deck: 'lower',
          status,
          price: Math.round(price),
          type: col <= 2 ? 'window' : 'aisle',
          features: isVip ? ['WiFi', 'Entertainment', 'Snacks'] : ['AC']
        });
      }
    }
    
    // Generate upper deck seats
    for (let row = 1; row <= 8; row++) {
      for (let col = 1; col <= 4; col++) {
        const seatNumber = `U${row}${col === 1 ? 'A' : col === 2 ? 'B' : col === 3 ? 'C' : 'D'}`;
        const isOccupied = Math.random() > 0.6;
        const isVip = row <= 2 && col <= 2;
        
        let status = 'available';
        let price = selectedBus?.price || 1200;
        
        if (isOccupied) {
          status = 'occupied';
        } else if (isVip) {
          status = 'vip';
          price = price * 1.3; // 30% premium for upper deck VIP
        } else {
          price = price * 1.1; // 10% premium for upper deck
        }
        
        layout.upper.push({
          id: seatNumber,
          row,
          col,
          deck: 'upper',
          status,
          price: Math.round(price),
          type: col <= 2 ? 'window' : 'aisle',
          features: ['AC', 'WiFi']
        });
      }
    }
    
    return layout;
  }, [selectedBus?.price]);

  const handleSeatClick = (seat) => {
    if (seat.status === 'occupied') return;
    
    setSelectedSeats(prev => {
      const isSelected = prev.some(s => s.id === seat.id);
      if (isSelected) {
        return prev.filter(s => s.id !== seat.id);
      } else {
        return [...prev, seat];
      }
    });
  };

  const calculateTotalPrice = () => {
    return selectedSeats.reduce((total, seat) => total + seat.price, 0);
  };

  const handleProceedToPassenger = () => {
    if (selectedSeats.length === 0) {
      alert('Please select at least one seat');
      return;
    }
    
    // Navigate to passenger details page with selected bus and seats
    navigate('/passenger-details', {
      state: {
        selectedBus,
        selectedSeats,
        from,
        to,
        date
      }
    });
  };

  const handleBackToSearch = () => {
    navigate('/search-bus');
  };

  const currentDeckSeats = seats[activeDeck] || [];

  if (isLoading) {
    return (
      <div className="seat-selection-page">
        <div className="seat-selection-container">
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
            <p className="text-white mt-4">Loading seats...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="seat-selection-page">
      <div className="seat-selection-container">
        {/* Bus Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bus-header"
        >
          <div className="bus-title">
            <div className="bus-info">
              <div className="bus-logo">
                <Bus />
              </div>
              <div className="bus-details">
                <h1>{selectedBus?.name || 'Luxury Express'}</h1>
                <p>{selectedBus?.type || 'AC Sleeper'}</p>
              </div>
            </div>
            <div className="bus-route">
              <span>{from}</span>
              <div className="route-arrow"></div>
              <span>{to}</span>
            </div>
          </div>
          
          <div className="bus-meta">
            <div className="meta-item">
              <div className="meta-icon">
                <Calendar />
              </div>
              <div className="meta-text">
                <span className="meta-label">Date</span>
                <span className="meta-value">{date}</span>
              </div>
            </div>
            <div className="meta-item">
              <div className="meta-icon">
                <Clock />
              </div>
              <div className="meta-text">
                <span className="meta-label">Duration</span>
                <span className="meta-value">{selectedBus?.duration || '8h 30m'}</span>
              </div>
            </div>
            <div className="meta-item">
              <div className="meta-icon">
                <Star />
              </div>
              <div className="meta-text">
                <span className="meta-label">Rating</span>
                <span className="meta-value">{selectedBus?.rating || '4.5'}</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Deck Selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="deck-selector"
        >
          <button
            className={`deck-tab ${activeDeck === 'lower' ? 'active' : ''}`}
            onClick={() => setActiveDeck('lower')}
          >
            Lower Deck
          </button>
          <button
            className={`deck-tab ${activeDeck === 'upper' ? 'active' : ''}`}
            onClick={() => setActiveDeck('upper')}
          >
            Upper Deck
          </button>
        </motion.div>

        {/* Bus Interior */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bus-interior"
        >
          {/* Stage Area */}
          <div className="stage-area">
            <div className="stage-label">Driver Cabin</div>
          </div>

          {/* Seats Container */}
          <div className="seats-container">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeDeck}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="seats-grid"
              >
                {currentDeckSeats.map((seat) => (
                  <motion.button
                    key={seat.id}
                    whileHover={{ scale: seat.status !== 'occupied' ? 1.05 : 1 }}
                    whileTap={{ scale: seat.status !== 'occupied' ? 0.95 : 1 }}
                    className={`seat ${seat.status} ${selectedSeats.some(s => s.id === seat.id) ? 'selected' : ''}`}
                    onClick={() => handleSeatClick(seat)}
                    disabled={seat.status === 'occupied'}
                  >
                    <span className="seat-number">{seat.id}</span>
                  </motion.button>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Seat Legend */}
          <div className="seat-legend">
            <div className="legend-item">
              <div className="legend-seat available"></div>
              <span className="legend-label">Available</span>
            </div>
            <div className="legend-item">
              <div className="legend-seat selected"></div>
              <span className="legend-label">Selected</span>
            </div>
            <div className="legend-item">
              <div className="legend-seat occupied"></div>
              <span className="legend-label">Occupied</span>
            </div>
            <div className="legend-item">
              <div className="legend-seat ladies"></div>
              <span className="legend-label">Ladies</span>
            </div>
            <div className="legend-item">
              <div className="legend-seat senior"></div>
              <span className="legend-label">Senior</span>
            </div>
            <div className="legend-item">
              <div className="legend-seat vip"></div>
              <span className="legend-label">VIP</span>
            </div>
          </div>
        </motion.div>

        {/* Booking Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="booking-summary"
        >
          <h3 className="summary-title">Booking Summary</h3>
          
          <div className="selected-seats">
            <div className="seats-list">
              <AnimatePresence>
                {selectedSeats.map((seat, index) => (
                  <motion.div
                    key={seat.id}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="seat-badge"
                  >
                    {seat.id}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
            <div className="seat-price">
              {selectedSeats.length > 0 && (
                <span>{selectedSeats.length} seat(s) selected</span>
              )}
            </div>
          </div>

          <div className="price-breakdown">
            {selectedSeats.map((seat, index) => (
              <div key={seat.id} className="price-row">
                <span className="price-label">Seat {seat.id}</span>
                <span className="price-value">₹{seat.price}</span>
              </div>
            ))}
          </div>

          <div className="total-price">
            <span className="total-label">Total Amount</span>
            <span className="total-value">₹{calculateTotalPrice()}</span>
          </div>

          <div className="action-buttons">
            <button
              onClick={handleProceedToPassenger}
              disabled={selectedSeats.length === 0}
              className="proceed-btn"
            >
              {selectedSeats.length === 0 ? 'Select Seats' : 'Proceed to Passenger Details'}
              {selectedSeats.length > 0 && <ArrowRight />}
            </button>
            
            <button
              onClick={handleBackToSearch}
              className="back-btn"
            >
              <ArrowLeft />
              Back to Search
            </button>
          </div>

          {/* Amenities */}
          <div className="amenities">
            <h4 className="amenities-title">Bus Amenities</h4>
            <div className="amenities-list">
              <div className="amenity">
                <Wifi />
                <span>Free WiFi</span>
              </div>
              <div className="amenity">
                <Shield />
                <span>Air Conditioning</span>
              </div>
              <div className="amenity">
                <Tv />
                <span>Entertainment</span>
              </div>
              <div className="amenity">
                <Coffee />
                <span>Snacks</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
