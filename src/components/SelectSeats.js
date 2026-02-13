import React from 'react';

export default function SelectSeats({ formData, setFormData, setStep }) {
  const seats = Array.from({ length: 40 }, (_, i) => ({
    id: i + 1,
    number: `${Math.floor(i / 5) + 1}${String.fromCharCode(65 + (i % 5))}`,
    booked: Math.random() > 0.7
  }));

  const toggleSeat = (seatId) => {
    const isDuplicate = formData.selectedSeats.some(s => s.id === seatId);
    if (isDuplicate) {
      setFormData({
        ...formData,
        selectedSeats: formData.selectedSeats.filter(s => s.id !== seatId)
      });
    } else {
      const seat = seats.find(s => s.id === seatId);
      if (!seat.booked) {
        setFormData({
          ...formData,
          selectedSeats: [...formData.selectedSeats, seat]
        });
      }
    }
  };

  const handleContinue = () => {
    if (formData.selectedSeats.length > 0) {
      setStep(4);
    } else {
      alert('Please select at least one seat');
    }
  };

  return (
    <div className="page-layout">
      <div className="page-grid">
        <div className="card">
          <h2 className="card-title">Select Your Seats</h2>
          <div className="seat-grid">
            {seats.map((seat) => (
              <div
                key={seat.id}
                className={`seat ${seat.booked ? 'seat-booked' : ''} ${formData.selectedSeats.some(s => s.id === seat.id) ? 'seat-selected' : ''}`}
                onClick={() => !seat.booked && toggleSeat(seat.id)}
              >
                {seat.number}
              </div>
            ))}
          </div>
          <div className="button-group">
            <button className="btn btn-secondary" onClick={() => setStep(2)}>Back</button>
            <button className="btn btn-primary" onClick={handleContinue}>Continue</button>
          </div>
        </div>
        <div className="card">
          <h3 style={{color: '#1f2937', marginBottom: '16px'}}>Selected Seats</h3>
          <div className="summary-item">
            <span className="summary-label">Bus:</span>
            <span className="summary-value">{formData.selectedBus?.name}</span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Seats:</span>
            <span className="summary-value">{formData.selectedSeats.map(s => s.number).join(', ')}</span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Seats Count:</span>
            <span className="summary-value">{formData.selectedSeats.length}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
