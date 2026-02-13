import notificationService from './notificationService';

// Razorpay Configuration
const RAZORPAY_KEY_ID = process.env.REACT_APP_RAZORPAY_KEY_ID;

class RazorpayService {
  constructor() {}

  coinitialize(options = {}) {
    this.options = {
      key: process.env.REACT_APP_RAZORPAY_KEY_ID || 'rzp_live_s3BvaRBcsdg1gf',
      amount: options.amount || 50000,
      currency: 'INR',
      name: options.name || 'Bus Booking',
      description: options.description || 'Bus seat booking',
      image: 'https://example.com/your-logo',
      order_id: options.order_id,
      handler: (response) => {
        this.handlePaymentSuccess(response);
      },
      prefill: {
        contact: options.contact || '',
        email: options.email || ''
      },
      notes: {
        booking_id: options.booking_id || 'BK' + Date.now(),
        route: options.route || 'Unknown Route',
        travel_date: options.travel_date || new Date().toLocaleDateString(),
        bus_type: options.bus_type || 'Standard',
        bus_name: options.bus_name || 'BusHub Express',
        seats: options.seats || 'A1',
        user_id: options.user_id || 'guest',
        passenger_name: options.passenger_name || 'Guest User'
      },
      theme: {
        color: '#3399cc'
      },
      modal: {
        ondismiss: function() {
          console.log('Payment modal dismissed');
        },
        escape: true,
        backdropclose: false,
        animate: true,
        height: '70%'
      }
    };
  }

  // Initialize payment with booking details
  initializePayment(bookingDetails, userDetails) {
    console.log('Initializing Razorpay payment...');
    console.log('Booking details:', bookingDetails);
    console.log('User details:', userDetails);
    
    // Check if Razorpay is loaded
    if (!window.Razorpay) {
      console.error('Razorpay SDK not loaded');
      alert('Payment gateway is not available. Please refresh the page and try again.');
      return;
    }

    console.log('Razorpay SDK loaded successfully');
    const amount = bookingDetails.amount * 100; // Convert to paise (Razorpay expects amount in paise)
    console.log('Payment amount in paise:', amount);
    
    // Update options with booking and user details
    this.options = {
      ...this.options,
      amount: amount,
      description: `Bus Booking - ${bookingDetails.from} to ${bookingDetails.to}`,
      prefill: {
        name: userDetails.name || '',
        email: userDetails.email || '',
        contact: userDetails.phone || ''
      },
      notes: {
        booking_id: bookingDetails.id || '',
        user_id: userDetails.id || '',
        route: `${bookingDetails.from} to ${bookingDetails.to}`,
        travel_date: bookingDetails.date || '',
        bus_type: bookingDetails.busType || '',
        bus_name: bookingDetails.busName || '',
        seats: bookingDetails.seats || ''
      }
    };

    // Create new Razorpay instance
    console.log('Creating Razorpay instance with options:', this.options);
    const razorpay = new window.Razorpay(this.options);
    console.log('Razorpay instance created successfully');
    
    // Open payment modal
    console.log('Opening Razorpay payment modal...');
    razorpay.open();
    console.log('Razorpay modal opened');
    
    return razorpay;
  }

