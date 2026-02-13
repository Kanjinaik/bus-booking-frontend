// Notification Service for Automatic Booking Confirmations
class NotificationService {
  constructor() {
    this.isSupported = this.checkNotificationSupport();
    this.permission = 'default';
    this.requestPermission();
  }

  // Check if browser supports notifications
  checkNotificationSupport() {
    return 'Notification' in window && 'serviceWorker' in navigator && 'PushManager' in window;
  }

  // Request notification permission
  async requestPermission() {
    if (!this.isSupported) {
      console.log('Notifications not supported');
      return false;
    }

    try {
      const permission = await Notification.requestPermission();
      this.permission = permission;
      return permission === 'granted';
    } catch (error) {
      console.error('Error requesting notification permission:', error);
      return false;
    }
  }

  // Send browser notification
  sendBrowserNotification(title, options = {}) {
    if (!this.isSupported || this.permission !== 'granted') {
      return false;
    }

    try {
      const notification = new Notification(title, {
        icon: '/favicon.ico',
        badge: '/favicon.ico',
        vibrate: [200, 100, 200],
        requireInteraction: true,
        ...options
      });

      // Auto-close after 5 seconds
      setTimeout(() => {
        notification.close();
      }, 5000);

      return true;
    } catch (error) {
      console.error('Error sending browser notification:', error);
      return false;
    }
  }

  // Send email notification (simulation - requires backend)
  sendEmailNotification(userEmail, subject, message, bookingDetails) {
    // In a real application, this would make an API call to your backend
    // For now, we'll simulate and store the email data
    
    const emailData = {
      to: userEmail,
      subject: subject,
      message: message,
      bookingDetails: bookingDetails,
      timestamp: new Date().toISOString(),
      type: 'booking_confirmation'
    };

    // Store email notification in localStorage for demo purposes
    const notifications = JSON.parse(localStorage.getItem('emailNotifications') || '[]');
    notifications.push(emailData);
    localStorage.setItem('emailNotifications', JSON.stringify(notifications));

    console.log('Email notification sent (simulated):', emailData);
    return true;
  }

  // Send SMS notification (simulation - requires SMS service)
  sendSMSNotification(userPhone, message, bookingDetails) {
    // In a real application, this would make an API call to SMS service like Twilio
    // For now, we'll simulate and store the SMS data
    
    const smsData = {
      to: userPhone,
      message: message,
      bookingDetails: bookingDetails,
      timestamp: new Date().toISOString(),
      type: 'booking_confirmation'
    };

    // Store SMS notification in localStorage for demo purposes
    const notifications = JSON.parse(localStorage.getItem('smsNotifications') || '[]');
    notifications.push(smsData);
    localStorage.setItem('smsNotifications', JSON.stringify(notifications));

    console.log('SMS notification sent (simulated):', smsData);
    return true;
  }

  // Send booking confirmation notifications
  sendBookingConfirmation(bookingDetails, userDetails) {
    const { email, phone } = userDetails;
    const { bookingId, from, to, date, time, amount, busType, seatNumber } = bookingDetails;

    // Browser notification
    this.sendBrowserNotification('Booking Confirmed! 🎉', {
      body: `Your bus from ${from} to ${to} on ${date} at ${time} has been confirmed. Seat: ${seatNumber}`,
      icon: '/bus-icon.png',
      tag: `booking-${bookingId}`,
      actions: [
        {
          action: 'view-ticket',
          title: 'View Ticket'
        },
        {
          action: 'track-bus',
          title: 'Track Bus'
        }
      ]
    });

    // Email notification
    const emailSubject = `BusHub Booking Confirmed - ${bookingId}`;
    const emailMessage = `
Dear ${userDetails.name || 'Customer'},

Your bus booking has been confirmed!

Booking Details:
- Booking ID: ${bookingId}
- Route: ${from} to ${to}
- Date: ${date}
- Time: ${time}
- Bus Type: ${busType}
- Seat Number: ${seatNumber}
- Amount Paid: ₹${amount}

Please arrive at the boarding point 15 minutes before departure.

Thank you for choosing BusHub!

Best regards,
BusHub Team
    `;

    this.sendEmailNotification(email, emailSubject, emailMessage, bookingDetails);

    // SMS notification
    const smsMessage = `BusHub: Your booking ${bookingId} from ${from} to ${to} on ${date} at ${time} is confirmed. Seat: ${seatNumber}. Amount: ₹${amount}. Happy journey!`;
    this.sendSMSNotification(phone, smsMessage, bookingDetails);

    // Store notification in user notifications
    const userNotifications = JSON.parse(localStorage.getItem('userNotifications') || '{}');
    const notification = {
      id: Date.now(),
      type: 'booking_confirmation',
      title: 'Booking Confirmed',
      message: `Your bus from ${from} to ${to} has been confirmed`,
      timestamp: new Date().toISOString(),
      read: false,
      bookingId: bookingId
    };

    if (!userNotifications.booking) {
      userNotifications.booking = [];
    }
    userNotifications.booking.unshift(notification);
    localStorage.setItem('userNotifications', JSON.stringify(userNotifications));

    return {
      browser: true,
      email: true,
      sms: true
    };
  }

