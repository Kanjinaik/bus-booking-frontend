import React, { useState } from 'react';
import image from '../assets/hero-bg.jpg';

export default function HeroSearch() {
  const [fromCity, setFromCity] = useState('');
  const [toCity, setToCity] = useState('');
  const [date, setDate] = useState('');

  const handleSearch = () => {
    console.log('Searching buses:', { fromCity, toCity, date });
  };

  return (
    <div className="panel">
      <div className="glass">
        <div className="hero-title">Search Buses</div>
        <div className="form-row">
          <div className="field">
            <label>From</label>
            <select value={fromCity} onChange={(e) => setFromCity(e.target.value)}>
              <option value="">Select City</option>
              <option value="NYC">New York</option>
              <option value="LA">Los Angeles</option>
              <option value="CHI">Chicago</option>
            </select>
          </div>
          <div className="field">
            <label>To</label>
            <select value={toCity} onChange={(e) => setToCity(e.target.value)}>
              <option value="">Select City</option>
              <option value="NYC">New York</option>
              <option value="LA">Los Angeles</option>
              <option value="CHI">Chicago</option>
            </select>
          </div>
        </div>
        <div className="form-row">
          <div className="field">
            <label>Journey Date</label>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
        </div>
        <div className="form-actions">
          <button className="btn btn-orange" onClick={handleSearch}>
            Search Buses
          </button>
        </div>
        <div className="small-muted">✓ Easy Booking · ✓ Affordable Prices · ✓ 24/7 Support</div>
      </div>
    </div>
  );
}
