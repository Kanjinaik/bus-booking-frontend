import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function MyBookingsPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('upcoming');

  // Sample booking data
  const upcomingBookings = [
    {
      id: 'BK001',
      busName: 'Express Travels',
      from: 'Mumbai',
      to: 'Pune',
      date: '2024-02-15',
      time: '08:00 AM',
      seatNumbers: ['A1', 'A2'],
      totalAmount: 1200,
      status: 'Confirmed'
    },
    {
      id: 'BK002',
      busName: 'Royal Bus',
      from: 'Pune',
      to: 'Nashik',
      date: '2024-02-18',
      time: '02:30 PM',
      seatNumbers: ['B3'],
      totalAmount: 800,
      status: 'Confirmed'
    }
  ];

  const pastBookings = [
    {
      id: 'BK003',
      busName: 'City Link',
      from: 'Mumbai',
      to: 'Goa',
      date: '2024-01-20',
      time: '06:00 AM',
      seatNumbers: ['C1', 'C2'],
      totalAmount: 2500,
      status: 'Completed'
    },
    {
      id: 'BK004',
      busName: 'Highway Express',
      from: 'Delhi',
      to: 'Jaipur',
      date: '2024-01-10',
      time: '10:00 AM',
      seatNumbers: ['D4'],
      totalAmount: 1500,
      status: 'Completed'
    }
  ];

  const cancelledBookings = [
    {
      id: 'BK005',
      busName: 'Fast Travel',
      from: 'Bangalore',
      to: 'Chennai',
      date: '2024-02-05',
      time: '09:00 AM',
      seatNumbers: ['E1', 'E2'],
      totalAmount: 1800,
      status: 'Cancelled'
    }
  ];

  const bookings = activeTab === 'upcoming' ? upcomingBookings : 
                   activeTab === 'past' ? pastBookings : cancelledBookings;

  const handleTrackBus = (bookingId) => {
    navigate('/tracking', { state: { bookingId } });
  };

  const handleCancelBooking = (bookingId) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      alert(`Booking ${bookingId} cancelled successfully`);
      // Update booking status logic here
    }
  };

  const handleDownloadTicket = (bookingId) => {
    alert(`Downloading ticket for booking ${bookingId}`);
    // Download ticket logic here
  };

  return (
    <div className="my-bookings-page">
      <div className="bookings-header">
        <h1>My Bookings</h1>
        <p>Manage all your bus bookings in one place</p>
      </div>

      <div className="booking-tabs">
        <button 
          className={`tab-btn ${activeTab === 'upcoming' ? 'active' : ''}`}
          onClick={() => setActiveTab('upcoming')}
        >
          Upcoming ({upcomingBookings.length})
        </button>
        <button 
          className={`tab-btn ${activeTab === 'past' ? 'active' : ''}`}
          onClick={() => setActiveTab('past')}
        >
          Past ({pastBookings.length})
        </button>
        <button 
          className={`tab-btn ${activeTab === 'cancelled' ? 'active' : ''}`}
          onClick={() => setActiveTab('cancelled')}
        >
          Cancelled ({cancelledBookings.length})
        </button>
      </div>

      <div className="bookings-list">
        {bookings.length === 0 ? (
          <div className="no-bookings">
            <p>No {activeTab} bookings found</p>
          </div>
        ) : (
          bookings.map((booking) => (
            <div key={booking.id} className="booking-card">
              <div className="booking-header-info">
                <div className="booking-id">
                  <h3>Booking ID: {booking.id}</h3>
                  <span className={`status-badge ${booking.status.toLowerCase()}`}>
                    {booking.status}
                  </span>
                </div>
                <div className="booking-amount">
                  <p>Total Amount</p>
                  <h3>₹{booking.totalAmount}</h3>
                </div>
              </div>

              <div className="booking-details">
                <div className="route-info">
                  <div className="location">
                    <h4>{booking.from}</h4>
                    <p>Departure</p>
                  </div>
                  <div className="arrow">→</div>
                  <div className="location">
                    <h4>{booking.to}</h4>
                    <p>Arrival</p>
                  </div>
                </div>

                <div className="trip-info">
                  <div className="info-item">
                    <span className="label">Bus:</span>
                    <span className="value">{booking.busName}</span>
                  </div>
                  <div className="info-item">
                    <span className="label">Date:</span>
                    <span className="value">{booking.date}</span>
                  </div>
                  <div className="info-item">
                    <span className="label">Time:</span>
                    <span className="value">{booking.time}</span>
                  </div>
                  <div className="info-item">
                    <span className="label">Seats:</span>
                    <span className="value">{booking.seatNumbers.join(', ')}</span>
                  </div>
                </div>
              </div>

              <div className="booking-actions">
                {booking.status === 'Confirmed' && (
                  <>
                    <button 
                      className="btn btn-primary"
                      onClick={() => handleTrackBus(booking.id)}
                    >
                      Track Bus
                    </button>
                    <button 
                      className="btn btn-secondary"
                      onClick={() => handleDownloadTicket(booking.id)}
                    >
                      Download Ticket
                    </button>
                    <button 
                      className="btn btn-danger"
                      onClick={() => handleCancelBooking(booking.id)}
                    >
                      Cancel Booking
                    </button>
                  </>
                )}
                {booking.status === 'Completed' && (
                  <button 
                    className="btn btn-secondary"
                    onClick={() => handleDownloadTicket(booking.id)}
                  >
                    View Ticket
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
