import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Users,
  Wifi,
  Shield,
  Coffee,
  Tv,
  Zap,
  ChevronLeft,
  ChevronRight,
  Info,
  X,
  Check
} from 'lucide-react';
import realTimeService from '../services/realTimeService';
import {
  Container,
  Button,
  Card,
  Badge,
  LoadingSpinner,
  fadeInUpVariants,
  scaleInVariants
} from '../styles/DesignSystem';

export default function AdvancedSeatSelection() {
  const navigate = useNavigate();
  const location = useLocation();
  const { selectedBus, from, to, date } = location.state || {};
  
  const [seats, setSeats] = useState([]);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentDeck, setCurrentDeck] = useState('lower');
  const [seatLegend] = useState([
    { type: 'available', color: 'bg-green-100 border-green-300 text-green-700', label: 'Available' },
    { type: 'selected', color: 'bg-blue-100 border-blue-300 text-blue-700', label: 'Selected' },
    { type: 'occupied', color: 'bg-red-100 border-red-300 text-red-700', label: 'Occupied' },
    { type: 'ladies', color: 'bg-pink-100 border-pink-300 text-pink-700', label: 'Ladies Seat' },
    { type: 'senior', color: 'bg-purple-100 border-purple-300 text-purple-700', label: 'Senior Citizen' }
  ]);

  const updateSeatStatus = (data) => {
    setSeats(prev => ({
      ...prev,
      [data.deck]: prev[data.deck].map(seat =>
        seat.id === data.seatId 
          ? { ...seat, status: data.status }
          : seat
      )
    }));
  };

  const generateSeatLayout = useCallback(() => {
    const layout = {
      lower: [],
      upper: []
    };
    
    // Generate lower deck seats (2x3 arrangement)
    for (let row = 1; row <= 10; row++) {
      for (let col = 1; col <= 4; col++) {
        const seatNumber = `L${row}${col === 1 ? 'A' : col === 2 ? 'B' : col === 3 ? 'C' : 'D'}`;
        const isOccupied = Math.random() > 0.7;
        const isLadies = row <= 2 && col <= 2;
        const isSenior = row >= 8 && col >= 3;
        
        layout.lower.push({
          id: seatNumber,
          row,
          col,
          deck: 'lower',
          status: isOccupied ? 'occupied' : (isLadies ? 'ladies' : isSenior ? 'senior' : 'available'),
          price: selectedBus?.price || 1200,
          type: col <= 2 ? 'window' : 'aisle'
        });
      }
    }
    
    // Generate upper deck seats (2x2 arrangement)
    for (let row = 1; row <= 8; row++) {
      for (let col = 1; col <= 4; col++) {
        const seatNumber = `U${row}${col === 1 ? 'A' : col === 2 ? 'B' : col === 3 ? 'C' : 'D'}`;
        const isOccupied = Math.random() > 0.6;
        
        layout.upper.push({
          id: seatNumber,
          row,
          col,
          deck: 'upper',
          status: isOccupied ? 'occupied' : 'available',
          price: (selectedBus?.price || 1200) + 200, // Upper deck costs more
          type: col <= 2 ? 'window' : 'aisle'
        });
      }
    }
    
    return layout;
  }, [selectedBus?.price]);

  const loadSeatLayout = useCallback(async () => {
    setIsLoading(true);
    
    // Simulate loading seat layout
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const seatLayout = generateSeatLayout();
    setSeats(seatLayout);
    setIsLoading(false);
  }, [generateSeatLayout]);

  useEffect(() => {
    if (!selectedBus) {
      navigate('/search-bus');
      return;
    }

    loadSeatLayout();
    
    // Subscribe to real-time seat updates
    realTimeService.subscribe('seat-availability', updateSeatStatus);
    
    return () => {
      realTimeService.unsubscribe('seat-availability', updateSeatStatus);
    };
  }, [selectedBus, navigate, loadSeatLayout]);

  const handleSeatClick = (seat) => {
    if (seat.status === 'occupied') return;
    
    setSeats(prev => ({
      ...prev,
      [seat.deck]: prev[seat.deck].map(s =>
        s.id === seat.id 
          ? { 
              ...s, 
              status: s.status === 'selected' ? 'available' : 'selected'
            }
          : s
      )
    }));
    
    setSelectedSeats(prev => {
      const isSelected = prev.some(s => s.id === seat.id);
      if (isSelected) {
        return prev.filter(s => s.id !== seat.id);
      } else {
        return [...prev, seat];
      }
    });
  };

  const getSeatColor = (seat) => {
    const isSelected = selectedSeats.some(s => s.id === seat.id);
    if (isSelected) return 'bg-blue-100 border-blue-300 text-blue-700';
    
    switch (seat.status) {
      case 'occupied': return 'bg-red-100 border-red-300 text-red-700 cursor-not-allowed';
      case 'ladies': return 'bg-pink-100 border-pink-300 text-pink-700';
      case 'senior': return 'bg-purple-100 border-purple-300 text-purple-700';
      default: return 'bg-green-100 border-green-300 text-green-700 hover:bg-green-200 cursor-pointer';
    }
  };

  const calculateTotalPrice = () => {
    return selectedSeats.reduce((total, seat) => total + seat.price, 0);
  };

  const handleProceedToPassenger = () => {
    if (selectedSeats.length === 0) {
      alert('Please select at least one seat');
      return;
    }
    
    navigate('/passenger-info', {
      state: {
        from,
        to,
        date,
        selectedBus,
        selectedSeats,
        totalPrice: calculateTotalPrice()
      }
    });
  };

  const amenities = [
    { icon: Wifi, label: 'Free WiFi', available: true },
    { icon: Shield, label: 'Safety Belt', available: true },
    { icon: Coffee, label: 'Refreshments', available: true },
    { icon: Tv, label: 'Entertainment', available: selectedBus?.amenities?.includes('Entertainment') },
    { icon: Zap, label: 'Charging Port', available: true },
    { icon: Users, label: 'Reading Light', available: true }
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <LoadingSpinner size="50px" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-16 z-40">
        <Container className="py-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">{selectedBus?.name}</h2>
              <p className="text-gray-600">{from} → {to} • {date}</p>
            </div>
            
            <div className="flex items-center space-x-6">
              <div className="text-right">
                <p className="text-sm text-gray-500">Selected Seats</p>
                <p className="text-xl font-bold text-blue-600">{selectedSeats.length}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-500">Total Price</p>
                <p className="text-xl font-bold text-green-600">₹{calculateTotalPrice()}</p>
              </div>
              <Button
                onClick={handleProceedToPassenger}
                disabled={selectedSeats.length === 0}
                className="relative overflow-hidden group"
              >
                Continue
                <div className="absolute inset-0 bg-white/20 transform translate-x-full group-hover:translate-x-0 transition-transform" />
              </Button>
            </div>
          </div>
        </Container>
      </div>

      <Container className="py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Seat Selection Area */}
          <div className="lg:col-span-2">
            <Card className="p-6">
              {/* Deck Selector */}
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold">Select Your Seats</h3>
                <div className="flex items-center space-x-2">
                  <Button
                    variant={currentDeck === 'lower' ? 'primary' : 'outline'}
                    size="sm"
                    onClick={() => setCurrentDeck('lower')}
                  >
                    Lower Deck
                  </Button>
                  <Button
                    variant={currentDeck === 'upper' ? 'primary' : 'outline'}
                    size="sm"
                    onClick={() => setCurrentDeck('upper')}
                  >
                    Upper Deck (+₹200)
                  </Button>
                </div>
              </div>

              {/* Seat Legend */}
              <div className="flex flex-wrap gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
                {seatLegend.map((item) => (
                  <div key={item.type} className="flex items-center space-x-2">
                    <div className={`w-6 h-6 border-2 rounded ${item.color}`}></div>
                    <span className="text-sm text-gray-600">{item.label}</span>
                  </div>
                ))}
              </div>

              {/* Bus Layout */}
              <div className="relative">
                {/* Front Indicator */}
                <div className="text-center mb-4">
                  <div className="inline-flex items-center space-x-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full">
                    <ChevronRight className="w-4 h-4" />
                    <span className="font-medium">Front</span>
                  </div>
                </div>

                {/* Seats Grid */}
                <div className="space-y-2">
                  {seats[currentDeck]?.map((seat) => (
                    <motion.div
                      key={seat.id}
                      initial="hidden"
                      animate="visible"
                      variants={scaleInVariants}
                      className="flex items-center justify-center space-x-4"
                    >
                      <div className="w-8 text-center text-sm text-gray-500 font-medium">
                        {seat.row}
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        {/* Left side seats */}
                        <button
                          onClick={() => handleSeatClick(seat)}
                          disabled={seat.status === 'occupied'}
                          className={`w-10 h-10 border-2 rounded-lg flex items-center justify-center text-xs font-medium transition-all ${getSeatColor(seat)}`}
                        >
                          {seat.id.slice(-2)}
                        </button>
                        
                        {seat.col === 2 && (
                          <div className="w-8 h-10 flex items-center justify-center">
                            <div className="w-6 h-6 bg-gray-300 rounded-full"></div>
                          </div>
                        )}
                        
                        {/* Right side seats */}
                        {seat.col === 3 && (
                          <button
                            onClick={() => handleSeatClick(seat)}
                            disabled={seat.status === 'occupied'}
                            className={`w-10 h-10 border-2 rounded-lg flex items-center justify-center text-xs font-medium transition-all ${getSeatColor(seat)}`}
                          >
                            {seat.id.slice(-2)}
                          </button>
                        )}
                        {seat.col === 4 && (
                          <button
                            onClick={() => handleSeatClick(seat)}
                            disabled={seat.status === 'occupied'}
                            className={`w-10 h-10 border-2 rounded-lg flex items-center justify-center text-xs font-medium transition-all ${getSeatColor(seat)}`}
                          >
                            {seat.id.slice(-2)}
                          </button>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Back Indicator */}
                <div className="text-center mt-6">
                  <div className="inline-flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-full">
                    <ChevronLeft className="w-4 h-4" />
                    <span className="font-medium">Back</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Selected Seats */}
            <Card className="p-6">
              <h3 className="text-lg font-bold mb-4">Selected Seats</h3>
              <AnimatePresence>
                {selectedSeats.length === 0 ? (
                  <p className="text-gray-500 text-center py-4">No seats selected</p>
                ) : (
                  <div className="space-y-2">
                    {selectedSeats.map((seat) => (
                      <motion.div
                        key={seat.id}
                        initial="hidden"
                        animate="visible"
                        variants={scaleInVariants}
                        exit="hidden"
                        className="flex items-center justify-between p-3 bg-blue-50 rounded-lg"
                      >
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-blue-100 border-2 border-blue-300 rounded-lg flex items-center justify-center text-xs font-medium text-blue-700">
                            {seat.id.slice(-2)}
                          </div>
                          <div>
                            <p className="font-medium">Seat {seat.id}</p>
                            <p className="text-sm text-gray-500">{seat.deck} deck • {seat.type} seat</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-blue-600">₹{seat.price}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </AnimatePresence>
            </Card>

            {/* Bus Amenities */}
            <Card className="p-6">
              <h3 className="text-lg font-bold mb-4">Bus Amenities</h3>
              <div className="grid grid-cols-2 gap-3">
                {amenities.map((amenity, index) => {
                  const Icon = amenity.icon;
                  return (
                    <div
                      key={index}
                      className={`flex items-center space-x-2 p-2 rounded-lg ${
                        amenity.available ? 'bg-green-50' : 'bg-gray-50'
                      }`}
                    >
                      <Icon className={`w-4 h-4 ${
                        amenity.available ? 'text-green-600' : 'text-gray-400'
                      }`} />
                      <span className={`text-sm ${
                        amenity.available ? 'text-green-700' : 'text-gray-500'
                      }`}>
                        {amenity.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </Card>

            {/* Price Summary */}
            <Card className="p-6">
              <h3 className="text-lg font-bold mb-4">Price Summary</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Base Price ({selectedSeats.length} seats)</span>
                  <span className="font-medium">₹{calculateTotalPrice()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Taxes & Fees</span>
                  <span className="font-medium">₹{Math.floor(calculateTotalPrice() * 0.18)}</span>
                </div>
                <div className="border-t pt-3">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold">Total Amount</span>
                    <span className="text-xl font-bold text-green-600">
                      ₹{Math.floor(calculateTotalPrice() * 1.18)}
                    </span>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </Container>
    </div>
  );
}
