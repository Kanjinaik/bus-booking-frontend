import notificationService from './notificationService';

class BookingService {
  constructor() {
    this.bookings = [];
    this.loadBookings();
  }

  // Load existing bookings from localStorage
  loadBookings() {
    try {
      const stored = localStorage.getItem('userBookings');
      if (stored) {
        this.bookings = JSON.parse(stored);
      }
    } catch (error) {
      console.error('Error loading bookings:', error);
      this.bookings = [];
    }
  }

  // Save bookings to localStorage
  saveBookings() {
    try {
      localStorage.setItem('userBookings', JSON.stringify(this.bookings));
    } catch (error) {
      console.error('Error saving bookings:', error);
    }
  }

  // Create new booking
  createBooking(bookingData, userData) {
    const booking = {
      id: 'BK' + Date.now(),
      ...bookingData,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    // Add to bookings list
    this.bookings.unshift(booking);
    this.saveBookings();

    // Get user details for notifications
    const userDetails = {
      name: `${userData.firstName || ''} ${userData.lastName || ''}`.trim() || userData.email,
      email: userData.email,
      phone: userData.phone
    };

    // Send automatic booking confirmation
    const notificationResult = notificationService.sendBookingConfirmation(booking, userDetails);

    // Schedule reminder notifications
    this.scheduleReminder(booking, userDetails);

    // Update user activity
    this.updateUserActivity(booking);

    return {
      booking,
      notifications: notificationResult
    };
  }

  // Schedule reminder notification
  scheduleReminder(booking, userDetails) {
    // In a real application, this would use a backend service or cron job
    // For demo purposes, we'll store the reminder data
    const reminderData = {
      bookingId: booking.id,
      scheduledTime: new Date(booking.date + ' ' + booking.time).getTime() - (2 * 60 * 60 * 1000), // 2 hours before
      userDetails: userDetails,
      bookingDetails: booking,
      status: 'scheduled'
    };

    const reminders = JSON.parse(localStorage.getItem('scheduledReminders') || '[]');
    reminders.push(reminderData);
    localStorage.setItem('scheduledReminders', JSON.stringify(reminders));
  }

  // Update user activity after booking
  updateUserActivity(booking) {
    try {
      const activityData = JSON.parse(localStorage.getItem('userActivity') || '{}');
      
      // Update trip statistics
      activityData.totalTrips = (activityData.totalTrips || 0) + 1;
      activityData.totalSpent = (activityData.totalSpent || 0) + booking.amount;
      
      // Add to recent activity
      if (!activityData.recentActivity) {
        activityData.recentActivity = [];
      }
      
      activityData.recentActivity.unshift({
        type: 'booking',
        title: `Trip to ${booking.to}`,
        description: `Booked bus from ${booking.from} to ${booking.to}`,
        timestamp: new Date().toISOString(),
        amount: booking.amount,
        bookingId: booking.id
      });
      
      // Keep only last 10 activities
      activityData.recentActivity = activityData.recentActivity.slice(0, 10);
      
      // Update favorite routes
      if (!activityData.favoriteRoutes) {
        activityData.favoriteRoutes = [];
      }
      
      const routeKey = `${booking.from}-${booking.to}`;
      const existingRoute = activityData.favoriteRoutes.find(r => r.route === routeKey);
      
      if (existingRoute) {
        existingRoute.count += 1;
        existingRoute.lastBooked = new Date().toISOString();
      } else {
        activityData.favoriteRoutes.push({
          route: routeKey,
          from: booking.from,
          to: booking.to,
          count: 1,
          lastBooked: new Date().toISOString()
        });
      }
      
      // Sort by count and keep top 5
      activityData.favoriteRoutes.sort((a, b) => b.count - a.count);
      activityData.favoriteRoutes = activityData.favoriteRoutes.slice(0, 5);
      
      localStorage.setItem('userActivity', JSON.stringify(activityData));
      
    } catch (error) {
      console.error('Error updating user activity:', error);
    }
  }

  // Cancel booking
  cancelBooking(bookingId, reason = '') {
    const bookingIndex = this.bookings.findIndex(b => b.id === bookingId);
    
    if (bookingIndex === -1) {
      return { success: false, error: 'Booking not found' };
    }

    const booking = this.bookings[bookingIndex];
    booking.status = 'cancelled';
    booking.cancellationReason = reason;
    booking.cancelledAt = new Date().toISOString();

    this.saveBookings();

    // Process refund
    const refundResult = this.processRefund(booking);

    // Send cancellation notification
    const userData = JSON.parse(localStorage.getItem('userData') || '{}');
    const userDetails = {
      name: `${userData.firstName || ''} ${userData.lastName || ''}`.trim() || userData.email,
      email: userData.email,
      phone: userData.phone
    };

    this.sendCancellationNotification(booking, userDetails, refundResult);

    return {
      success: true,
      booking,
      refund: refundResult
    };
  }

  // Process refund for cancelled booking
  processRefund(booking) {
    try {
      const walletData = JSON.parse(localStorage.getItem('userWallet') || '{}');
      
      // Add refund to wallet
      const refundTransaction = {
        id: 'REFUND_' + Date.now(),
        type: 'credit',
        amount: booking.amount,
        description: `Refund for cancelled booking ${booking.id}`,
        timestamp: new Date().toISOString(),
        status: 'success',
        original_booking_id: booking.id
      };

      // Update wallet balance
      walletData.balance = (walletData.balance || 0) + booking.amount;
      walletData.cashback = (walletData.cashback || 0) + booking.amount;
      
      // Add to transaction history
      if (!walletData.transactions) {
        walletData.transactions = [];
      }
      walletData.transactions.unshift(refundTransaction);
      
      // Save updated wallet data
      localStorage.setItem('userWallet', JSON.stringify(walletData));

      return { success: true, transaction: refundTransaction, amount: booking.amount };
      
    } catch (error) {
      console.error('Error processing refund:', error);
      return { success: false, error: error.message };
    }
  }

  // Send cancellation notification
  sendCancellationNotification(booking, userDetails, refundResult) {
    // Browser notification
    notificationService.sendBrowserNotification('Booking Cancelled', {
      body: `Your booking ${booking.id} has been cancelled. Refund of ₹${booking.amount} processed.`,
      icon: '/cancel-icon.png',
      tag: `cancel-${booking.id}`
    });

    // Email notification
    const emailSubject = `Booking Cancelled - BusHub`;
    const emailMessage = `
Dear ${userDetails.name || 'Customer'},

Your booking has been cancelled as requested.

Cancellation Details:
- Booking ID: ${booking.id}
- Route: ${booking.from} to ${booking.to}
- Date: ${booking.date}
- Time: ${booking.time}
- Refund Amount: ₹${booking.amount}
- Refund Status: ${refundResult.success ? 'Processed' : 'Failed'}

${refundResult.success ? 'The refund has been credited to your wallet.' : 'Please contact support for refund assistance.'}

If you didn't request this cancellation, please contact our support team immediately.

Best regards,
BusHub Team
    `;

    notificationService.sendEmailNotification(userDetails.email, emailSubject, emailMessage, booking);

    // SMS notification
    const smsMessage = `BusHub: Your booking ${booking.id} has been cancelled. Refund of ₹${booking.amount} processed.`;
    notificationService.sendSMSNotification(userDetails.phone, smsMessage, booking);
  }

  // Get booking by ID
  getBooking(bookingId) {
    return this.bookings.find(b => b.id === bookingId);
  }

  // Get all bookings
  getAllBookings() {
    return this.bookings;
  }

  // Get upcoming bookings
  getUpcomingBookings() {
    const now = new Date();
    return this.bookings.filter(booking => {
      const bookingDateTime = new Date(booking.date + ' ' + booking.time);
      return bookingDateTime > now && booking.status === 'confirmed';
    });
  }

  // Get past bookings
  getPastBookings() {
    const now = new Date();
    return this.bookings.filter(booking => {
      const bookingDateTime = new Date(booking.date + ' ' + booking.time);
      return bookingDateTime <= now || booking.status === 'cancelled';
    });
  }

  // Search bookings
  searchBookings(query) {
    const lowerQuery = query.toLowerCase();
    return this.bookings.filter(booking => 
      booking.id.toLowerCase().includes(lowerQuery) ||
      booking.from.toLowerCase().includes(lowerQuery) ||
      booking.to.toLowerCase().includes(lowerQuery) ||
      booking.status.toLowerCase().includes(lowerQuery)
    );
  }

  // Get booking statistics
  getBookingStats() {
    const totalBookings = this.bookings.length;
    const confirmedBookings = this.bookings.filter(b => b.status === 'confirmed').length;
    const cancelledBookings = this.bookings.filter(b => b.status === 'cancelled').length;
    const totalSpent = this.bookings
      .filter(b => b.status === 'confirmed')
      .reduce((sum, b) => sum + b.amount, 0);

    return {
      total: totalBookings,
      confirmed: confirmedBookings,
      cancelled: cancelledBookings,
      totalSpent: totalSpent,
      averageSpent: confirmedBookings > 0 ? totalSpent / confirmedBookings : 0
    };
  }
}

// Create singleton instance
const bookingService = new BookingService();

export default bookingService;
