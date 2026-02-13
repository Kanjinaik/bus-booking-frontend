import React from 'react';

export default function BusResults({ formData, setFormData, setStep }) {
  const buses = [
    { id: 1, name: 'Express Travels', departure: '10:00 PM', arrival: '6:00 AM', price: 899 },
    { id: 2, name: 'Express Travels', departure: '10:00 PM', arrival: '6:00 AM', price: 899 },
    { id: 3, name: 'Express Travels', departure: '10:00 PM', arrival: '6:00 AM', price: 899 }
  ];

  const selectBus = (bus) => {
    setFormData({...formData, selectedBus: bus});
    setStep(3);
  };

  return (
    <div className="page-layout">
      <div className="page-grid">
        <div className="card">
          <h2 className="card-title">Available Buses</h2>
          {buses.map((bus) => (
            <div key={bus.id} className="bus-item" onClick={() => selectBus(bus)}>
              <div className="bus-info">
                <h4>{bus.name}</h4>
                <p>{bus.departure} → {bus.arrival}</p>
              </div>
              <div className="bus-price">₹{bus.price}</div>
              <button className="btn btn-primary" style={{width: '120px', padding: '8px 16px', fontSize: '12px'}}>
                Select Seats
              </button>
            </div>
          ))}
        </div>
        <div className="card">
          <h3 style={{color: '#1f2937', marginBottom: '16px'}}>Trip Summary</h3>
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
        </div>
      </div>
    </div>
  );
}
