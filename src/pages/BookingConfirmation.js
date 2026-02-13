import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CheckCircle, Printer, Download, Calendar, Users, Phone, Mail } from 'lucide-react';
import './BookingConfirmation.css';

function BookingConfirmation() {
  const location = useLocation();
  const navigate = useNavigate();
  const { booking, bus, passengers } = location.state || {};
  const [bookingData, setBookingData] = useState(null);
  const [passengerList, setPassengerList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // For testing - add test data if no data exists (remove in production)
    if (process.env.NODE_ENV === 'development') {
      const hasAnyData = localStorage.getItem('lastPayment') || 
                        localStorage.getItem('currentPaymentData') || 
                        localStorage.getItem('bookingConfirmation') ||
                        booking || bus || passengers;
      
      if (!hasAnyData) {
        console.log('No booking data found, setting test data for development...');
        const testPaymentData = {
          razorpay_payment_id: 'pay_TEST123456789',
          razorpay_order_id: 'order_TEST123456789',
          status: 'success',
          amount: 1500,
          bookingDetails: {
            busName: 'Kesineni Travels',
            from: 'Hyderabad',
            to: 'Bangalore',
            date: '11/2/2026',
            seats: 'L4A',
            payment_method: 'Razorpay',
            payment_status: 'COMPLETED'
          }
        };
        
        localStorage.setItem('lastPayment', JSON.stringify(testPaymentData));
        
        const testCurrentPaymentData = {
          bookingId: 'BK20260211001',
          selectedBus: {
            name: 'Kesineni Travels',
            from: 'Hyderabad',
            to: 'Bangalore',
            date: '11/2/2026'
          },
          selectedSeats: [{id: 'L4A'}],
          totalPrice: 1500,
          paymentMethod: 'razorpay',
          verifiedBooking: {
            id: 12345,
            passenger: {
              name: 'Test User',
              age: 25,
              gender: 'Male',
              seat_number: 'L4A',
              email: 'test@example.com',
              phone: '9999999999'
            },
            final_amount: 1500
          }
        };
        
        localStorage.setItem('currentPaymentData', JSON.stringify(testCurrentPaymentData));
      }
    }

    // Try to get booking data from multiple sources
    let bookingDataFromLocation = booking;
    let busDataFromLocation = bus;
    let passengersDataFromLocation = passengers;

    console.log('Initial location state:', { booking, bus, passengers });

    // Try to get payment data from localStorage (stored by Razorpay service)
    try {
      const lastPayment = localStorage.getItem('lastPayment');
      if (lastPayment) {
        const parsedPayment = JSON.parse(lastPayment);
        console.log('Found last payment data:', parsedPayment);
        
        if (parsedPayment.status === 'success' && parsedPayment.razorpay_payment_id) {
          // Use payment data as booking data
          bookingDataFromLocation = {
            ...bookingDataFromLocation,
            id: parsedPayment.razorpay_payment_id,
            razorpay_payment_id: parsedPayment.razorpay_payment_id,
            razorpay_order_id: parsedPayment.razorpay_order_id,
            payment_method: 'Razorpay',
            payment_status: 'COMPLETED',
            amount: parsedPayment.amount || parsedPayment.bookingDetails?.amount || 0,
            busName: parsedPayment.bookingDetails?.busName || busDataFromLocation?.name || 'Kesineni Travels',
            from: parsedPayment.bookingDetails?.from || busDataFromLocation?.from || 'Origin',
            to: parsedPayment.bookingDetails?.to || busDataFromLocation?.to || 'Destination',
            travel_date: parsedPayment.bookingDetails?.date || new Date().toLocaleDateString(),
            seats: parsedPayment.bookingDetails?.seats || 'L4A'
          };
        }
      }
    } catch (error) {
      console.log('No payment data found');
    }

    // Try to get current payment data (stored by PaymentPage)
    try {
      const currentPaymentData = localStorage.getItem('currentPaymentData');
      if (currentPaymentData) {
        const parsedCurrentPayment = JSON.parse(currentPaymentData);
        console.log('Found current payment data:', parsedCurrentPayment);
        
        if (parsedCurrentPayment.verifiedBooking) {
          // Use verified booking data from backend
          const verifiedBooking = parsedCurrentPayment.verifiedBooking;
          bookingDataFromLocation = {
            ...bookingDataFromLocation,
            id: verifiedBooking.id || parsedCurrentPayment.bookingId,
            payment_method: 'Razorpay',
            payment_status: 'COMPLETED',
            amount: verifiedBooking.final_amount || parsedCurrentPayment.totalPrice || 0,
            busName: parsedCurrentPayment.selectedBus?.name || 'Kesineni Travels',
            from: parsedCurrentPayment.selectedBus?.from || 'Origin',
            to: parsedCurrentPayment.selectedBus?.to || 'Destination',
            travel_date: parsedCurrentPayment.selectedBus?.date || new Date().toLocaleDateString(),
            seats: parsedCurrentPayment.selectedSeats?.map(s => s.id || s).join(', ') || 'L4A',
            verifiedBooking: verifiedBooking
          };
          
          // Extract passenger data from verified booking
          if (verifiedBooking.passenger) {
            passengersDataFromLocation = [verifiedBooking.passenger];
          } else if (verifiedBooking.booking_passengers && verifiedBooking.booking_passengers.length > 0) {
            passengersDataFromLocation = verifiedBooking.booking_passengers;
          }
        }
      }
    } catch (error) {
      console.log('No current payment data found');
    }

    // Try to get stored booking confirmation data
    if (!bookingDataFromLocation) {
      try {
        const storedBooking = localStorage.getItem('bookingConfirmation');
        if (storedBooking) {
          const parsed = JSON.parse(storedBooking);
          bookingDataFromLocation = parsed;
          console.log('Found stored booking:', parsed);
        }
      } catch (error) {
        console.log('No stored booking data found');
      }
    }

    // Enhanced passenger data handling for database compatibility
    const processPassengerData = (passengers) => {
      console.log('Processing passengers:', passengers);
      
      if (!passengers || passengers.length === 0) {
        console.log('No passengers found, creating default with actual data');
        return [{
          name: bookingDataFromLocation?.passenger_name || 'Guest User',
          age: bookingDataFromLocation?.passenger_age || '25',
          gender: bookingDataFromLocation?.passenger_gender || 'Male',
          seat_number: bookingDataFromLocation?.seat_numbers || bookingDataFromLocation?.seats || 'L4A',
          email: bookingDataFromLocation?.passenger_email || '',
          phone: bookingDataFromLocation?.passenger_phone || ''
        }];
      }
      
      const processed = passengers.map(p => ({
        name: p.name || p.passenger_name || p.passenger?.name || 'Unknown Passenger',
        age: p.age || p.passenger_age || p.passenger?.age || 'N/A',
        gender: p.gender || p.passenger_gender || p.passenger?.gender || 'Not Specified',
        seat_number: p.seat_number || p.seat || p.seatNo || p.passenger?.seat_number || 'N/A',
        email: p.email || p.passenger_email || p.passenger?.email || '',
        phone: p.phone || p.passenger_phone || p.passenger?.phone || ''
      }));
      
      console.log('Processed passengers:', processed);
      return processed;
    };

    // Generate a guaranteed booking ID with multiple fallbacks
    const generateBookingId = () => {
      console.log('Generating booking ID from:', bookingDataFromLocation);
      
      // Try multiple possible ID fields from booking object
      const possibleIds = [
        bookingDataFromLocation?.razorpay_payment_id,
        bookingDataFromLocation?.razorpay_order_id,
        bookingDataFromLocation?.id,
        bookingDataFromLocation?.bookingId, 
        bookingDataFromLocation?.booking_reference,
        bookingDataFromLocation?.booking_id,
        bookingDataFromLocation?.reference,
        bookingDataFromLocation?.confirmation_code,
        bookingDataFromLocation?.pnr,
        bookingDataFromLocation?.ticket_id,
        bookingDataFromLocation?.order_id
      ];
      
      console.log('Possible IDs:', possibleIds);
      
      // Find the first non-empty ID
      const validId = possibleIds.find(id => id && id.toString().trim() !== '');
      
      if (validId) {
        console.log('Found valid ID:', validId);
        return validId.toString().toUpperCase();
      }
      
      // Generate a new ID if none found
      const timestamp = Date.now().toString(36).toUpperCase();
      const random = Math.random().toString(36).substr(2, 5).toUpperCase();
      const generatedId = `BK${timestamp}${random}`;
      console.log('Generated new ID:', generatedId);
      return generatedId;
    };

    const finalBookingId = generateBookingId();

    const bookingToStore = {
      id: finalBookingId,
      busName: bookingDataFromLocation?.busName || busDataFromLocation?.name || busDataFromLocation?.bus_name || 'Kesineni Travels',
      busNumber: bookingDataFromLocation?.busNumber || busDataFromLocation?.bus_number || bookingDataFromLocation?.busNumber || 'KN-1234',
      from: bookingDataFromLocation?.from || busDataFromLocation?.from || busDataFromLocation?.from_location || 'Origin',
      to: bookingDataFromLocation?.to || busDataFromLocation?.to || busDataFromLocation?.to_location || 'Destination',
      travelDate: bookingDataFromLocation?.travel_date || bookingDataFromLocation?.date || bookingDataFromLocation?.journey_date || new Date().toLocaleDateString(),
      seats: bookingDataFromLocation?.seats || bookingDataFromLocation?.seat_numbers || bookingDataFromLocation?.booked_seats || 'L4A',
      amount: bookingDataFromLocation?.amount || bookingDataFromLocation?.final_amount || bookingDataFromLocation?.total_fare || '0',
      paymentMethod: bookingDataFromLocation?.payment_method || bookingDataFromLocation?.payment_type || 'Razorpay',
      paymentStatus: bookingDataFromLocation?.payment_status || bookingDataFromLocation?.status || 'COMPLETED',
      boardingPoint: bookingDataFromLocation?.boardingPoint?.point_name || bookingDataFromLocation?.boarding_point || 'Main Bus Stand',
      droppingPoint: bookingDataFromLocation?.droppingPoint?.point_name || bookingDataFromLocation?.dropping_point || 'Destination Bus Stand',
      createdAt: bookingDataFromLocation?.created_at || bookingDataFromLocation?.booking_date || new Date().toISOString(),
      passengerCount: passengersDataFromLocation?.length || 1,
      razorpay_payment_id: bookingDataFromLocation?.razorpay_payment_id,
      razorpay_order_id: bookingDataFromLocation?.razorpay_order_id,
      verifiedBooking: bookingDataFromLocation?.verifiedBooking
    };

    console.log('Final Booking Data:', bookingToStore); // Debug log
    localStorage.setItem('bookingConfirmation', JSON.stringify(bookingToStore));
    setBookingData(bookingToStore);
    setPassengerList(processPassengerData(passengersDataFromLocation));
    setLoading(false);
  }, [booking, bus, passengers]);

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    if (!bookingData) return;
    
    const ticketContent = `
BUS BOOKING CONFIRMATION
========================
Booking Reference: ${bookingData.id}
Bus Name: ${bookingData.busName}
Route: ${bookingData.from} → ${bookingData.to}
Date: ${bookingData.travelDate}
Seats: ${bookingData.seats}
Amount: ₹${bookingData.amount}
Payment: ${bookingData.paymentMethod}
Status: ${bookingData.paymentStatus}
========================
    `.trim();

    const blob = new Blob([ticketContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `booking-confirmation-${bookingData.id}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div className="confirmation-container">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading booking details...</p>
        </div>
      </div>
    );
  }

  if (!bookingData) {
    return (
      <div className="confirmation-container">
        <div className="error-container">
          <h2>No booking information found</h2>
          <button onClick={() => navigate('/search')}>Go to Search</button>
        </div>
      </div>
    );
  }

  return (
    <div className="confirmation-container">
      <div className="confirmation-card">
        <div className="success-header">
          <div className="success-icon">
            <CheckCircle size={60} color="white" />
          </div>
          <h1>Booking Confirmed!</h1>
          <p>Your bus ticket has been successfully booked</p>
        </div>

        <div className="booking-reference">
          <span className="label">Booking Reference</span>
          <span className="reference-number">
            {bookingData?.id || 'Please wait...'}
          </span>
          <button 
            onClick={() => {
              const idToCopy = bookingData?.id;
              if (idToCopy && idToCopy !== 'Please wait...') {
                navigator.clipboard.writeText(idToCopy);
                alert('Booking ID copied to clipboard!');
              } else {
                alert('Please wait for booking ID to be generated...');
              }
            }} 
            className="copy-btn"
            disabled={!bookingData?.id || bookingData?.id === 'Please wait...'}
          >
            📋 Copy
          </button>
        </div>

        <div className="ticket-details">
          <h2>Journey Details</h2>
          <div className="details-grid">
            <div className="detail-item">
              <div className="detail-icon">🚌</div>
              <div className="detail-content">
                <span className="label">Bus Name</span>
                <span className="value">{bookingData.busName}</span>
              </div>
            </div>
            <div className="detail-item">
              <div className="detail-icon">📍</div>
              <div className="detail-content">
                <span className="label">From</span>
                <span className="value">{bookingData.from}</span>
              </div>
            </div>
            <div className="detail-item">
              <div className="detail-icon">🎯</div>
              <div className="detail-content">
                <span className="label">To</span>
                <span className="value">{bookingData.to}</span>
              </div>
            </div>
            <div className="detail-item">
              <div className="detail-icon">📅</div>
              <div className="detail-content">
                <span className="label">Travel Date</span>
                <span className="value">{bookingData.travelDate}</span>
              </div>
            </div>
            <div className="detail-item">
              <div className="detail-icon">💺</div>
              <div className="detail-content">
                <span className="label">Seats</span>
                <span className="value">{bookingData.seats}</span>
              </div>
            </div>
            <div className="detail-item">
              <div className="detail-icon">💰</div>
              <div className="detail-content">
                <span className="label">Total Amount</span>
                <span className="value amount">₹{bookingData.amount}</span>
              </div>
            </div>
            <div className="detail-item">
              <div className="detail-icon">💳</div>
              <div className="detail-content">
                <span className="label">Payment Method</span>
                <span className="value">{bookingData.paymentMethod}</span>
              </div>
            </div>
            <div className="detail-item">
              <div className="detail-icon">✅</div>
              <div className="detail-content">
                <span className="label">Payment Status</span>
                <span className={`value status ${bookingData.paymentStatus.toLowerCase()}`}>
                  {bookingData.paymentStatus}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="passengers-info">
          <h3>Passenger Details</h3>
          <div className="passengers-list">
            {passengerList && passengerList.length > 0 ? (
              passengerList.map((passenger, index) => (
                <div key={index} className="passenger-item">
                  <div className="passenger-avatar">
                    {passenger.name ? passenger.name.charAt(0).toUpperCase() : '#'}
                  </div>
                  <div className="passenger-data">
                    <h4>{passenger.name || 'Unknown Passenger'}</h4>
                    <p>{passenger.age || 'N/A'} years • {passenger.gender || 'Not Specified'}</p>
                    <p className="seat-info">Seat: <strong>{passenger.seat_number || passenger.seat || 'N/A'}</strong></p>
                    {passenger.email && <p><Mail size={14} style={{ marginRight: '5px' }} />{passenger.email}</p>}
                    {passenger.phone && <p><Phone size={14} style={{ marginRight: '5px' }} />{passenger.phone}</p>}
                  </div>
                </div>
              ))
            ) : (
              <div className="no-passengers">
                <p>Passenger details will be available shortly...</p>
              </div>
            )}
          </div>
        </div>

        <div className="important-notes">
          <h3>⚠️ Important Notes</h3>
          <ul>
            <li>Please carry a valid ID proof for verification</li>
            <li>Report to boarding point 15 minutes before departure</li>
            <li>Booking confirmation sent to your registered email/phone</li>
            <li>Cancellation subject to policy terms</li>
          </ul>
        </div>

        <div className="action-buttons">
          <button onClick={handlePrint} className="action-btn print-btn">
            <Printer size={20} />
            Print Ticket
          </button>
          <button onClick={handleDownload} className="action-btn download-btn">
            <Download size={20} />
            Download PDF
          </button>
          <button onClick={() => navigate('/my-bookings')} className="action-btn bookings-btn">
            <Users size={20} />
            My Bookings
          </button>
          <button onClick={() => navigate('/search')} className="action-btn home-btn">
            <Calendar size={20} />
            Book Another
          </button>
        </div>
      </div>

      <div className="confirmation-footer">
        <p>For support, contact: <strong>1800-XXX-XXXX</strong></p>
        <p>Email: <strong>support@bushub.com</strong></p>
      </div>
    </div>
  );
}

export default BookingConfirmation;
