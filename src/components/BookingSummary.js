import React from 'react';

export default function BookingSummary({ formData, setStep }) {
  const totalFare = formData.selectedBus?.price * formData.selectedSeats.length;

  const handleConfirm = () => {
    alert('Booking confirmed! Thank you for your reservation.');
    setStep(1);
  };

  return (
    <div className="page-layout">
      <div className="page-grid">
        <div className="card">
          <div className="success-badge">Booking Summary</div>
          <h3 style={{color: '#1f2937', marginBottom: '20px', textAlign: 'center'}}>Your Booking</h3>
          
          <div className="summary-item">
            <span className="summary-label">Bus Name:</span>
            <span className="summary-value">{formData.selectedBus?.name}</span>
          </div>
          <div className="summary-item">
            <span className="summary-label">From:</span>
            <span className="summary-value">{formData.from}</span>
          </div>
          <div className="summary-item">
            <span className="summary-label">To:</span>
            <span className="summary-value">{formData.to}</span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Date:</span>
            <span className="summary-value">{formData.date}</span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Departure:</span>
            <span className="summary-value">{formData.selectedBus?.departure}</span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Arrival:</span>
            <span className="summary-value">{formData.selectedBus?.arrival}</span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Passenger:</span>
            <span className="summary-value">{formData.passengers.name}</span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Seats:</span>
            <span className="summary-value">{formData.selectedSeats.map(s => s.number).join(', ')}</span>
          </div>

          <div className="total-fare">
            <span>Total Fare:</span>
            <span>₹{totalFare}</span>
          </div>

          <div className="button-group">
            <button className="btn btn-secondary" onClick={() => setStep(4)}>Edit Details</button>
            <button className="btn btn-primary" onClick={handleConfirm}>Confirm Booking</button>
          </div>
        </div>
        <div className="card" style={{background: '#f0f7ff', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <div style={{textAlign: 'center'}}>
            <div style={{fontSize: '48px', marginBottom: '12px'}}>✓</div>
            <div style={{color: '#0066ff', fontSize: '16px', fontWeight: '600', marginBottom: '8px'}}>Ready to Confirm</div>
            <div style={{color: '#6b7280', fontSize: '13px'}}>Review your booking details and confirm to complete your reservation.</div>
          </div>
        </div>
      </div>
    </div>
  );
}
