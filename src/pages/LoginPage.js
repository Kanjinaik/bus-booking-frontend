import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock, Mail, User, AlertCircle, CheckCircle, Bus } from 'lucide-react';
import { Container, Card, Button, Input } from '../styles/DesignSystem';
import '../styles/LoginPage.css';

export default function LoginPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [socialLoading, setSocialLoading] = useState('');

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      // Check if user exists in localStorage (for demo purposes)
      const storedUser = localStorage.getItem('userData');
      let userData;
      
      if (storedUser) {
        userData = JSON.parse(storedUser);
        // Update last login
        userData.lastLogin = new Date().toISOString();
      } else {
        // Create new user profile for login user
        userData = {
          firstName: 'User',
          lastName: 'Account',
          email: formData.email,
          phone: '',
          dateOfBirth: '',
          gender: '',
          address: '',
          emergencyContact: '',
          emergencyName: '',
          createdAt: new Date().toISOString(),
          lastLogin: new Date().toISOString(),
          loyaltyPoints: 50 // Give login users 50 loyalty points
        };
      }
      
      // Save to localStorage for real-time profile usage
      localStorage.setItem('userToken', 'mock-jwt-token');
      localStorage.setItem('userData', JSON.stringify(userData));
      
      // Set loyalty points if not exists
      if (!localStorage.getItem('loyaltyPoints')) {
        localStorage.setItem('loyaltyPoints', userData.loyaltyPoints.toString());
      }
      
      // Set default preferences if not exists
      if (!localStorage.getItem('userPreferences')) {
        const defaultPreferences = {
          language: 'english',
          currency: 'INR',
          theme: 'light',
          autoSave: true,
          twoFactorAuth: false,
          profileVisibility: 'public',
          locationServices: true,
          dataAnalytics: true,
          defaultPayment: 'card',
          savePaymentMethods: true,
          quickPayment: false,
          preferredSeat: 'any',
          busType: 'any',
          travelReminders: true
        };
        localStorage.setItem('userPreferences', JSON.stringify(defaultPreferences));
      }
      
      // Set default notifications if not exists
      if (!localStorage.getItem('userNotifications')) {
        const defaultNotifications = {
          email: true,
          sms: true,
          push: false,
          bookingUpdates: true,
          promotions: false
        };
        localStorage.setItem('userNotifications', JSON.stringify(defaultNotifications));
      }
      
      navigate('/dashboard');
      setIsLoading(false);
    }, 1500);
  };

  const handleGoogleLogin = async () => {
    setSocialLoading('google');
    
    // Simulate Google OAuth
    setTimeout(() => {
      const googleUserData = {
        firstName: 'Google',
        lastName: 'User',
        email: 'user@gmail.com',
        phone: '',
        dateOfBirth: '',
        gender: '',
        address: '',
        emergencyContact: '',
        emergencyName: '',
        createdAt: new Date().toISOString(),
        lastLogin: new Date().toISOString(),
        loginMethod: 'google',
        loyaltyPoints: 150 // Bonus points for social login
      };

      // Save Google user data
      localStorage.setItem('userToken', 'google-jwt-token');
      localStorage.setItem('userData', JSON.stringify(googleUserData));
      localStorage.setItem('loyaltyPoints', '150');
      
      // Set default preferences
      const defaultPreferences = {
        language: 'english',
        currency: 'INR',
        theme: 'light',
        autoSave: true,
        twoFactorAuth: false,
        profileVisibility: 'public',
        locationServices: true,
        dataAnalytics: true,
        defaultPayment: 'card',
        savePaymentMethods: true,
        quickPayment: false,
        preferredSeat: 'any',
        busType: 'any',
        travelReminders: true
      };
      localStorage.setItem('userPreferences', JSON.stringify(defaultPreferences));
      
      const defaultNotifications = {
        email: true,
        sms: true,
        push: false,
        bookingUpdates: true,
        promotions: false
      };
      localStorage.setItem('userNotifications', JSON.stringify(defaultNotifications));
      
      setSocialLoading('');
      navigate('/dashboard');
    }, 2000);
  };

  const handleFacebookLogin = async () => {
    setSocialLoading('facebook');
    
    // Simulate Facebook OAuth
    setTimeout(() => {
      const facebookUserData = {
        firstName: 'Facebook',
        lastName: 'User',
        email: 'user@facebook.com',
        phone: '',
        dateOfBirth: '',
        gender: '',
        address: '',
        emergencyContact: '',
        emergencyName: '',
        createdAt: new Date().toISOString(),
        lastLogin: new Date().toISOString(),
        loginMethod: 'facebook',
        loyaltyPoints: 150 // Bonus points for social login
      };

      // Save Facebook user data
      localStorage.setItem('userToken', 'facebook-jwt-token');
      localStorage.setItem('userData', JSON.stringify(facebookUserData));
      localStorage.setItem('loyaltyPoints', '150');
      
      // Set default preferences
      const defaultPreferences = {
        language: 'english',
        currency: 'INR',
        theme: 'light',
        autoSave: true,
        twoFactorAuth: false,
        profileVisibility: 'public',
        locationServices: true,
        dataAnalytics: true,
        defaultPayment: 'card',
        savePaymentMethods: true,
        quickPayment: false,
        preferredSeat: 'any',
        busType: 'any',
        travelReminders: true
      };
      localStorage.setItem('userPreferences', JSON.stringify(defaultPreferences));
      
      const defaultNotifications = {
        email: true,
        sms: true,
        push: false,
        bookingUpdates: true,
        promotions: false
      };
      localStorage.setItem('userNotifications', JSON.stringify(defaultNotifications));
      
      setSocialLoading('');
      navigate('/dashboard');
    }, 2000);
  };

  const handleForgotPassword = () => {
    // Navigate to forgot password page or show modal
    const email = prompt('Enter your email address for password reset:');
    if (email && /\S+@\S+\.\S+/.test(email)) {
      // Simulate password reset email
      alert(`Password reset link has been sent to ${email}. Please check your email.`);
    } else if (email) {
      alert('Please enter a valid email address.');
    }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-content">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="login-header"
          >
            <h1>Welcome Back</h1>
            <p>Sign in to your BusHub account</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="login-card"
          >
            <div className="login-logo">
              <div className="logo-icon">
                <Bus size={24} />
              </div>
              <div className="logo-text">BusHub</div>
            </div>

            <form onSubmit={handleSubmit} className="login-form">
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 text-gray-400" size={16} />
                  <input
                    type="email"
                    className={`form-input ${errors.email ? 'border-red-500' : ''}`}
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    disabled={isLoading}
                  />
                </div>
                {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
              </div>

              <div className="form-group">
                <label className="form-label">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 text-gray-400" size={16} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    className={`form-input ${errors.password ? 'border-red-500' : ''}`}
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={(e) => handleInputChange('password', e.target.value)}
                    disabled={isLoading}
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-3 text-gray-400"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
              </div>

              <div className="checkbox-group">
                <input
                  type="checkbox"
                  className="checkbox-input"
                  id="remember"
                  checked={formData.rememberMe}
                  onChange={(e) => handleInputChange('rememberMe', e.target.checked)}
                  disabled={isLoading}
                />
                <label htmlFor="remember" className="checkbox-label">
                  Remember me
                </label>
                <button
                  type="button"
                  className="forgot-password-link"
                  onClick={handleForgotPassword}
                  disabled={isLoading}
                >
                  Forgot password?
                </button>
              </div>

              <button
                type="submit"
                className="login-button"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <div className="loading-spinner"></div>
                    <span>Signing in...</span>
                  </>
                ) : (
                  'Sign In'
                )}
              </button>
            </form>

            <div className="divider">
              <div className="divider-text">Or continue with</div>
            </div>

            <div className="social-login">
              <button 
                className="social-button google-button" 
                onClick={handleGoogleLogin}
                disabled={socialLoading === 'google' || isLoading}
              >
                {socialLoading === 'google' ? (
                  <div className="loading-spinner"></div>
                ) : (
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                )}
                <span>{socialLoading === 'google' ? 'Connecting...' : 'Google'}</span>
              </button>
              <button 
                className="social-button facebook-button" 
                onClick={handleFacebookLogin}
                disabled={socialLoading === 'facebook' || isLoading}
              >
                {socialLoading === 'facebook' ? (
                  <div className="loading-spinner"></div>
                ) : (
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path fill="#1877F2" d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                )}
                <span>{socialLoading === 'facebook' ? 'Connecting...' : 'Facebook'}</span>
              </button>
            </div>

            <div className="register-link">
              <p>
                Don't have an account?{' '}
                <button
                  className="register-link-button"
                  onClick={() => navigate('/register')}
                  disabled={isLoading || socialLoading}
                >
                  Sign up
                </button>
              </p>
            </div>

            <div className="footer-links">
              <p className="copyright">© 2024 BusHub. All rights reserved.</p>
              <div className="footer-buttons">
                <button className="footer-button">Privacy</button>
                <button className="footer-button">Terms</button>
                <button className="footer-button">Support</button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
