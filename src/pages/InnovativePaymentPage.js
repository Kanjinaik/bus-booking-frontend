import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { CreditCard, Smartphone, Wallet, Shield, Check, AlertCircle, ArrowLeft, ArrowRight, Lock, Eye, EyeOff, Zap, Globe, Smartphone as PhoneIcon } from 'lucide-react';
import { Container, Card, Button, Input, Badge } from '../styles/DesignSystem';
import '../styles/InnovativePaymentPage.css';

export default function InnovativePaymentPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { selectedBus, selectedSeats, passengers, from, to, date } = location.state || {};
  
  const [paymentMethod, setPaymentMethod] = useState('razorpay');
  const [showPassword, setShowPassword] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [errors, setErrors] = useState({});
  const [bookingId, setBookingId] = useState(null);
  const [orderId, setOrderId] = useState(null);
  
  const [cardDetails, setCardDetails] = useState({
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
    saveCard: false
  });
  
  const [upiDetails, setUpiDetails] = useState({
    upiId: '',
    saveUpi: false
  });
  
  const [walletDetails, setWalletDetails] = useState({
    walletType: '',
    walletNumber: '',
    saveWallet: false
  });

  const totalPrice = selectedSeats?.reduce((sum, seat) => sum + (seat.price || 1200), 0) || 0;

  // Load Razorpay script
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    document.body.appendChild(script);
    
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  // Create booking first, then handle payment
  const createBooking = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('Authentication required');
      }

      const bookingData = {
        bus_id: selectedBus?.id || 1,
        travel_date: date || new Date().toISOString().split('T')[0],
        seat_numbers: selectedSeats?.map(seat => seat.number || seat.id || 'A1') || ['A1'],
        boarding_point_id: 1,
        dropping_point_id: 2,
        passengers: passengers?.map(p => ({
          name: p.name || 'Test User',
          age: parseInt(p.age) || 25,
          gender: p.gender || 'MALE',
          seat_number: p.seat_number || selectedSeats?.[0]?.number || 'A1',
          email: p.email || '',
          phone: p.phone || ''
        })) || [{
          name: 'Test User',
          age: 25,
          gender: 'MALE',
          seat_number: selectedSeats?.[0]?.number || 'A1',
          email: '',
          phone: ''
        }],
        contact_email: passengers?.[0]?.email || '',
        contact_phone: passengers?.[0]?.phone || ''
      };

      console.log('Creating booking with data:', bookingData);

      const response = await fetch('http://localhost:8000/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
          'Accept': 'application/json'
        },
        body: JSON.stringify(bookingData)
      });

      const data = await response.json();
      console.log('Booking response:', data);

      if (!response.ok) {
        throw new Error(data.message || 'Booking creation failed');
      }

      if (data.booking_passengers && data.booking_passengers.length > 0) {
        const firstPassenger = data.booking_passengers[0];
        setBookingId(firstPassenger.id);
        return firstPassenger.id;
      } else {
        throw new Error('No booking passenger data received');
      }
    } catch (error) {
      console.error('Booking creation error:', error);
      throw error;
    }
  };

  // Create Razorpay order
  const createRazorpayOrder = async (bookingId) => {
    try {
      const token = localStorage.getItem('token');
      
      const response = await fetch('http://localhost:8000/api/payment/create-order', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          booking_id: bookingId,
          amount: totalPrice
        })
      });

      const data = await response.json();
      console.log('Order creation response:', data);

      if (!response.ok) {
        throw new Error(data.message || 'Order creation failed');
      }

      setOrderId(data.order_id);
      return data.order_id;
    } catch (error) {
      console.error('Order creation error:', error);
      throw error;
    }
  };

  // Verify payment with backend
  const verifyPayment = async (paymentId, orderId, signature) => {
    try {
      const token = localStorage.getItem('token');
      
      const response = await fetch('http://localhost:8000/api/payment/verify', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          booking_id: bookingId,
          order_id: orderId,
          payment_id: paymentId,
          signature: signature
        })
      });

      const data = await response.json();
      console.log('Payment verification response:', data);

      if (!response.ok) {
        throw new Error(data.message || 'Payment verification failed');
      }

      return data;
    } catch (error) {
      console.error('Payment verification error:', error);
      throw error;
    }
  };

  // Handle Razorpay payment
  const handleRazorpayPayment = async () => {
    try {
      setIsProcessing(true);

      // Step 1: Create booking
      const newBookingId = await createBooking();
      setBookingId(newBookingId);

      // Step 2: Create Razorpay order
      const razorpayOrderId = await createRazorpayOrder(newBookingId);

      // Step 3: Initialize Razorpay checkout
      const options = {
        key: 'rzp_live_s3BvaRBcsdg1gf', // Live key
        amount: totalPrice * 100, // Convert to paise
        currency: 'INR',
        name: 'Bus Booking',
        description: `Booking for ${from} to ${to}`,
        order_id: razorpayOrderId,
        handler: async function (response) {
          console.log('Razorpay response:', response);
          
          try {
            // Step 4: Verify payment
            const verificationData = await verifyPayment(
              response.razorpay_payment_id,
              response.razorpay_order_id,
              response.razorpay_signature
            );

            if (verificationData.success) {
              // Store payment data for confirmation page
              const paymentData = {
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_order_id: response.razorpay_order_id,
                status: 'success',
                amount: totalPrice,
                bookingDetails: {
                  busName: selectedBus?.name || 'Luxury Express',
                  from: from,
                  to: to,
                  date: date,
                  seats: selectedSeats?.map(s => s.number || s.id).join(', ') || 'A1',
                  payment_method: 'Razorpay',
                  payment_status: 'COMPLETED'
                }
              };

              localStorage.setItem('lastPayment', JSON.stringify(paymentData));
              
              // Store current payment data
              const currentPaymentData = {
                bookingId: newBookingId,
                selectedBus: selectedBus,
                selectedSeats: selectedSeats,
                totalPrice: totalPrice,
                paymentMethod: 'razorpay',
                verifiedBooking: verificationData.booking
              };
              
              localStorage.setItem('currentPaymentData', JSON.stringify(currentPaymentData));

              // Navigate to confirmation page
              navigate('/booking-confirmation', {
                state: {
                  booking: verificationData.booking,
                  bus: selectedBus,
                  passengers: passengers
                }
              });
            } else {
              throw new Error('Payment verification failed');
            }
          } catch (error) {
            console.error('Payment verification error:', error);
            alert('Payment verification failed: ' + error.message);
          }
        },
        prefill: {
          name: passengers?.[0]?.name || 'Test User',
          email: passengers?.[0]?.email || '',
          contact: passengers?.[0]?.phone || ''
        },
        theme: {
          color: '#3399cc'
        },
        modal: {
          ondismiss: function() {
            setIsProcessing(false);
            console.log('Payment modal dismissed');
          }
        }
      };

      const rzp = new window.Razorpay(options);
      rzp.open();

    } catch (error) {
      console.error('Payment error:', error);
      alert('Payment failed: ' + error.message);
      setIsProcessing(false);
    }
  };

  const validatePayment = () => {
    const newErrors = {};
    
    if (paymentMethod === 'razorpay') {
      // Razorpay handles its own validation
      return true;
    } else if (paymentMethod === 'card') {
      if (!cardDetails.cardNumber) newErrors.cardNumber = 'Card number is required';
      if (!cardDetails.cardName) newErrors.cardName = 'Card name is required';
      if (!cardDetails.expiryDate) newErrors.expiryDate = 'Expiry date is required';
      if (!cardDetails.cvv) newErrors.cvv = 'CVV is required';
    } else if (paymentMethod === 'upi') {
      if (!upiDetails.upiId) newErrors.upiId = 'UPI ID is required';
    } else if (paymentMethod === 'wallet') {
      if (!walletDetails.walletType) newErrors.walletType = 'Wallet type is required';
      if (!walletDetails.walletNumber) newErrors.walletNumber = 'Wallet number is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePayment = async (e) => {
    e.preventDefault();
    if (!validatePayment()) return;
    
    if (paymentMethod === 'razorpay') {
      await handleRazorpayPayment();
    } else {
      setIsProcessing(true);
      setTimeout(() => {
        navigate('/booking-success', { 
          state: { 
            selectedBus, 
            selectedSeats, 
            passengers, 
            from, 
            to, 
            date,
            paymentMethod,
            amount: totalPrice
          } 
        });
      }, 3000);
    }
  };

  const paymentMethods = [
    {
      id: 'razorpay',
      name: 'Razorpay',
      icon: CreditCard,
      description: 'Secure payment via Razorpay',
      gatewayId: 'RAZORPAY_2024',
      supportedCards: ['Visa', 'Mastercard', 'RuPay', 'American Express', 'Discover'],
      recommended: true
    },
    {
      id: 'card',
      name: 'Credit/Debit Card',
      icon: CreditCard,
      description: 'Visa, Mastercard, RuPay, etc.',
      gatewayId: 'PG_CARD_2024',
      supportedCards: ['Visa', 'Mastercard', 'RuPay', 'American Express', 'Discover']
    },
    {
      id: 'upi',
      name: 'UPI Payment',
      icon: Smartphone,
      description: 'Google Pay, PhonePe, Paytm',
      gatewayId: 'PG_UPI_2024',
      supportedApps: ['Google Pay', 'PhonePe', 'Paytm', 'Amazon Pay', 'BHIM']
    },
    {
      id: 'wallet',
      name: 'Mobile Wallet',
      icon: Wallet,
      description: 'Paytm Wallet, Amazon Pay, etc.',
      gatewayId: 'PG_WALLET_2024',
      supportedWallets: ['Paytm Wallet', 'Amazon Pay', 'PhonePe Wallet', 'MobiKwik']
    }
  ];

  return (
    <div className="innovative-payment-page">
      <div className="payment-container">
        {/* Payment Header */}
        <div className="payment-header">
          <div className="header-content">
            <a href="#" onClick={() => navigate('/passenger-details')} className="back-button">
              <ArrowLeft />
              <span>Back to Passenger Details</span>
            </a>
            
            <div className="progress-tracker">
              <div className="progress-step">
                <div className="progress-dot completed">1</div>
                <div className="progress-label">Seats</div>
              </div>
              <div className="progress-line completed"></div>
              <div className="progress-step">
                <div className="progress-dot completed">2</div>
                <div className="progress-label">Passengers</div>
              </div>
              <div className="progress-line completed"></div>
              <div className="progress-step">
                <div className="progress-dot active">3</div>
                <div className="progress-label">Payment</div>
              </div>
              <div className="progress-line incomplete"></div>
              <div className="progress-step">
                <div className="progress-dot pending">4</div>
                <div className="progress-label">Confirmation</div>
              </div>
            </div>
          </div>
        </div>

        <div className="payment-main">
          <div className="payment-form-card">
            <h2 className="form-title">Payment Method</h2>
            
            {/* Payment Method Selection */}
            <div className="payment-methods-grid">
              {paymentMethods.map((method) => {
                const Icon = method.icon;
                return (
                  <div
                    key={method.id}
                    onClick={() => setPaymentMethod(method.id)}
                    className={`payment-method-card ${paymentMethod === method.id ? 'selected' : ''} ${method.recommended ? 'recommended' : ''}`}
                  >
                    {method.recommended && (
                      <div className="recommended-badge">
                        <span>Recommended</span>
                      </div>
                    )}
                    <div className="method-icon">
                      <Icon />
                    </div>
                    <h3 className="method-name">{method.name}</h3>
                    <p className="method-description">{method.description}</p>
                    <div className="gateway-info">
                      <span className="gateway-id">Gateway ID: {method.gatewayId}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Payment Form */}
            <form onSubmit={handlePayment} className="payment-form-section">
              {paymentMethod === 'razorpay' && (
                <div>
                  <div className="razorpay-info-box">
                    <div className="info-header">
                      <Shield className="info-icon" />
                      <h4>Secure Payment via Razorpay</h4>
                    </div>
                    <p className="info-text">
                      You will be redirected to Razorpay's secure payment gateway to complete your transaction.
                    </p>
                    <ul className="info-features">
                      <li>✓ 256-bit SSL encryption</li>
                      <li>✓ Multiple payment options</li>
                      <li>✓ Instant confirmation</li>
                      <li>✓ PCI DSS compliant</li>
                    </ul>
                  </div>
                </div>
              )}

              {paymentMethod === 'card' && (
                <div>
                  <div className="form-group">
                    <label className="form-label required">Card Number</label>
                    <div className="input-wrapper">
                      <CreditCard className="input-icon" />
                      <input
                        type="text"
                        placeholder="1234 5678 9012 3456"
                        value={cardDetails.cardNumber}
                        onChange={(e) => setCardDetails({...cardDetails, cardNumber: e.target.value})}
                        className={`form-input ${errors.cardNumber ? 'error' : ''}`}
                        maxLength={19}
                      />
                    </div>
                    {errors.cardNumber && (
                      <div className="error-message">
                        <AlertCircle className="error-icon" />
                        {errors.cardNumber}
                      </div>
                    )}
                  </div>
                  
                  <div className="form-group">
                    <label className="form-label required">Cardholder Name</label>
                    <div className="input-wrapper">
                      <input
                        type="text"
                        placeholder="John Doe"
                        value={cardDetails.cardName}
                        onChange={(e) => setCardDetails({...cardDetails, cardName: e.target.value})}
                        className={`form-input ${errors.cardName ? 'error' : ''}`}
                      />
                    </div>
                    {errors.cardName && (
                      <div className="error-message">
                        <AlertCircle className="error-icon" />
                        {errors.cardName}
                      </div>
                    )}
                  </div>
                  
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label required">Expiry Date</label>
                      <input
                        type="text"
                        placeholder="MM/YY"
                        value={cardDetails.expiryDate}
                        onChange={(e) => setCardDetails({...cardDetails, expiryDate: e.target.value})}
                        className={`form-input ${errors.expiryDate ? 'error' : ''}`}
                        maxLength={5}
                      />
                      {errors.expiryDate && (
                        <div className="error-message">
                          <AlertCircle className="error-icon" />
                          {errors.expiryDate}
                        </div>
                      )}
                    </div>
                    
                    <div className="form-group">
                      <label className="form-label required">CVV</label>
                      <div className="input-wrapper">
                        <input
                          type={showPassword ? 'text' : 'password'}
                          placeholder="123"
                          value={cardDetails.cvv}
                          onChange={(e) => setCardDetails({...cardDetails, cvv: e.target.value})}
                          className={`form-input ${errors.cvv ? 'error' : ''}`}
                          maxLength={3}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="password-toggle"
                        >
                          {showPassword ? <EyeOff /> : <Eye />}
                        </button>
                      </div>
                      {errors.cvv && (
                        <div className="error-message">
                          <AlertCircle className="error-icon" />
                          {errors.cvv}
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="checkbox-group">
                    <input
                      type="checkbox"
                      id="saveCard"
                      checked={cardDetails.saveCard}
                      onChange={(e) => setCardDetails({...cardDetails, saveCard: e.target.checked})}
                      className="checkbox-input"
                    />
                    <label htmlFor="saveCard" className="checkbox-label">
                      Save card for future payments
                    </label>
                  </div>
                </div>
              )}

              {paymentMethod === 'upi' && (
                <div>
                  <div className="form-group">
                    <label className="form-label required">UPI ID</label>
                    <div className="input-wrapper">
                      <Smartphone className="input-icon" />
                      <input
                        type="text"
                        placeholder="yourname@upi"
                        value={upiDetails.upiId}
                        onChange={(e) => setUpiDetails({...upiDetails, upiId: e.target.value})}
                        className={`form-input ${errors.upiId ? 'error' : ''}`}
                      />
                    </div>
                    {errors.upiId && (
                      <div className="error-message">
                        <AlertCircle className="error-icon" />
                        {errors.upiId}
                      </div>
                    )}
                  </div>
                  
                  <div className="upi-info-box">
                    <p className="upi-info-text">
                      You will receive a payment request on your UPI app. Please approve it to complete payment.
                    </p>
                  </div>
                  
                  <div className="checkbox-group">
                    <input
                      type="checkbox"
                      id="saveUpi"
                      checked={upiDetails.saveUpi}
                      onChange={(e) => setUpiDetails({...upiDetails, saveUpi: e.target.checked})}
                      className="checkbox-input"
                    />
                    <label htmlFor="saveUpi" className="checkbox-label">
                      Save UPI ID for future payments
                    </label>
                  </div>
                </div>
              )}

              {paymentMethod === 'wallet' && (
                <div>
                  <div className="form-group">
                    <label className="form-label required">Wallet Type</label>
                    <select
                      value={walletDetails.walletType}
                      onChange={(e) => setWalletDetails({...walletDetails, walletType: e.target.value})}
                      className={`form-select ${errors.walletType ? 'error' : ''}`}
                    >
                      <option value="">Select Wallet</option>
                      <option value="paytm">Paytm Wallet</option>
                      <option value="amazon">Amazon Pay</option>
                      <option value="phonepe">PhonePe Wallet</option>
                      <option value="mobikwik">MobiKwik Wallet</option>
                    </select>
                    {errors.walletType && (
                      <div className="error-message">
                        <AlertCircle className="error-icon" />
                        {errors.walletType}
                      </div>
                    )}
                  </div>
                  
                  <div className="form-group">
                    <label className="form-label required">Mobile Number</label>
                    <div className="input-wrapper">
                      <PhoneIcon className="input-icon" />
                      <input
                        type="tel"
                        placeholder="9876543210"
                        value={walletDetails.walletNumber}
                        onChange={(e) => setWalletDetails({...walletDetails, walletNumber: e.target.value})}
                        className={`form-input ${errors.walletNumber ? 'error' : ''}`}
                        maxLength={10}
                      />
                    </div>
                    {errors.walletNumber && (
                      <div className="error-message">
                        <AlertCircle className="error-icon" />
                        {errors.walletNumber}
                      </div>
                    )}
                  </div>
                  
                  <div className="checkbox-group">
                    <input
                      type="checkbox"
                      id="saveWallet"
                      checked={walletDetails.saveWallet}
                      onChange={(e) => setWalletDetails({...walletDetails, saveWallet: e.target.checked})}
                      className="checkbox-input"
                    />
                    <label htmlFor="saveWallet" className="checkbox-label">
                      Save wallet for future payments
                    </label>
                  </div>
                </div>
              )}

              {/* Security Badge */}
              <div className="security-badge">
                <Lock className="security-icon" />
                <span className="security-text">
                  Your payment information is secure and encrypted
                </span>
                <Shield className="security-icon" />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isProcessing}
                className="pay-button"
              >
                {isProcessing ? (
                  <>
                    <div className="processing-spinner"></div>
                    <span>Processing Payment...</span>
                  </>
                ) : (
                  <>
                    <span>Pay ₹{totalPrice}</span>
                    <ArrowRight />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Sidebar */}
        <div className="payment-sidebar">
          {/* Booking Summary */}
          <div className="sidebar-card">
            <h3 className="sidebar-title">Booking Summary</h3>
            
            <div className="summary-item">
              <span className="summary-label">Route</span>
              <span className="summary-value">{from} → {to}</span>
            </div>
            
            <div className="summary-item">
              <span className="summary-label">Date</span>
              <span className="summary-value">{date}</span>
            </div>
            
            <div className="summary-item">
              <span className="summary-label">Bus</span>
              <span className="summary-value">{selectedBus?.name || 'Luxury Express'}</span>
            </div>
            
            <div className="summary-item">
              <span className="summary-label">Passengers</span>
              <span className="summary-value">{passengers?.length || 1} Passenger(s)</span>
            </div>
            
            <div className="summary-item">
              <span className="summary-label">Selected Seats</span>
              <div className="seat-badges">
                {selectedSeats?.map((seat, index) => (
                  <span key={index} className="seat-badge">
                    {seat.number || `A${index + 1}`}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="total-section">
              <div className="total-row">
                <span className="total-label">Total Amount</span>
                <span className="total-amount">₹{totalPrice}</span>
              </div>
            </div>
          </div>
          
          {/* Payment Security */}
          <div className="security-features">
            <h3 className="sidebar-title">Payment Security</h3>
            <div className="security-feature">
              <Check className="feature-icon" />
              <span className="feature-text">256-bit SSL encryption</span>
            </div>
            <div className="security-feature">
              <Check className="feature-icon" />
              <span className="feature-text">PCI DSS compliant</span>
            </div>
            <div className="security-feature">
              <Check className="feature-icon" />
              <span className="feature-text">Secure payment gateway</span>
            </div>
            <div className="security-feature">
              <Check className="feature-icon" />
              <span className="feature-text">No data storage</span>
            </div>
            <div className="security-feature">
              <Zap className="feature-icon" />
              <span className="feature-text">Instant confirmation</span>
            </div>
            <div className="security-feature">
              <Globe className="feature-icon" />
              <span className="feature-text">Global payment support</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
