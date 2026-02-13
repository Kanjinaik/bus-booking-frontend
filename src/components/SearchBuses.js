import React from 'react';

export default function SearchBuses({ formData, setFormData, setStep }) {
  const handleSearch = () => {
    if (formData.from && formData.to && formData.date) {
      setStep(2);
    } else {
      alert('Please fill all fields');
    }
  };

  return (
    <div className="page-layout">
      <div className="page-grid">
        <div className="card">
          <h2 className="card-title">Search Buses</h2>
          <div className="form-group">
            <label>From City</label>
            <input
              type="text"
              placeholder="From City"
              value={formData.from}
              onChange={(e) => setFormData({...formData, from: e.target.value})}
            />
          </div>
          <div className="form-group">
            <label>To City</label>
            <input
              type="text"
              placeholder="To City"
              value={formData.to}
              onChange={(e) => setFormData({...formData, to: e.target.value})}
            />
          </div>
          <div className="form-group">
            <label>Select Date</label>
            <input
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({...formData, date: e.target.value})}
            />
          </div>
          <button className="btn btn-primary" onClick={handleSearch}>
            Search Buses
          </button>
        </div>
        <div className="card" style={{background: '#f0f7ff', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <div style={{textAlign: 'center', color: '#0066ff', fontSize: '14px', fontWeight: '600'}}>
            Complete your search to view available buses
          </div>
        </div>
      </div>
    </div>
  );
}
