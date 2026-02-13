import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function LoginCard({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  const handleLogin = () => {
    if (onLogin) {
      onLogin({ email, password, rememberMe });
    } else {
      console.log('Login:', { email, password, rememberMe });
    }
  };

  return (
    <div className="panel">
      <div className="glass">
        <div className="form-title">Login</div>
        <div className="form-subtitle">Welcome Back!</div>
        <div style={{ marginBottom: '10px' }}>
          <label>Email</label>
          <input type="email" placeholder="Enter email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>Password</label>
          <input type="password" placeholder="Enter password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        <div className="checkbox-row">
          <label>
            <input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} />
            Remember Me
          </label>
          <a href="#forgot">Forgot Password?</a>
        </div>
        <div className="form-actions">
          <button className="btn btn-blue" onClick={handleLogin}>
            Login
          </button>
        </div>
        <div className="small-muted">
          Don't have an account? <Link to="/register">Sign Up</Link>
        </div>
      </div>
    </div>
  );
}
