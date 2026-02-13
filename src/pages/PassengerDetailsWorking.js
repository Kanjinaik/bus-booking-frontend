import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, Check } from 'lucide-react';

export default function PassengerDetailsWorking() {
  const navigate = useNavigate();
  const location = useLocation();
  const { selectedBus, selectedSeats, from, to, date } = location.state || {};
  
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

  const [saving, setSaving] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setBookingData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleConfirmBooking = async () => {
    setSaving(true);
    
    // Validate form
    if (!bookingData.passenger_name || !bookingData.passenger_age || !bookingData.passenger_gender || 
        !bookingData.passenger_email || !bookingData.passenger_phone || 
        !bookingData.id_proof_type || !bookingData.id_proof_number) {
      alert('Please fill all required fields');
      setSaving(false);
      return;
    }
    
    // Calculate total price
    const totalPrice = selectedSeats?.reduce((total, seat) => total + (seat.price || 0), 0) || 0;
    
    // Generate booking ID
    const bookingId = 'BK' + Date.now();
    
    // Create passenger data
    const finalPassengerData = [{
      name: bookingData.passenger_name,
      age: bookingData.passenger_age,
      gender: bookingData.passenger_gender,
      seat_number: bookingData.seat_number || selectedSeats?.map(s => s.id || s).join(', ') || 'L4A',
      email: bookingData.passenger_email,
      phone: bookingData.passenger_phone,
      id_proof_type: bookingData.id_proof_type,
      id_proof_number: bookingData.id_proof_number
    }];
    
    // Store in localStorage for payment page
    localStorage.setItem('currentPassengerData', JSON.stringify(finalPassengerData));
    localStorage.setItem('currentBookingId', bookingId);
    localStorage.setItem('currentBookingData', JSON.stringify({
      bookingId,
      selectedBus,
      selectedSeats,
      totalPrice,
      from,
      to,
      date,
      passengerDetails: finalPassengerData
    }));
    
    // Store in MySQL database
    try {
      const response = await fetch('http://localhost:8000/store-passenger-details.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          booking_id: bookingId,
          passenger_name: bookingData.passenger_name,
          passenger_age: bookingData.passenger_age,
          passenger_gender: bookingData.passenger_gender,
          seat_number: bookingData.seat_number || selectedSeats?.map(s => s.id || s).join(', ') || 'L4A',
          passenger_email: bookingData.passenger_email,
          passenger_phone: bookingData.passenger_phone,
          id_proof_type: bookingData.id_proof_type,
          id_proof_number: bookingData.id_proof_number,
          payment_method: 'Razorpay',
          total_amount: totalPrice,
          booking_status: 'PENDING'
        })
      });
      
      if (response.ok) {
        const result = await response.json();
        console.log('Passenger details stored in MySQL:', result);
      } else {
        console.error('Failed to store in MySQL, but continuing with localStorage');
      }
    } catch (error) {
      console.error('MySQL storage error, continuing with localStorage:', error);
    }
    
    setTimeout(() => {
      setSaving(false);
      // Navigate to payment page
      navigate('/payment', {
        state: {
          bookingId,
          selectedBus,
          selectedSeats,
          totalPrice,
          from,
          to,
          date,
          passengerDetails: finalPassengerData
        }
      });
    }, 1000);
  };

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ background: 'white', padding: '30px', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
          <button
            onClick={() => navigate(-1)}
            style={{ 
              background: 'none', 
              border: 'none', 
              color: '#007bff', 
              cursor: 'pointer',
              marginRight: '20px'
            }}
          >
            <ArrowLeft size={20} />
          </button>
          <h1 style={{ margin: 0, color: '#333' }}>Passenger Details</h1>
        </div>
        
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Full Name *</label>
          <input
            type="text"
            name="passenger_name"
            value={bookingData.passenger_name}
            onChange={handleInputChange}
            placeholder="Enter passenger name"
            style={{ 
              width: '100%', 
              padding: '10px', 
              border: '1px solid #ddd', 
              borderRadius: '5px',
              fontSize: '16px'
            }}
            required
          />
        </div>
        
        <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Age *</label>
            <input
              type="number"
              name="passenger_age"
              value={bookingData.passenger_age}
              onChange={handleInputChange}
              placeholder="Age"
              min="1"
              max="100"
              style={{ 
                width: '100%', 
                padding: '10px', 
                border: '1px solid #ddd', 
                borderRadius: '5px',
                fontSize: '16px'
              }}
              required
            />
          </div>
          
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Gender *</label>
            <select
              name="passenger_gender"
              value={bookingData.passenger_gender}
              onChange={handleInputChange}
              style={{ 
                width: '100%', 
                padding: '10px', 
                border: '1px solid #ddd', 
                borderRadius: '5px',
                fontSize: '16px'
              }}
              required
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>
        
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Email Address *</label>
          <input
            type="email"
            name="passenger_email"
            value={bookingData.passenger_email}
            onChange={handleInputChange}
            placeholder="Enter email address"
            style={{ 
              width: '100%', 
              padding: '10px', 
              border: '1px solid #ddd', 
              borderRadius: '5px',
              fontSize: '16px'
            }}
            required
          />
        </div>
        
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Phone Number *</label>
          <input
            type="tel"
            name="passenger_phone"
            value={bookingData.passenger_phone}
            onChange={handleInputChange}
            placeholder="Enter phone number"
            style={{ 
              width: '100%', 
              padding: '10px', 
              border: '1px solid #ddd', 
              borderRadius: '5px',
              fontSize: '16px'
            }}
            required
          />
        </div>
        
        <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>ID Proof Type *</label>
            <select
              name="id_proof_type"
              value={bookingData.id_proof_type}
              onChange={handleInputChange}
              style={{ 
                width: '100%', 
                padding: '10px', 
                border: '1px solid #ddd', 
                borderRadius: '5px',
                fontSize: '16px'
              }}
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
          
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>ID Proof Number *</label>
            <input
              type="text"
              name="id_proof_number"
              value={bookingData.id_proof_number}
              onChange={handleInputChange}
              placeholder="Enter ID proof number"
              style={{ 
                width: '100%', 
                padding: '10px', 
                border: '1px solid #ddd', 
                borderRadius: '5px',
                fontSize: '16px'
              }}
              required
            />
          </div>
        </div>
        
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Seat Number</label>
          <input
            type="text"
            name="seat_number"
            value={bookingData.seat_number || selectedSeats?.map(s => s.id || s).join(', ') || 'L4A'}
            onChange={handleInputChange}
            placeholder="Seat number"
            readOnly
            style={{ 
              width: '100%', 
              padding: '10px', 
              border: '1px solid #ddd', 
              borderRadius: '5px',
              fontSize: '16px',
              backgroundColor: '#f5f5f5'
            }}
          />
        </div>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <button
            onClick={() => navigate(-1)}
            style={{ 
              padding: '12px 24px', 
              border: '1px solid #ccc', 
              borderRadius: '5px',
              backgroundColor: '#6c757d',
              color: 'white',
              cursor: 'pointer',
              fontSize: '16px'
            }}
          >
            Back
          </button>
          
          <button
            onClick={handleConfirmBooking}
            disabled={saving}
            style={{ 
              padding: '12px 24px', 
              border: 'none', 
              borderRadius: '5px',
              backgroundColor: saving ? '#6c757d' : '#007bff',
              color: 'white',
              cursor: saving ? 'not-allowed' : 'pointer',
              fontSize: '16px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            {saving ? (
              <>
                <div style={{ width: '16px', height: '16px', border: '2px solid white', borderTop: '2px solid transparent', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
                <span>Processing...</span>
              </>
            ) : (
              <>
                <Check size={20} />
                <span>Proceed to Payment</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
