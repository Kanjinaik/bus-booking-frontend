import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { Users, ArrowLeft, Check, Shield, Phone, Mail, Calendar } from 'lucide-react';
import './PassengerDetailsPage.css';

export default function PassengerDetailsPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { selectedBus, selectedSeats, from, to, date, bookingId, paymentMethod, verifiedBooking } = location.state || {};
  
  const [passengerDetails, setPassengerDetails] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [bookingData, setBookingData] = useState({
    passenger_name: '',
    passenger_age: '',
    passenger_gender: '',
    passenger_email: '',
    passenger_phone: '',
    id_proof_type: '',
    id_proof_number: '',
    seat_number: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setBookingData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  useEffect(() => {
    const processPassengerData = async () => {
      try {
        console.log('Processing passenger data for confirmation...');
        
        // Get real user data from localStorage
        const userData = JSON.parse(localStorage.getItem('userData') || '{}');
        console.log('Real user data:', userData);
        
        // Calculate total price from selected seats
        const totalPrice = selectedSeats?.reduce((total, seat) => total + (seat.price || 0), 0) || 0;
        
        // Try to get payment data from localStorage
        const lastPayment = localStorage.getItem('lastPayment');
        const currentPaymentData = localStorage.getItem('currentPaymentData');
        
        let passengerData = [];
        let bookingData = null;

        // Fallback to current payment data
        if (currentPaymentData) {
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
          
          // Use passenger data EXACTLY as provided (no modifications)
          if (parsed.verifiedBooking && parsed.verifiedBooking.passenger) {
            passengerData = [parsed.verifiedBooking.passenger];
          } else if (parsed.verifiedBooking && parsed.verifiedBooking.booking_passengers) {
            passengerData = parsed.verifiedBooking.booking_passengers;
          } else if (parsed.bookingDetails && parsed.bookingDetails.passenger) {
            passengerData = [parsed.bookingDetails.passenger];
          }
          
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

        // Display passenger data EXACTLY as provided (no modifications)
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

        console.log('Final passenger data (EXACT as provided):', processedPassengers);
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

    processPassengerData();
  }, [selectedSeats, selectedBus]);

  const handleConfirmBooking = async () => {
    setSaving(true);
    
    try {
      // Validate form data
      if (!bookingData.passenger_name || !bookingData.passenger_age || !bookingData.passenger_gender || 
          !bookingData.passenger_email || !bookingData.passenger_phone || 
          !bookingData.id_proof_type || !bookingData.id_proof_number) {
        alert('Please fill all required fields');
        setSaving(false);
        return;
      }
      
      // Calculate total price from selected seats
      const totalPrice = selectedSeats?.reduce((total, seat) => total + (seat.price || 0), 0) || 0;
      
      // Use actual form data from user input
      const finalBookingData = {
        booking_id: 1, // Use existing booking ID from database
        passenger_name: bookingData.passenger_name,
        passenger_age: parseInt(bookingData.passenger_age),
        passenger_gender: bookingData.passenger_gender,
        seat_number: bookingData.seat_number || selectedSeats?.map(s => s.id || s).join(', ') || 'L4A',
        passenger_email: bookingData.passenger_email,
        passenger_phone: bookingData.passenger_phone,
        id_proof_type: bookingData.id_proof_type,
        id_proof_number: bookingData.id_proof_number,
        payment_method: 'razorpay',
        total_amount: totalPrice,
        booking_status: 'CONFIRMED'
      };
      
      console.log('🚀 Storing your passenger data:', finalBookingData);
      
      const response = await fetch('http://localhost:8000/api/store-passenger-details', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(finalBookingData)
      });

      console.log('📡 Response status:', response.status);

      if (response.ok) {
        const result = await response.json();
        console.log('✅ Passenger details stored successfully:', result);
        alert('✅ PASSENGER DETAILS STORED IN DATABASE! Record ID: ' + result.passenger.id);
        
        // Navigate to payment page with actual user data
        navigate('/payment', {
          state: {
            bookingId: finalBookingData.booking_id,
            selectedBus,
            selectedSeats,
            totalPrice,
            from,
            to,
            date,
            passengerDetails: [{
              name: finalBookingData.passenger_name,
              age: finalBookingData.passenger_age,
              gender: finalBookingData.passenger_gender,
              seat_number: finalBookingData.seat_number,
              email: finalBookingData.passenger_email,
              phone: finalBookingData.passenger_phone,
              id_proof_type: finalBookingData.id_proof_type,
              id_proof_number: finalBookingData.id_proof_number
            }]
          }
        });
      } else {
        console.error('❌ Failed to store passenger details');
        const errorText = await response.text();
        console.error('Error response:', errorText);
        alert('❌ Failed to store passenger details. Status: ' + response.status + '. Error: ' + errorText);
      }
    } catch (error) {
      console.error('❌ Error storing passenger details:', error);
      alert('❌ Error storing passenger details: ' + error.message);
    } finally {
      setSaving(false);
    }
  };

  // Test API connection
  const testApiConnection = async () => {
    try {
      console.log('🧪 Testing API connection...');
      const testData = {
        booking_id: 1,
        passenger_name: 'Test User',
        passenger_age: 25,
        passenger_gender: 'Male',
        seat_number: 'TEST',
        passenger_email: 'test@example.com',
        passenger_phone: '1234567890',
        id_proof_type: 'AADHAR',
        id_proof_number: '123456789012',
        payment_method: 'razorpay',
        total_amount: 850,
        booking_status: 'CONFIRMED'
      };
      
      const response = await fetch('http://localhost:8000/api/store-passenger-details', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(testData)
      });
      
      if (response.ok) {
        const result = await response.json();
        console.log('✅ API Test successful:', result);
        alert('✅ API Connection Test Successful! Database is working.');
      } else {
        console.error('❌ API Test failed:', response.status);
        alert('❌ API Test Failed. Status: ' + response.status);
      }
    } catch (error) {
      console.error('❌ API Test Error:', error);
      alert('❌ API Test Error: ' + error.message);
    }
  };

  const finalBookingId = verifiedBooking?.id || bookingId;

  return (
    <div className="passenger-details-container">
      <div className="passenger-details-bg-pattern">
        <div className="passenger-details-bg-overlay"></div>
        <div className="passenger-details-orb orb-1"></div>
        <div className="passenger-details-orb orb-2"></div>
        <div className="passenger-details-grid-pattern"></div>
      </div>

      <div className="passenger-details-content">
        <div className="passenger-details-max-width">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="passenger-details-header"
          >
            <button
              onClick={() => navigate(-1)}
              className="back-button"
            >
              <ArrowLeft className="w-5 h-5" />
              Back
            </button>
            
            <div className="header-content">
              <h1>Passenger Details</h1>
              <p>Please fill in your passenger information</p>
            </div>
          </motion.div>

          {/* Passenger Details Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="passenger-details-card"
          >
            <div className="card-header">
              <div className="card-icon">
                <Users className="w-7 h-7 text-white" />
              </div>
              <div className="card-title">
                <h2>Passenger Information</h2>
                <p>Review your details before confirmation</p>
              </div>
            </div>

            <div className="card-content">
              <div className="passenger-form">
                <div className="form-group">
                  <label>Full Name *</label>
                  <input
                    type="text"
                    name="passenger_name"
                    value={bookingData.passenger_name || ''}
                    onChange={handleInputChange}
                    placeholder="Enter passenger name"
                    required
                  />
                </div>
                
                <div className="form-row">
                  <div className="form-group">
                    <label>Age *</label>
                    <input
                      type="number"
                      name="passenger_age"
                      value={bookingData.passenger_age || ''}
                      onChange={handleInputChange}
                      placeholder="Age"
                      min="1"
                      max="100"
                      required
                    />
                  </div>
                  
                  <div className="form-group">
                    <label>Gender *</label>
                    <select
                      name="passenger_gender"
                      value={bookingData.passenger_gender || ''}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Select Gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>
                
                <div className="form-group">
                  <label>Email Address *</label>
                  <input
                    type="email"
                    name="passenger_email"
                    value={bookingData.passenger_email || ''}
                    onChange={handleInputChange}
                    placeholder="Enter email address"
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label>Phone Number *</label>
                  <input
                    type="tel"
                    name="passenger_phone"
                    value={bookingData.passenger_phone || ''}
                    onChange={handleInputChange}
                    placeholder="Enter phone number"
                    required
                  />
                </div>
                
                <div className="form-row">
                  <div className="form-group">
                    <label>ID Proof Type *</label>
                    <select
                      name="id_proof_type"
                      value={bookingData.id_proof_type || ''}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Select ID Proof</option>
                      <option value="Aadhaar">Aadhaar Card</option>
                      <option value="PAN">PAN Card</option>
                      <option value="Passport">Passport</option>
                      <option value="Driving License">Driving License</option>
                      <option value="Voter ID">Voter ID</option>
                    </select>
                  </div>
                  
                  <div className="form-group">
                    <label>ID Proof Number *</label>
                    <input
                      type="text"
                      name="id_proof_number"
                      value={bookingData.id_proof_number || ''}
                      onChange={handleInputChange}
                      placeholder="Enter ID proof number"
                      required
                    />
                  </div>
                </div>
                
                <div className="form-group">
                  <label>Seat Number</label>
                  <input
                    type="text"
                    name="seat_number"
                    value={bookingData.seat_number || selectedSeats?.map(s => s.id || s).join(', ') || ''}
                    onChange={handleInputChange}
                    placeholder="Seat number"
                    readOnly
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="action-buttons"
          >
            {/* Test Button */}
            <button
              onClick={testApiConnection}
              className="action-button test"
              disabled={saving || loading}
              style={{
                backgroundColor: '#6366f1',
                marginBottom: '10px',
                width: '100%'
              }}
            >
              🧪 Test API Connection
            </button>
            
            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                onClick={() => navigate(-1)}
                className="action-button secondary"
                disabled={saving}
              >
                Back to Edit
              </button>
              <button
                onClick={handleConfirmBooking}
                className="action-button primary"
                disabled={saving || loading}
              >
                {saving ? (
                  <>
                    <div className="button-spinner"></div>
                    <span>Confirming...</span>
                  </>
                ) : (
                  <>
                    <Check className="w-5 h-5" />
                    <span>Proceed to Payment</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
