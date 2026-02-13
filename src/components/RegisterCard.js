import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function RegisterCard({ onRegister }) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSignUp = () => {
    if (password !== confirmPassword) {
      alert('Passwords do not match!');
      return;
    }
    if (onRegister) {
      onRegister({ fullName, email, phone, password });
    } else {
      console.log('Sign up:', { fullName, email, phone, password });
    }
  };

  return (
    <div className="panel">
      <div className="glass">
        <div className="form-title">Register</div>
        <div className="form-subtitle">Create an Account</div>
        <div style={{ marginBottom: '8px' }}>
          <label>Full Name</label>
          <input placeholder="Enter full name" value={fullName} onChange={(e) => setFullName(e.target.value)} />
        </div>
        <div style={{ marginBottom: '8px' }}>
          <label>Email Address</label>
          <input type="email" placeholder="Enter email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div style={{ marginBottom: '8px' }}>
          <label>Phone Number</label>
          <input placeholder="Enter phone number" value={phone} onChange={(e) => setPhone(e.target.value)} />
        </div>
        <div style={{ marginBottom: '8px' }}>
          <label>Password</label>
          <input type="password" placeholder="Enter password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        <div style={{ marginBottom: '8px' }}>
          <label>Confirm Password</label>
          <input type="password" placeholder="Confirm password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
        </div>
        <div className="form-actions">
          <button className="btn btn-orange" onClick={handleSignUp}>
            Sign Up
          </button>
        </div>
        <div className="small-muted">
          Already have an account? <Link to="/login">Login</Link>
        </div>
      </div>
    </div>
  );
}
