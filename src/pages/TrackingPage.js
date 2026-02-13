import React, { useState } from 'react';

function TrackingPage() {
  const [bookingId, setBookingId] = useState('');
  const [trackingInfo, setTrackingInfo] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleTrack = async () => {
    if (!bookingId) {
      alert('Please enter a booking ID');
      return;
    }

    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setTrackingInfo({
        bookingId: bookingId,
        busNumber: 'MH-12-AB-1234',
        driverName: 'Ramesh Kumar',
        driverPhone: '+91 98765 43210',
        currentLocation: 'Pune Highway',
        estimatedArrival: '2:30 PM',
        status: 'On Time',
        progress: 65
      });
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="tracking-page">
      <div className="tracking-header">
        <h1>Track Your Bus</h1>
        <p>Enter your booking ID to track your bus in real-time</p>
      </div>

      <div className="tracking-form">
        <div className="form-group">
          <label>Booking ID</label>
          <input
            type="text"
            placeholder="Enter your booking ID"
            value={bookingId}
            onChange={(e) => setBookingId(e.target.value)}
          />
        </div>
        <button className="btn btn-primary" onClick={handleTrack} disabled={loading}>
          {loading ? 'Tracking...' : 'Track Bus'}
        </button>
      </div>

      {trackingInfo && (
        <div className="tracking-results">
          <div className="tracking-card">
            <h2>Live Tracking Information</h2>
            
            <div className="tracking-details">
              <div className="detail-row">
                <span className="label">Booking ID:</span>
                <span className="value">{trackingInfo.bookingId}</span>
              </div>
              <div className="detail-row">
                <span className="label">Bus Number:</span>
                <span className="value">{trackingInfo.busNumber}</span>
              </div>
              <div className="detail-row">
                <span className="label">Driver Name:</span>
                <span className="value">{trackingInfo.driverName}</span>
              </div>
              <div className="detail-row">
                <span className="label">Driver Phone:</span>
                <span className="value">{trackingInfo.driverPhone}</span>
              </div>
              <div className="detail-row">
                <span className="label">Current Location:</span>
                <span className="value">{trackingInfo.currentLocation}</span>
              </div>
              <div className="detail-row">
                <span className="label">Estimated Arrival:</span>
                <span className="value">{trackingInfo.estimatedArrival}</span>
              </div>
              <div className="detail-row">
                <span className="label">Status:</span>
                <span className={`value status ${trackingInfo.status.toLowerCase().replace(' ', '-')}`}>
                  {trackingInfo.status}
                </span>
              </div>
            </div>

            <div className="progress-section">
              <h3>Journey Progress</h3>
              <div className="progress-bar">
                <div 
                  className="progress-fill" 
                  style={{ width: `${trackingInfo.progress}%` }}
                ></div>
              </div>
              <p>{trackingInfo.progress}% of journey completed</p>
            </div>

            <div className="map-placeholder">
              <h3>Live Map</h3>
              <div className="map-container">
                <p>Interactive map would be displayed here</p>
                <p>Showing real-time bus location</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default TrackingPage;