  // Handle successful payment
  handlePaymentSuccess(response) {
    console.log('Payment successful:', response);
    
    // Generate unique booking ID
    const uniqueBookingId = 'BK' + Date.now() + Math.floor(Math.random() * 1000);
    
    const paymentData = {
      razorpay_payment_id: response.razorpay_payment_id,
      razorpay_order_id: response.razorpay_order_id,
      razorpay_signature: response.razorpay_signature,
      status: 'success',
      amount: this.options.amount / 100,
      currency: 'INR',
      payment_method: 'Razorpay',
      booking_id: uniqueBookingId,
      order_id: this.options.order_id,
      created_at: new Date().toISOString(),
      bookingDetails: {
        bookingId: uniqueBookingId,
        id: uniqueBookingId,
        amount: this.options.amount / 100,
        from: this.options.notes.route?.split(' to ')[0] || 'Origin',
        to: this.options.notes.route?.split(' to ')[1] || 'Destination',
        date: this.options.notes.travel_date,
        busType: this.options.notes.bus_type,
        busName: this.options.notes.bus_name,
        seats: this.options.notes.seats,
        payment_method: 'Razorpay',
        payment_status: 'COMPLETED'
      }
    };
    
    console.log('Storing payment data:', paymentData);
    
    // Save payment data in multiple places for redundancy
    localStorage.setItem('lastPayment', JSON.stringify(paymentData));
    localStorage.setItem('razorpayPaymentData', JSON.stringify(paymentData));
    localStorage.setItem('currentPaymentData', JSON.stringify({
      bookingId: uniqueBookingId,
      selectedBus: {
        name: this.options.notes.bus_name,
        from: this.options.notes.route?.split(' to ')[0] || 'Origin',
        to: this.options.notes.route?.split(' to ')[1] || 'Destination',
        date: this.options.notes.travel_date
      },
      selectedSeats: [{id: this.options.notes.seats}],
      totalPrice: this.options.amount / 100,
      paymentMethod: 'razorpay',
      verifiedBooking: {
        id: uniqueBookingId,
        passenger: {
          name: this.options.notes.passenger_name || 'Guest User',
          age: 25,
          gender: 'MALE',
          seat_number: this.options.notes.seats,
          email: this.options.prefill?.email || '',
          phone: this.options.prefill?.contact || '',
          id_proof_type: 'aadhaar',
          id_proof_number: '123456789012'
        },
        final_amount: this.options.amount / 100,
        payment_method: 'Razorpay',
        payment_status: 'COMPLETED'
      }
    }));
    
    // Update user wallet if applicable
    this.updateUserWallet(paymentData);
    
    // Get real user details for notifications
    const userData = JSON.parse(localStorage.getItem('userData') || '{}');
    const userDetails = {
      name: `${userData.firstName || ''} ${userData.lastName || ''}`.trim() || userData.email || 'Guest User',
      email: userData.email || 'guest@example.com',
      phone: userData.phone || '9999999999',
      age: userData.age || '25',
      gender: userData.gender || 'Not Specified'
    };
    
    console.log('Real user data for Razorpay:', userDetails);
    
    // Create booking details for confirmation
    const bookingDetails = {
      bookingId: uniqueBookingId,
      paymentId: response.razorpay_payment_id,
      from: paymentData.bookingDetails.from,
      to: paymentData.bookingDetails.to,
      date: paymentData.bookingDetails.date,
      time: new Date().toLocaleTimeString(),
      amount: paymentData.amount,
      busType: paymentData.bookingDetails.busType,
      busName: paymentData.bookingDetails.busName,
      seatNumber: paymentData.bookingDetails.seats,
      paymentMethod: 'Razorpay',
      status: 'confirmed',
      passengerName: userDetails.name,
      passengerEmail: userDetails.email,
      passengerPhone: userDetails.phone
    };
    
    // Save booking details
    const bookings = JSON.parse(localStorage.getItem('userBookings') || '[]');
    bookings.unshift(bookingDetails);
    localStorage.setItem('userBookings', JSON.stringify(bookings));
    
    // Send automatic booking confirmation notifications
    notificationService.sendBookingConfirmation(bookingDetails, userDetails);
    
    // Navigate to success page
    if (this.onSuccessCallback) {
      this.onSuccessCallback({
        ...paymentData,
        bookingDetails: {
          ...paymentData.bookingDetails,
          selectedBus: bookingDetails.selectedBus,
          selectedSeats: bookingDetails.selectedSeats,
          totalPrice: bookingDetails.totalPrice
        }
      });
    }
    
    // Show success message
    this.showPaymentMessage('Payment successful! Booking confirmed. Check your email and mobile for confirmation.', 'success');
  }

  // Handle payment dismissal/failure
  handlePaymentDismiss(response) {
    console.log('Payment Dismissed:', response);
    
    const paymentData = {
      status: 'dismissed',
      timestamp: new Date().toISOString(),
      amount: this.options.amount / 100
    };
    
    // Save failed payment data
    localStorage.setItem('lastPayment', JSON.stringify(paymentData));
    
    // Trigger failure callback
    if (this.onFailureCallback) {
      this.onFailureCallback(paymentData);
    }
    
    // Show failure message
    this.showPaymentMessage('Payment was cancelled. Please try again.', 'error');
  }

