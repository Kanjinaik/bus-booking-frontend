import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { User, Mail, Phone, Calendar, CreditCard, Shield, Upload, ArrowLeft, ArrowRight, Check, AlertCircle, MapPin, Bus, Clock } from 'lucide-react';
import { Container, Card, Button, Input, Badge } from '../styles/DesignSystem';
import '../styles/InnovativePassengerDetails.css';

export default function InnovativePassengerDetails() {
  const navigate = useNavigate();
  const location = useLocation();
  const { selectedBus, selectedSeats, from, to, date } = location.state || {};
  
  const [passengers, setPassengers] = useState([
    { id: 1, name: '', age: '', gender: '', mobile: '', email: '', idType: '', idNumber: '' }
  ]);

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const addPassenger = () => {
    setPassengers([...passengers, { 
      id: Date.now(), 
      name: '', 
      age: '', 
      gender: '', 
      mobile: '', 
      email: '', 
      idType: '', 
      idNumber: '' 
    }]);
  };

  const removePassenger = (id) => {
    if (passengers.length > 1) {
      setPassengers(passengers.filter(p => p.id !== id));
    }
  };

  const updatePassenger = (id, field, value) => {
    setPassengers(passengers.map(p => 
      p.id === id ? { ...p, [field]: value } : p
    ));
  };

  const validateForm = () => {
    const newErrors = {};
    
    passengers.forEach((passenger, index) => {
      if (!passenger.name) newErrors[`name_${index}`] = 'Name is required';
      if (!passenger.age) newErrors[`age_${index}`] = 'Age is required';
      if (!passenger.gender) newErrors[`gender_${index}`] = 'Gender is required';
      if (!passenger.mobile) newErrors[`mobile_${index}`] = 'Mobile is required';
      if (!passenger.email) newErrors[`email_${index}`] = 'Email is required';
      if (!passenger.idType) newErrors[`idType_${index}`] = 'ID type is required';
      if (!passenger.idNumber) newErrors[`idNumber_${index}`] = 'ID number is required';
    });
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleBack = () => {
    navigate('/select-seats', {
      state: { selectedBus, from, to, date }
    });
  };

  const handleProceedToPayment = () => {
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    setTimeout(() => {
      navigate('/payment', { 
        state: { 
          selectedBus, 
          selectedSeats, 
          passengers, 
          from, 
          to, 
          date 
        } 
      });
    }, 1500);
  };

  const calculateBaseFare = () => {
    return (selectedSeats || []).reduce((sum, seat) => sum + (seat.price || 1200), 0);
  };

  const calculateTaxes = () => {
    return Math.round(calculateBaseFare() * 0.18);
  };

  const calculateConvenienceFee = () => {
    return 50;
  };

  const calculateTotalPrice = () => {
    return calculateBaseFare() + calculateTaxes() + calculateConvenienceFee();
  };

  return (
    <div className="innovative-passenger-details">
      <div className="passenger-details-container">
        {/* Passenger Form Section */}
        <div className="passenger-form-section">
          {/* Journey Header */}
          <div className="passenger-header">
            <div className="journey-info">
              <div className="journey-route">
                <div className="route-point">
                  <div className="route-city">{from}</div>
                  <div className="route-date">{date}</div>
                </div>
                <div className="route-arrow"></div>
                <div className="route-point">
                  <div className="route-city">{to}</div>
                  <div className="route-date">{date}</div>
                </div>
              </div>
              
              <div className="bus-info">
                <div className="bus-icon">
                  <Bus />
                </div>
                <div className="bus-details">
                  <div className="bus-name">{selectedBus?.name || 'Luxury Express'}</div>
                  <div className="bus-type">{selectedBus?.type || 'AC Sleeper'}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Progress Section */}
          <div className="progress-section">
            <div className="progress-container">
              <div className="progress-step">
                <div className="progress-dot completed">1</div>
                <div className="progress-label">Select Seats</div>
              </div>
              <div className="progress-line completed"></div>
              <div className="progress-step">
                <div className="progress-dot active">2</div>
                <div className="progress-label">Passenger Details</div>
              </div>
              <div className="progress-line incomplete"></div>
              <div className="progress-step">
                <div className="progress-dot pending">3</div>
                <div className="progress-label">Payment</div>
              </div>
              <div className="progress-line incomplete"></div>
              <div className="progress-step">
                <div className="progress-dot pending">4</div>
                <div className="progress-label">Confirmation</div>
              </div>
            </div>
          </div>

          {/* Passenger Form */}
          <div className="passenger-form-card">
            <div className="form-header">
              <h2 className="form-title">Passenger Details</h2>
              <div className="passenger-count">{passengers.length} Passenger(s)</div>
            </div>

            <div className="passenger-list">
              {passengers.map((passenger, index) => (
                <motion.div
                  key={passenger.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="passenger-item"
                >
                  <div className="passenger-item-header">
                    <div className="passenger-number">
                      <div className="passenger-icon">
                        <User />
                      </div>
                      <div className="passenger-label">Passenger {index + 1}</div>
                    </div>
                    <div className="seat-info">
                      Seat {selectedSeats?.[index]?.number || `A${index + 1}`}
                    </div>
                  </div>

                  <div className="passenger-form-grid">
                    <div className="form-group">
                      <label className="form-label required">Full Name</label>
                      <input
                        type="text"
                        value={passenger.name}
                        onChange={(e) => updatePassenger(passenger.id, 'name', e.target.value)}
                        className="form-input"
                        placeholder="Enter full name"
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label required">Age</label>
                      <input
                        type="number"
                        value={passenger.age}
                        onChange={(e) => updatePassenger(passenger.id, 'age', e.target.value)}
                        className="form-input"
                        placeholder="Enter age"
                        min="1"
                        max="99"
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label required">Gender</label>
                      <select
                        value={passenger.gender}
                        onChange={(e) => updatePassenger(passenger.id, 'gender', e.target.value)}
                        className="form-select"
                      >
                        <option value="">Select Gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label className="form-label required">Mobile Number</label>
                      <input
                        type="tel"
                        value={passenger.mobile}
                        onChange={(e) => updatePassenger(passenger.id, 'mobile', e.target.value)}
                        className="form-input"
                        placeholder="Enter mobile number"
                        pattern="[0-9]{10}"
                        maxLength="10"
                      />
                    </div>

                    <div className="form-group full-width">
                      <label className="form-label required">Email Address</label>
                      <input
                        type="email"
                        value={passenger.email}
                        onChange={(e) => updatePassenger(passenger.id, 'email', e.target.value)}
                        className="form-input"
                        placeholder="Enter email address"
                      />
                    </div>

                    {/* ID Verification Section */}
                    <div className="form-group full-width">
                      <div className="id-section">
                        <div className="id-header">
                          <div className="id-icon">
                            <Shield />
                          </div>
                          <div className="id-title">ID Verification</div>
                        </div>
                        <div className="id-description">
                          Please upload a government-issued ID for verification
                        </div>
                        
                        <div className="passenger-form-grid">
                          <div className="form-group">
                            <label className="form-label required">ID Type</label>
                            <select
                              value={passenger.idType}
                              onChange={(e) => updatePassenger(passenger.id, 'idType', e.target.value)}
                              className="form-select"
                            >
                              <option value="">Select ID Type</option>
                              <option value="aadhaar">Aadhaar Card</option>
                              <option value="pan">PAN Card</option>
                              <option value="passport">Passport</option>
                              <option value="driving">Driving License</option>
                              <option value="voter">Voter ID</option>
                            </select>
                          </div>

                          <div className="form-group">
                            <label className="form-label required">ID Number</label>
                            <input
                              type="text"
                              value={passenger.idNumber}
                              onChange={(e) => updatePassenger(passenger.id, 'idNumber', e.target.value)}
                              className="form-input"
                              placeholder="Enter ID number"
                            />
                          </div>
                        </div>

                        <div className="id-upload-area">
                          <div className="upload-icon">
                            <Upload />
                          </div>
                          <div className="upload-text">
                            Click to upload ID document or drag and drop
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Form Actions */}
            <div className="form-actions">
              <button
                onClick={handleBack}
                className="action-btn secondary"
              >
                <ArrowLeft />
                Back
              </button>
              <button
                onClick={handleProceedToPayment}
                className="action-btn primary"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Processing...' : 'Proceed to Payment'}
                <ArrowRight />
              </button>
            </div>
          </div>
        </div>

        {/* Booking Summary Section */}
        <div className="booking-summary-section">
          <div className="booking-summary-card">
            <h3 className="summary-title">Booking Summary</h3>

            {/* Journey Details */}
            <div className="summary-section">
              <h4 className="summary-section-title">Journey Details</h4>
              <div className="journey-summary">
                <div className="journey-row">
                  <span className="journey-label">From</span>
                  <span className="journey-value">{from}</span>
                </div>
                <div className="journey-row">
                  <span className="journey-label">To</span>
                  <span className="journey-value">{to}</span>
                </div>
                <div className="journey-row">
                  <span className="journey-label">Date</span>
                  <span className="journey-value">{date}</span>
                </div>
                <div className="journey-row">
                  <span className="journey-label">Bus</span>
                  <span className="journey-value">{selectedBus?.name || 'Luxury Express'}</span>
                </div>
                <div className="journey-row">
                  <span className="journey-label">Type</span>
                  <span className="journey-value">{selectedBus?.type || 'AC Sleeper'}</span>
                </div>
              </div>
            </div>

            {/* Seat Details */}
            <div className="summary-section">
              <h4 className="summary-section-title">Seat Details</h4>
              <div className="seats-summary">
                {(selectedSeats || [{ number: 'A1', price: 1200 }]).map((seat, index) => (
                  <div key={index} className="seat-item">
                    <span className="seat-number">Seat {seat.number}</span>
                    <span className="seat-price">₹{seat.price}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Price Breakdown */}
            <div className="summary-section">
              <h4 className="summary-section-title">Price Breakdown</h4>
              <div className="price-breakdown">
                <div className="price-row">
                  <span className="price-label">Base Fare</span>
                  <span className="price-value">₹{calculateBaseFare()}</span>
                </div>
                <div className="price-row">
                  <span className="price-label">Taxes & Fees</span>
                  <span className="price-value">₹{calculateTaxes()}</span>
                </div>
                <div className="price-row">
                  <span className="price-label">Convenience Fee</span>
                  <span className="price-value">₹{calculateConvenienceFee()}</span>
                </div>
              </div>
            </div>

            {/* Total Price */}
            <div className="total-price">
              <span className="total-label">Total Amount</span>
              <span className="total-amount">₹{calculateTotalPrice()}</span>
            </div>

            {/* Cancellation Info */}
            <div className="cancellation-info">
              <div className="cancellation-header">
                <div className="cancellation-icon">
                  <AlertCircle />
                </div>
                <div className="cancellation-title">Free Cancellation</div>
              </div>
              <div className="cancellation-text">
                Cancel your booking up to 2 hours before departure and get a full refund
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
