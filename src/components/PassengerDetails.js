import React, { useState } from 'react';

export default function PassengerDetails() {
  const [fullName, setFullName] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('male');
  const [idProof, setIdProof] = useState('');
  const [contact, setContact] = useState('');

  const handleNext = () => {
    console.log('Passenger Details:', { fullName, age, gender, idProof, contact });
  };

  return (
    <div className="panel">
      <div className="glass">
        <div className="form-title">Passenger Details</div>
        <div style={{ marginBottom: '10px' }}>
          <label>Full Name</label>
          <input placeholder="Enter full name" value={fullName} onChange={(e) => setFullName(e.target.value)} />
        </div>
        <div className="form-row" style={{ marginBottom: '10px' }}>
          <div className="field">
            <label>Age</label>
            <select value={age} onChange={(e) => setAge(e.target.value)}>
              <option value="">Select Age</option>
              <option value="18">18</option>
              <option value="25">25</option>
              <option value="30">30</option>
              <option value="40">40</option>
            </select>
          </div>
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>Gender</label>
          <div className="radio-row">
            <label>
              <input type="radio" name="gender" value="male" checked={gender === 'male'} onChange={(e) => setGender(e.target.value)} />
              Male
            </label>
            <label>
              <input type="radio" name="gender" value="female" checked={gender === 'female'} onChange={(e) => setGender(e.target.value)} />
              Female
            </label>
          </div>
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>ID Proof</label>
          <select value={idProof} onChange={(e) => setIdProof(e.target.value)}>
            <option value="">Select ID Proof</option>
            <option value="passport">Passport</option>
            <option value="license">Driver License</option>
            <option value="aadhar">Aadhar Card</option>
          </select>
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>Contact Number</label>
          <input placeholder="Enter contact number" value={contact} onChange={(e) => setContact(e.target.value)} />
        </div>
        <div className="form-actions">
          <button className="btn btn-blue" onClick={handleNext}>
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
