import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

class BackendBookingService {
  async createBooking(bookingData) {
    try {
      const response = await axios.post(`${API_BASE_URL}/bookings`, bookingData, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('userToken')}`
        }
      });
      
      console.log('Backend booking created:', response.data);
      return response.data;
    } catch (error) {
      console.error('Error creating backend booking:', error);
      throw error;
    }
  }

  async getBookingPassenger(bookingId) {
    try {
      const response = await axios.get(`${API_BASE_URL}/booking-passengers/${bookingId}`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('userToken')}`
        }
      });
      
      return response.data;
    } catch (error) {
      console.error('Error getting booking passenger:', error);
      throw error;
    }
  }

  async createPaymentOrder(bookingId, amount) {
    try {
      const response = await axios.post(`${API_BASE_URL}/payments/create-order`, {
        booking_id: bookingId,
        amount: amount
      }, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('userToken')}`
        }
      });
      
      return response.data;
    } catch (error) {
      console.error('Error creating payment order:', error);
      throw error;
    }
  }

  async verifyPayment(paymentData) {
    try {
      const response = await axios.post(`${API_BASE_URL}/payments/verify`, paymentData, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('userToken')}`
        }
      });
      
      return response.data;
    } catch (error) {
      console.error('Error verifying payment:', error);
      throw error;
    }
  }
}

const backendBookingService = new BackendBookingService();
export default backendBookingService;
