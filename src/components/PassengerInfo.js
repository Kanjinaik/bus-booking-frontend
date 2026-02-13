import React from 'react';

export default function PassengerInfo({ formData, setFormData, setStep }) {
  const handleChange = (field, value) => {
    setFormData({
      ...formData,
      passengers: {
        ...formData.passengers,
        [field]: value
      }
    });
  };

  const handleProceed = () => {
    const { name, age, gender, mobile } = formData.passengers;
    if (name && age && gender && mobile) {
      setStep(5);
    } else {
      alert('Please fill all passenger details');
    }
  };

  return (
    <div className="page-layout">
      <div className="page-grid">
        <div className="card">
          <h2 className="card-title">Passenger Details</h2>
          <div className="form-group">
            <label>Passenger Name</label>
            <input
              type="text"
              placeholder="Enter full name"
              value={formData.passengers.name}
              onChange={(e) => handleChange('name', e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>Age</label>
            <input
              type="number"
              placeholder="Enter age"
              value={formData.passengers.age}
              onChange={(e) => handleChange('age', e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>Gender</label>
            <select value={formData.passengers.gender} onChange={(e) => handleChange('gender', e.target.value)}>
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div className="form-group">
            <label>Mobile Number</label>
            <input
              type="tel"
              placeholder="Enter mobile number"
              value={formData.passengers.mobile}
              onChange={(e) => handleChange('mobile', e.target.value)}
            />
          </div>
          <div className="button-group">
            <button className="btn btn-secondary" onClick={() => setStep(3)}>Back</button>
            <button className="btn btn-primary" onClick={handleProceed}>Proceed to Book</button>
          </div>
        </div>
        <div className="card">
          <h3 style={{color: '#1f2937', marginBottom: '16px'}}>Booking Details</h3>
          <div className="summary-item">
            <span className="summary-label">Bus:</span>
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
            <span className="summary-label">Seats:</span>
            <span className="summary-value">{formData.selectedSeats.map(s => s.number).join(', ')}</span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Fare:</span>
            <span className="summary-value">₹{formData.selectedBus?.price * formData.selectedSeats.length}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
