import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { CreditCard, Smartphone, Banknote, Shield, Check, ArrowLeft } from 'lucide-react';

export default function PaymentPageWorking() {
  const navigate = useNavigate();
  const location = useLocation();
  const { selectedBus, selectedSeats, totalPrice, from, to, date, bookingId, passengerDetails } = location.state || {};
  
  const [paymentMethod, setPaymentMethod] = useState('razorpay');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleRazorpayPayment = async () => {
    setIsProcessing(true);
    
    try {
      // Get passenger data from localStorage
      const passengerData = JSON.parse(localStorage.getItem('currentPassengerData') || '[]');
      const bookingData = JSON.parse(localStorage.getItem('currentBookingData') || '{}');
      
      // Generate booking ID
      const actualBookingId = bookingData.bookingId || bookingId || 'BK' + Date.now();
      
      // Initialize Razorpay payment
      const razorpayOptions = {
        key: 'rzp_live_s3BvaRBcsdg1gf',
        amount: totalPrice * 100, // Convert to paise
        currency: 'INR',
        name: 'Bus Booking',
        description: `Bus booking from ${from} to ${to}`,
        image: 'https://example.com/your-logo',
        prefill: {
          name: passengerData[0]?.name || '',
          email: passengerData[0]?.email || '',
          contact: passengerData[0]?.phone || ''
        },
        notes: {
          booking_id: actualBookingId,
          route: `${from} to ${to}`,
          travel_date: date,
          bus_type: selectedBus?.type || 'Standard',
          bus_name: selectedBus?.name || 'BusHub Express',
          seats: selectedSeats?.map(s => s.id || s).join(', ') || 'A1',
          user_id: 'guest',
          passenger_name: passengerData[0]?.name || 'Guest User'
        },
        theme: {
          color: '#3399cc'
        },
        handler: (response) => {
          console.log('Payment successful:', response);
          
          // Store payment data in localStorage
          const paymentData = {
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_order_id: response.razorpay_order_id,
            razorpay_signature: response.razorpay_signature,
            status: 'success',
            amount: totalPrice,
            currency: 'INR',
            payment_method: 'Razorpay',
            booking_id: actualBookingId,
            created_at: new Date().toISOString()
          };
          
          localStorage.setItem('lastPayment', JSON.stringify(paymentData));
          localStorage.setItem('currentPaymentData', JSON.stringify({
            bookingId: actualBookingId,
            selectedBus,
            selectedSeats,
            totalPrice,
            from,
            to,
            date,
            passengerDetails: passengerData,
            paymentMethod: 'razorpay',
            verifiedBooking: {
              id: actualBookingId,
              passenger: passengerData[0],
              final_amount: totalPrice,
              payment_method: 'Razorpay',
              payment_status: 'COMPLETED'
            }
          }));
          
          // Navigate to booking success page with all data
          setTimeout(() => {
            navigate('/booking-success', {
              state: {
                bookingId: actualBookingId,
                selectedBus,
                selectedSeats,
                totalPrice,
                from,
                to,
                date,
                paymentMethod: 'razorpay',
                verifiedBooking: {
                  id: actualBookingId,
                  passenger: passengerData[0],
                  final_amount: totalPrice,
                  payment_method: 'Razorpay',
                  payment_status: 'COMPLETED'
                }
              }
            });
          }, 1000);
        },
        modal: {
          ondismiss: function() {
            console.log('Payment modal dismissed');
            setIsProcessing(false);
          },
          escape: true,
          backdropclose: false,
          animate: true,
          height: '70%'
        }
      };
      
      const razorpay = new window.Razorpay(razorpayOptions);
      razorpay.open();
      
    } catch (error) {
      console.error('Payment error:', error);
      setIsProcessing(false);
      alert('Payment failed. Please try again.');
    }
  };

  const handleSimulatedPayment = () => {
    setIsProcessing(true);
    
    // Get passenger data from localStorage
    const passengerData = JSON.parse(localStorage.getItem('currentPassengerData') || '[]');
    const bookingData = JSON.parse(localStorage.getItem('currentBookingData') || '{}');
    
    // Generate booking ID
    const actualBookingId = bookingData.bookingId || bookingId || 'BK' + Date.now();
    
    // Simulate payment processing
    setTimeout(() => {
      // Store payment data in localStorage
      const paymentData = {
        status: 'success',
        amount: totalPrice,
        currency: 'INR',
        payment_method: paymentMethod,
        booking_id: actualBookingId,
        created_at: new Date().toISOString()
      };
      
      localStorage.setItem('lastPayment', JSON.stringify(paymentData));
      localStorage.setItem('currentPaymentData', JSON.stringify({
        bookingId: actualBookingId,
        selectedBus,
        selectedSeats,
        totalPrice,
        from,
        to,
        date,
        passengerDetails: passengerData,
        paymentMethod: paymentMethod,
        verifiedBooking: {
          id: actualBookingId,
          passenger: passengerData[0],
          final_amount: totalPrice,
          payment_method: paymentMethod,
          payment_status: 'COMPLETED'
        }
      }));
      
      // Navigate to booking success page
      navigate('/booking-success', {
        state: {
          bookingId: actualBookingId,
          selectedBus,
          selectedSeats,
          totalPrice,
          from,
          to,
          date,
          paymentMethod: paymentMethod,
          verifiedBooking: {
            id: actualBookingId,
            passenger: passengerData[0],
            final_amount: totalPrice,
            payment_method: paymentMethod,
            payment_status: 'COMPLETED'
          }
        }
      });
    }, 2000);
  };

  const paymentMethods = [
    {
      id: 'razorpay',
      name: 'Razorpay Secure Payment',
      icon: CreditCard,
      description: 'Pay using credit/debit cards, UPI, net banking'
    },
    {
      id: 'upi',
      name: 'UPI Payment',
      icon: Smartphone,
      description: 'Pay using any UPI app'
    },
    {
      id: 'cash',
      name: 'Cash on Board',
      icon: Banknote,
      description: 'Pay cash when boarding the bus'
    }
  ];

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ background: 'white', padding: '30px', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '30px' }}>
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
          <h1 style={{ margin: 0, color: '#333' }}>Payment</h1>
        </div>

        {/* Booking Summary */}
        <div style={{ background: '#f8f9fa', padding: '20px', borderRadius: '8px', marginBottom: '30px' }}>
          <h3 style={{ margin: '0 0 15px 0', color: '#333' }}>Booking Summary</h3>
          <div style={{ display: 'grid', gap: '10px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#666' }}>Route:</span>
              <span style={{ fontWeight: 'bold' }}>{from} to {to}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#666' }}>Date:</span>
              <span style={{ fontWeight: 'bold' }}>{date}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#666' }}>Bus:</span>
              <span style={{ fontWeight: 'bold' }}>{selectedBus?.name || 'Standard Bus'}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#666' }}>Seats:</span>
              <span style={{ fontWeight: 'bold' }}>{selectedSeats?.map(s => s.id || s).join(', ') || 'A1'}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#666' }}>Passenger:</span>
              <span style={{ fontWeight: 'bold' }}>{passengerDetails?.[0]?.name || 'Guest User'}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '2px solid #dee2e6', paddingTop: '10px', marginTop: '10px' }}>
              <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#333' }}>Total Amount:</span>
              <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#007bff' }}>₹{totalPrice || 0}</span>
            </div>
          </div>
        </div>

        {/* Payment Methods */}
        <div style={{ marginBottom: '30px' }}>
          <h3 style={{ margin: '0 0 20px 0', color: '#333' }}>Select Payment Method</h3>
          <div style={{ display: 'grid', gap: '15px' }}>
            {paymentMethods.map((method) => {
              const Icon = method.icon;
              return (
                <div
                  key={method.id}
                  onClick={() => setPaymentMethod(method.id)}
                  style={{
                    border: paymentMethod === method.id ? '2px solid #007bff' : '2px solid #e9ecef',
                    borderRadius: '8px',
                    padding: '20px',
                    cursor: 'pointer',
                    background: paymentMethod === method.id ? '#f8f9ff' : 'white',
                    transition: 'all 0.3s ease'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <div style={{
                      width: '50px',
                      height: '50px',
                      borderRadius: '50%',
                      background: paymentMethod === method.id ? '#007bff' : '#f8f9fa',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <Icon size={24} color={paymentMethod === method.id ? 'white' : '#666'} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <h4 style={{ margin: '0 0 5px 0', color: '#333' }}>{method.name}</h4>
                      <p style={{ margin: 0, color: '#666', fontSize: '14px' }}>{method.description}</p>
                    </div>
                    {paymentMethod === method.id && (
                      <Check size={24} color="#007bff" />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Payment Button */}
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
            onClick={paymentMethod === 'razorpay' ? handleRazorpayPayment : handleSimulatedPayment}
            disabled={isProcessing}
            style={{ 
              padding: '12px 24px', 
              border: 'none', 
              borderRadius: '5px',
              backgroundColor: isProcessing ? '#6c757d' : '#007bff',
              color: 'white',
              cursor: isProcessing ? 'not-allowed' : 'pointer',
              fontSize: '16px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            {isProcessing ? (
              <>
                <div style={{ width: '16px', height: '16px', border: '2px solid white', borderTop: '2px solid transparent', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
                <span>Processing...</span>
              </>
            ) : (
              <>
                <Shield size={20} />
                <span>Pay ₹{totalPrice || 0}</span>
              </>
            )}
          </button>
        </div>

        {/* Security Note */}
        <div style={{ marginTop: '30px', padding: '15px', background: '#f8f9fa', borderRadius: '8px', textAlign: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', marginBottom: '10px' }}>
            <Shield size={20} color="#28a745" />
            <span style={{ fontWeight: 'bold', color: '#28a745' }}>Secure Payment</span>
          </div>
          <p style={{ margin: 0, color: '#666', fontSize: '14px' }}>
            Your payment information is encrypted and secure. We use industry-standard security measures.
          </p>
        </div>
      </div>
    </div>
  );
}
