import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { Check, Download, Share2, Calendar, MapPin, Users, CreditCard, Bus, Star, Shield, Clock, Phone, Mail } from 'lucide-react';
import './BookingSuccessPage.css';

export default function BookingSuccessPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { bookingId, selectedBus, selectedSeats, totalPrice, paymentMethod, verifiedBooking } = location.state || {};
  const [showConfetti, setShowConfetti] = useState(true);
  const [rating, setRating] = useState(0);
  const [showRating, setShowRating] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [copiedId, setCopiedId] = useState(false);
  const [passengerDetails, setPassengerDetails] = useState([]);
  const [loading, setLoading] = useState(true);

  console.log('BookingSuccessPage - location.state:', location.state);
  console.log('BookingSuccessPage - bookingId from Razorpay:', bookingId);
  console.log('BookingSuccessPage - verifiedBooking:', verifiedBooking);

  // Use the actual bookingId from backend, with fallback
  const finalBookingId = verifiedBooking?.id || bookingId;
  const finalPaymentMethod = verifiedBooking?.payment_method || paymentMethod;
  const finalPaymentStatus = verifiedBooking?.payment_status;
  const finalBookingStatus = verifiedBooking?.booking_status;

  console.log('BookingSuccessPage - finalBookingId:', finalBookingId);
  console.log('BookingSuccessPage - finalPaymentMethod:', finalPaymentMethod);

  // Enhanced data retrieval and passenger details processing
  useEffect(() => {
    const processBookingData = async () => {
      try {
        console.log('Processing real booking data...');
        
        // Get real user data from localStorage
        const userData = JSON.parse(localStorage.getItem('userData') || '{}');
        console.log('Real user data:', userData);
        
        // Try to get payment data from localStorage
        const lastPayment = localStorage.getItem('lastPayment');
        const currentPaymentData = localStorage.getItem('currentPaymentData');
        
        let passengerData = [];
        let bookingData = null;

        // Process verified booking first (from backend)
        if (verifiedBooking) {
          console.log('Processing verified booking:', verifiedBooking);
          
          // Extract passenger data from verified booking
          if (verifiedBooking.passenger) {
            passengerData = [verifiedBooking.passenger];
          } else if (verifiedBooking.booking_passengers && verifiedBooking.booking_passengers.length > 0) {
            passengerData = verifiedBooking.booking_passengers;
          }
          
          bookingData = verifiedBooking;
        }
        // Fallback to current payment data
        else if (currentPaymentData) {
          const parsed = JSON.parse(currentPaymentData);
          console.log('Processing current payment data:', parsed);
          
          if (parsed.verifiedBooking) {
            if (parsed.verifiedBooking.passenger) {
              passengerData = [parsed.verifiedBooking.passenger];
            } else if (parsed.verifiedBooking.booking_passengers) {
              passengerData = parsed.verifiedBooking.booking_passengers;
            }
          }
          
          bookingData = parsed;
        }
        // Fallback to last payment data
        else if (lastPayment) {
          const parsed = JSON.parse(lastPayment);
          console.log('Processing last payment data:', parsed);
          
          // Create passenger data from REAL user data
          passengerData = [{
            name: `${userData.firstName || 'Guest'} ${userData.lastName || 'User'}`.trim() || userData.email || 'Guest User',
            age: userData.age || '25',
            gender: userData.gender || 'Not Specified',
            seat_number: selectedSeats?.map(s => s.id || s).join(', ') || 'L4A',
            email: userData.email || '',
            phone: userData.phone || '',
            id_proof_type: userData.idProofType || 'aadhaar',
            id_proof_number: userData.idProofNumber || ''
          }];
          
          bookingData = parsed;
        }

        // If still no passenger data, create from real user data
        if (passengerData.length === 0) {
          console.log('Creating passenger data from real user data');
          passengerData = [{
            name: `${userData.firstName || 'Guest'} ${userData.lastName || 'User'}`.trim() || userData.email || 'Guest User',
            age: userData.age || '25',
            gender: userData.gender || 'Not Specified',
            seat_number: selectedSeats?.map(s => s.id || s).join(', ') || 'L4A',
            email: userData.email || '',
            phone: userData.phone || '',
            id_proof_type: userData.idProofType || 'aadhaar',
            id_proof_number: userData.idProofNumber || ''
          }];
        }

        // Enhanced passenger data processing
        const processedPassengers = passengerData.map(p => ({
          name: p.name || p.passenger_name || 'Unknown Passenger',
          age: p.age || p.passenger_age || 'N/A',
          gender: p.gender || p.passenger_gender || 'Not Specified',
          seat_number: p.seat_number || p.seat || p.seatNo || 'N/A',
          email: p.email || p.passenger_email || '',
          phone: p.phone || p.passenger_phone || '',
          id_proof_type: p.id_proof_type || 'aadhaar',
          id_proof_number: p.id_proof_number || 'N/A'
        }));

        console.log('Final passenger data:', processedPassengers);
        setPassengerDetails(processedPassengers);
        setLoading(false);
        
      } catch (error) {
        console.error('Error processing booking data:', error);
        
        // Final fallback - use real user data from localStorage
        const userData = JSON.parse(localStorage.getItem('userData') || '{}');
        const fallbackPassenger = [{
          name: `${userData.firstName || 'Guest'} ${userData.lastName || 'User'}`.trim() || userData.email || 'Guest User',
          age: userData.age || '25',
          gender: userData.gender || 'Not Specified',
          seat_number: selectedSeats?.map(s => s.id || s).join(', ') || 'L4A',
          email: userData.email || '',
          phone: userData.phone || '',
          id_proof_type: userData.idProofType || 'aadhaar',
          id_proof_number: userData.idProofNumber || ''
        }];
        
        setPassengerDetails(fallbackPassenger);
        setLoading(false);
      }
    };

    processBookingData();
  }, [verifiedBooking, selectedSeats]);

  // Hide confetti after 3 seconds
  useEffect(() => {
    const timer = setTimeout(() => setShowConfetti(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleRating = (star) => {
    setRating(star);
    setShowRating(true);
    setTimeout(() => setShowRating(false), 3000);
  };

  const copyBookingId = () => {
    navigator.clipboard.writeText(finalBookingId);
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 2000);
  };

  const handleDownloadTicket = () => {
    // Generate PDF ticket
    const ticketContent = `
BOOKING CONFIRMATION
===================
Booking ID: ${finalBookingId}
Bus: ${selectedBus?.name || 'BusHub'}
Route: ${selectedBus?.from || 'Origin'} → ${selectedBus?.to || 'Destination'}
Date: ${new Date().toLocaleDateString()}
Seats: ${selectedSeats?.map(s => s.id || s).join(', ') || 'N/A'}
Total Paid: ₹${Math.floor((totalPrice || 0) * 1.18)}
Payment Method: ${paymentMethod || 'Razorpay'}

Thank you for choosing BusHub!
    `;
    
    // Create a simple text download for demo
    const blob = new Blob([ticketContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ticket-${finalBookingId}.txt`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const handleShareTicket = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Bus Ticket - BusHub',
        text: `My bus ticket ${finalBookingId} from ${selectedBus?.from || 'Origin'} to ${selectedBus?.to || 'Destination'}`,
        url: window.location.href
      });
    } else {
      // Fallback - copy to clipboard
      navigator.clipboard.writeText(`Booking ID: ${finalBookingId}`);
      alert('Booking details copied to clipboard!');
    }
  };

  return (
    <div className="booking-success-container">
      {/* Modern Background Pattern */}
      <div className="booking-success-bg-pattern">
        <div className="booking-success-bg-overlay"></div>
        {/* Animated gradient orbs */}
        <div className="booking-success-orb orb-1"></div>
        <div className="booking-success-orb orb-2"></div>
        <div className="booking-success-orb orb-3"></div>
        {/* Grid pattern overlay */}
        <div className="booking-success-grid-pattern"></div>
      </div>

      {/* Modern Confetti Animation */}
      <AnimatePresence>
        {showConfetti && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="booking-success-confetti"
          >
            {[...Array(80)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ 
                  x: Math.random() * window.innerWidth - window.innerWidth / 2,
                  y: -20,
                  rotate: Math.random() * 360,
                  scale: 0
                }}
                animate={{ 
                  y: window.innerHeight + 20,
                  rotate: Math.random() * 720,
                  scale: [0, 1, 1, 0]
                }}
                transition={{ 
                  duration: Math.random() * 4 + 3,
                  ease: "easeOut"
                }}
                className="confetti-piece"
                style={{
                  left: `${Math.random() * 100}%`,
                  backgroundColor: ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#ef4444', '#06b6d4', '#6366f1'][Math.floor(Math.random() * 8)],
                  borderRadius: Math.random() > 0.5 ? '50%' : '0%'
                }}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
      
      <div className="booking-success-content">
        <div className="booking-success-max-width">
          {/* Modern Success Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="success-header"
          >
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 20 }}
              className="success-icon-wrapper"
            >
              <div className="success-icon-bg"></div>
              <div className="success-icon-inner">
                <Check className="w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 text-white drop-shadow-2xl" />
              </div>
              <div className="success-icon-glow"></div>
            </motion.div>
            
            <h1 className="success-title">Booking Confirmed!</h1>
            <p className="success-subtitle">Your journey has been successfully booked</p>
            
            {/* Modern Status Pills */}
            <div className="status-pills">
              <div className="status-pill success">
                <div className="status-indicator"></div>
                <span>Payment Successful</span>
              </div>
              <div className="status-pill time">
                <Clock className="w-4 h-4" />
                <span>{currentTime.toLocaleTimeString()}</span>
              </div>
              <div className="status-pill secured">
                <Shield className="w-4 h-4" />
                <span>Secured Booking</span>
              </div>
            </div>
          </motion.div>

          {/* Modern Booking ID Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="booking-reference-card"
          >
            <div className="booking-reference-content">
              <div className="booking-reference-info">
                <div className="booking-reference-icon">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <div className="booking-reference-text">
                  <h3>Booking Reference</h3>
                  <p>{finalBookingId}</p>
                </div>
              </div>
              <button
                onClick={copyBookingId}
                className="copy-button"
              >
                {copiedId ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>

          {/* Modern Journey Details Grid */}
          <div className="booking-success-grid">
            {/* Main Content Area */}
            <div className="booking-success-main-content">
              {/* Bus Details Card */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="success-card"
              >
                <div className="card-content">
                  <div className="card-icon blue">
                    <Bus className="w-7 h-7 text-white" />
                  </div>
                  <div className="card-body">
                    <h3>{verifiedBooking?.bus?.name || selectedBus?.name || 'BusHub Express'}</h3>
                    <div>
                      <span className="badge">{verifiedBooking?.bus?.type || selectedBus?.type || 'Premium Bus'}</span>
                      <span>AC • WiFi • Charging</span>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Route Details Card */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                className="success-card"
              >
                <div className="card-content">
                  <div className="card-icon purple">
                    <MapPin className="w-7 h-7 text-white" />
                  </div>
                  <div className="card-body">
                    <div className="route-details">
                      <div className="route-point">
                        <h4>{verifiedBooking?.boardingPoint?.name || selectedBus?.from || 'Origin City'}</h4>
                        <p>Departure</p>
                      </div>
                      <div className="route-connector">
                        <div className="route-line"></div>
                        <div className="route-arrow">
                          <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                          </svg>
                        </div>
                        <div className="route-line"></div>
                      </div>
                      <div className="route-point">
                        <h4>{verifiedBooking?.droppingPoint?.name || selectedBus?.to || 'Destination City'}</h4>
                        <p>Arrival</p>
                      </div>
                    </div>
                    <div className="travel-date">
                      <Calendar className="w-4 h-4 mr-2" />
                      {verifiedBooking?.travel_date ? new Date(verifiedBooking.travel_date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) : new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Seat & Payment Details */}
              <div className="booking-success-grid-two">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 }}
                  className="success-card"
                >
                  <div className="card-content">
                    <div className="card-icon cyan">
                      <Users className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4>Seat Numbers</h4>
                      <div className="seat-badges">
                        {(verifiedBooking?.seat_number ? [verifiedBooking.seat_number] : selectedSeats?.map(s => s.id || s) || ['A1', 'A2']).map((seat, index) => (
                          <span key={index} className="seat-badge">
                            {seat}
                          </span>
                        ))}
                      </div>
                      <p>Total: {verifiedBooking?.seat_number ? 1 : selectedSeats?.length || 2} seats</p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 }}
                  className="success-card"
                >
                  <div className="card-content">
                    <div className="card-icon green">
                      <CreditCard className="w-6 h-6 text-white" />
                    </div>
                    <div className="card-body">
                      <h4>Payment</h4>
                      <p>{finalPaymentMethod || 'Razorpay'}</p>
                      <p className="payment-status">✓ {finalPaymentStatus === 'COMPLETED' ? 'Successful' : 'Processing'}</p>
                      <p className="payment-amount">₹{verifiedBooking?.final_amount || Math.floor((totalPrice || 0) * 1.18)}</p>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Passenger Details Card */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 }}
                className="success-card"
              >
                <div className="card-content">
                  <div className="card-icon orange">
                    <Users className="w-7 h-7 text-white" />
                  </div>
                  <div className="card-body">
                    <h3>Passenger Details</h3>
                    {loading ? (
                      <div className="loading-passengers">
                        <p>Loading passenger details...</p>
                      </div>
                    ) : (
                      <div className="passengers-list">
                        {passengerDetails.map((passenger, index) => (
                          <div key={index} className="passenger-item">
                            <div className="passenger-avatar">
                              {passenger.name ? passenger.name.charAt(0).toUpperCase() : '#'}
                            </div>
                            <div className="passenger-info">
                              <h4>{passenger.name || 'Unknown Passenger'}</h4>
                              <div className="passenger-details-grid">
                                <div className="detail-row">
                                  <span className="detail-label">Age:</span>
                                  <span className="detail-value">{passenger.age || 'N/A'} years</span>
                                </div>
                                <div className="detail-row">
                                  <span className="detail-label">Gender:</span>
                                  <span className="detail-value">{passenger.gender || 'Not Specified'}</span>
                                </div>
                                <div className="detail-row">
                                  <span className="detail-label">Seat:</span>
                                  <span className="detail-value seat-highlight">{passenger.seat_number || 'N/A'}</span>
                                </div>
                                {passenger.email && (
                                  <div className="detail-row">
                                    <span className="detail-label">Email:</span>
                                    <span className="detail-value">{passenger.email}</span>
                                  </div>
                                )}
                                {passenger.phone && (
                                  <div className="detail-row">
                                    <span className="detail-label">Phone:</span>
                                    <span className="detail-value">{passenger.phone}</span>
                                  </div>
                                )}
                                <div className="detail-row">
                                  <span className="detail-label">ID Proof:</span>
                                  <span className="detail-value">{passenger.id_proof_type || 'Aadhaar'} - {passenger.id_proof_number || 'N/A'}</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>

              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
                className="action-buttons"
              >
                <button
                  onClick={handleDownloadTicket}
                  className="action-button primary"
                >
                  <Download className="w-5 h-5" />
                  <span>Download Ticket</span>
                </button>
                <button
                  onClick={handleShareTicket}
                  className="action-button secondary"
                >
                  <Share2 className="w-5 h-5" />
                  <span>Share Ticket</span>
                </button>
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="booking-success-sidebar">
              {/* Quick Actions Card */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                className="success-card"
              >
                <h3>Quick Actions</h3>
                <div className="sidebar-actions">
                  <button
                    onClick={() => navigate('/my-bookings')}
                    className="sidebar-button"
                  >
                    <Calendar className="w-5 h-5" />
                    <span>My Bookings</span>
                  </button>
                  <button
                    onClick={() => navigate('/tracking')}
                    className="sidebar-button purple"
                  >
                    <MapPin className="w-5 h-5" />
                    <span>Track Bus</span>
                  </button>
                  <button
                    onClick={() => navigate('/')}
                    className="sidebar-button gray"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                    <span>Home</span>
                  </button>
                </div>
              </motion.div>

              {/* Help Card */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
                className="success-card"
              >
                <div className="help-section">
                  <h3>Need Help?</h3>
                  <div className="help-links">
                    <a href="tel:1800-123-4567" className="help-link">
                      <Phone className="w-5 h-5" />
                      <span>1800-123-4567</span>
                    </a>
                    <a href="mailto:support@bushub.com" className="help-link">
                      <Mail className="w-5 h-5" />
                      <span>support@bushub.com</span>
                    </a>
                  </div>
                </div>
              </motion.div>

              {/* Rating Card */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 }}
                className="success-card"
              >
                <div className="rating-section">
                  <h3>Rate Experience</h3>
                  <div className="rating-stars">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        onClick={() => handleRating(star)}
                        className="star-button"
                      >
                        <Star 
                          className={`w-6 h-6 ${star <= rating ? 'text-yellow-400 fill-current' : 'text-gray-600'}`}
                        />
                      </button>
                    ))}
                  </div>
                  <p className="rating-text">Rate your booking experience</p>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Final Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="final-actions"
          >
            <div className="final-buttons">
              <button
                onClick={() => navigate('/dashboard')}
                className="final-button outline"
              >
                Go to Dashboard
              </button>
              <button 
                onClick={() => navigate('/')} 
                className="final-button gradient"
              >
                Book Another Ticket
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