  // Update user wallet after successful payment
  updateUserWallet(paymentData) {
    try {
      const walletData = JSON.parse(localStorage.getItem('userWallet') || '{}');
      
      // Add transaction to wallet
      const transaction = {
        id: paymentData.razorpay_payment_id,
        type: 'debit',
        amount: paymentData.amount,
        description: `Bus booking - ${paymentData.notes.route}`,
        timestamp: paymentData.timestamp,
        status: 'success'
      };
      
      // Update wallet balance
      walletData.balance = (walletData.balance || 0) - paymentData.amount;
      walletData.totalSpent = (walletData.totalSpent || 0) + paymentData.amount;
      walletData.lastTransaction = transaction;
      
      // Add to transaction history
      if (!walletData.transactions) {
        walletData.transactions = [];
      }
      walletData.transactions.unshift(transaction);
      
      // Save updated wallet data
      localStorage.setItem('userWallet', JSON.stringify(walletData));
      
      // Update loyalty points
      this.updateLoyaltyPoints(paymentData.amount);
      
    } catch (error) {
      console.error('Error updating wallet:', error);
    }
  }

  // Update loyalty points based on payment
  updateLoyaltyPoints(amount) {
    try {
      const currentPoints = parseInt(localStorage.getItem('loyaltyPoints') || '0');
      const pointsEarned = Math.floor(amount * 0.1); // 10% of amount as points
      const newPoints = currentPoints + pointsEarned;
      
      localStorage.setItem('loyaltyPoints', newPoints.toString());
      
      // Update activity data
      const activityData = JSON.parse(localStorage.getItem('userActivity') || '{}');
      activityData.totalSpent = (activityData.totalSpent || 0) + amount;
      localStorage.setItem('userActivity', JSON.stringify(activityData));
      
    } catch (error) {
      console.error('Error updating loyalty points:', error);
    }
  }

  // Show payment message (toast or alert)
  showPaymentMessage(message, type) {
    // You can integrate with toast library here
    // For now, using alert as fallback
    if (type === 'success') {
      alert('✅ ' + message);
    } else {
      alert('❌ ' + message);
    }
  }

  // Set success callback
  onSuccess(callback) {
    this.onSuccessCallback = callback;
  }

  // Set failure callback
  onFailure(callback) {
    this.onFailureCallback = callback;
  }

  // Get payment history
  getPaymentHistory() {
    try {
      const walletData = JSON.parse(localStorage.getItem('userWallet') || '{}');
      return walletData.transactions || [];
    } catch (error) {
      console.error('Error getting payment history:', error);
      return [];
    }
  }

  // Check payment status
  getPaymentStatus(paymentId) {
    try {
      const lastPayment = JSON.parse(localStorage.getItem('lastPayment') || '{}');
      return lastPayment.razorpay_payment_id === paymentId ? lastPayment.status : 'not_found';
    } catch (error) {
      console.error('Error checking payment status:', error);
      return 'error';
    }
  }

  // Refund payment (simulation - actual refund requires server-side)
  processRefund(paymentId, amount) {
    try {
      const walletData = JSON.parse(localStorage.getItem('userWallet') || '{}');
      
      // Add refund transaction
      const refundTransaction = {
        id: 'REFUND_' + Date.now(),
        type: 'credit',
        amount: amount,
        description: `Refund for payment ${paymentId}`,
        timestamp: new Date().toISOString(),
        status: 'success',
        original_payment_id: paymentId
      };
      
      // Update wallet balance
      walletData.balance = (walletData.balance || 0) + amount;
      walletData.cashback = (walletData.cashback || 0) + amount;
      
      // Add to transaction history
      if (!walletData.transactions) {
        walletData.transactions = [];
      }
      walletData.transactions.unshift(refundTransaction);
      
      // Save updated wallet data
      localStorage.setItem('userWallet', JSON.stringify(walletData));
      
      return { success: true, transaction: refundTransaction };
      
    } catch (error) {
      console.error('Error processing refund:', error);
      return { success: false, error: error.message };
    }
  }
}

// Create singleton instance
const razorpayService = new RazorpayService();

export default razorpayService;