  // Send payment confirmation notifications
  sendPaymentConfirmation(paymentDetails, userDetails) {
    const { email, phone } = userDetails;
    const { paymentId, amount, bookingId, method } = paymentDetails;

    // Browser notification
    this.sendBrowserNotification('Payment Successful! 💳', {
      body: `Payment of ₹${amount} for booking ${bookingId} has been received via ${method}`,
      icon: '/payment-icon.png',
      tag: `payment-${paymentId}`
    });

    // Email notification
    const emailSubject = `Payment Received - BusHub`;
    const emailMessage = `
Dear ${userDetails.name || 'Customer'},

Your payment has been successfully processed!

Payment Details:
- Payment ID: ${paymentId}
- Booking ID: ${bookingId}
- Amount: ₹${amount}
- Payment Method: ${method}
- Date: ${new Date().toLocaleDateString()}

Thank you for your payment!

Best regards,
BusHub Team
    `;

    this.sendEmailNotification(email, emailSubject, emailMessage, paymentDetails);

    // SMS notification
    const smsMessage = `BusHub: Payment of ₹${amount} for booking ${bookingId} received successfully. Thank you!`;
    this.sendSMSNotification(phone, smsMessage, paymentDetails);

    return {
      browser: true,
      email: true,
      sms: true
    };
  }

  // Send booking reminder notifications
  sendBookingReminder(bookingDetails, userDetails) {
    const { email, phone } = userDetails;
    const { bookingId, from, to, date, time, seatNumber } = bookingDetails;

    // Browser notification
    this.sendBrowserNotification('Journey Reminder! 🚌', {
      body: `Your bus from ${from} to ${to} is scheduled for ${date} at ${time}. Seat: ${seatNumber}`,
      icon: '/reminder-icon.png',
      tag: `reminder-${bookingId}`
    });

    // Email notification
    const emailSubject = `Journey Reminder - BusHub`;
    const emailMessage = `
Dear ${userDetails.name || 'Customer'},

This is a reminder for your upcoming journey!

Journey Details:
- Booking ID: ${bookingId}
- Route: ${from} to ${to}
- Date: ${date}
- Time: ${time}
- Seat Number: ${seatNumber}

Please arrive at the boarding point 15 minutes before departure.

Have a safe journey!

Best regards,
BusHub Team
    `;

    this.sendEmailNotification(email, emailSubject, emailMessage, bookingDetails);

    // SMS notification
    const smsMessage = `BusHub Reminder: Your bus from ${from} to ${to} on ${date} at ${time}. Seat: ${seatNumber}. Don't be late!`;
    this.sendSMSNotification(phone, smsMessage, bookingDetails);

    return {
      browser: true,
      email: true,
      sms: true
    };
  }

  // Get notification history
  getNotificationHistory(type = 'all') {
    try {
      const emailNotifications = JSON.parse(localStorage.getItem('emailNotifications') || '[]');
      const smsNotifications = JSON.parse(localStorage.getItem('smsNotifications') || '[]');
      
      if (type === 'email') return emailNotifications;
      if (type === 'sms') return smsNotifications;
      
      return {
        email: emailNotifications,
        sms: smsNotifications
      };
    } catch (error) {
      console.error('Error getting notification history:', error);
      return { email: [], sms: [] };
    }
  }

  // Mark notification as read
  markAsRead(notificationId, type = 'booking') {
    try {
      const userNotifications = JSON.parse(localStorage.getItem('userNotifications') || '{}');
      
      if (userNotifications[type]) {
        const notification = userNotifications[type].find(n => n.id === notificationId);
        if (notification) {
          notification.read = true;
          localStorage.setItem('userNotifications', JSON.stringify(userNotifications));
          return true;
        }
      }
      
      return false;
    } catch (error) {
      console.error('Error marking notification as read:', error);
      return false;
    }
  }

  // Get unread notification count
  getUnreadCount() {
    try {
      const userNotifications = JSON.parse(localStorage.getItem('userNotifications') || '{}');
      let unreadCount = 0;
      
      Object.values(userNotifications).forEach(notifications => {
        if (Array.isArray(notifications)) {
          unreadCount += notifications.filter(n => !n.read).length;
        }
      });
      
      return unreadCount;
    } catch (error) {
      console.error('Error getting unread count:', error);
      return 0;
    }
  }
}

// Create singleton instance
const notificationService = new NotificationService();

export default notificationService;
