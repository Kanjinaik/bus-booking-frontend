import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { User, Mail, AlertCircle, CheckCircle } from 'lucide-react';
import { Container, Input, Button } from '../styles/DesignSystem';
import '../styles/RegisterPage.css';

export default function RegisterPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    dateOfBirth: '',
    gender: 'male',
    idProofType: 'aadhaar',
    idProofNumber: '',
    terms: false
  });
  const [isLoading, setIsLoading] = useState(false);
  const [socialLoading, setSocialLoading] = useState('');
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.firstName) {
      newErrors.firstName = 'First name is required';
    }
    if (!formData.lastName) {
      newErrors.lastName = 'Last name is required';
    }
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
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    if (!formData.phone) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\+?[\d\s-()]+$/.test(formData.phone)) {
      newErrors.phone = 'Phone number is invalid';
    }
    if (!formData.dateOfBirth) {
      newErrors.dateOfBirth = 'Date of birth is required';
    }
    if (!formData.idProofType) {
      newErrors.idProofType = 'ID proof type is required';
    }
    if (!formData.idProofNumber) {
      newErrors.idProofNumber = 'ID proof number is required';
    }
    if (!formData.terms) {
      newErrors.terms = 'You must accept the terms and conditions';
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
      // Calculate age from date of birth
      const calculateAge = (dateOfBirth) => {
        const today = new Date();
        const birthDate = new Date(dateOfBirth);
        let age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
          age--;
        }
        return age;
      };

      // Save user data to localStorage for real-time profile usage
      const userData = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        dateOfBirth: formData.dateOfBirth,
        age: calculateAge(formData.dateOfBirth),
        gender: formData.gender,
        idProofType: formData.idProofType,
        idProofNumber: formData.idProofNumber,
        address: '',
        emergencyContact: '',
        preferences: {
          language: 'english',
          currency: 'INR',
          theme: 'light',
          autoSave: true,
          emailNotifications: true,
          smsNotifications: true,
          busType: 'any',
          travelReminders: true
        },
        loyaltyPoints: 100 // Give new users 100 loyalty points
      };

      // Save to localStorage for real-time profile usage
      localStorage.setItem('userToken', 'mock-jwt-token');
      localStorage.setItem('userData', JSON.stringify(userData));
      localStorage.setItem('loyaltyPoints', '100');
      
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
      
      // Set default notifications
      const defaultNotifications = {
        email: true,
        sms: true,
        push: false,
        bookingUpdates: true,
        promotions: false
      };
      localStorage.setItem('userNotifications', JSON.stringify(defaultNotifications));
      
      navigate('/dashboard');
      setIsLoading(false);
    }, 1500);
  };

  const handleGoogleRegister = async () => {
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
        loyaltyPoints: 200 // Bonus points for social registration
      };

      // Save Google user data
      localStorage.setItem('userToken', 'google-jwt-token');
      localStorage.setItem('userData', JSON.stringify(googleUserData));
      localStorage.setItem('loyaltyPoints', '200');
      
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

  const handleFacebookRegister = async () => {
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
        loyaltyPoints: 200 // Bonus points for social registration
      };

      // Save Facebook user data
      localStorage.setItem('userToken', 'facebook-jwt-token');
      localStorage.setItem('userData', JSON.stringify(facebookUserData));
      localStorage.setItem('loyaltyPoints', '200');
      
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

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <div className="register-page">
      <div className="register-container">
        <div className="register-content">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="register-header"
          >
            <h1>Create Account</h1>
            <p>Join BusHub and start your journey</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="register-card"
          >
            <div className="register-logo">
              <div className="logo-icon">
                <User size={24} />
              </div>
              <div className="logo-text">BusHub</div>
            </div>

            <form onSubmit={handleSubmit} className="register-form">
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">First Name</label>
                  <Input
                    type="text"
                    placeholder="Enter your first name"
                    value={formData.firstName}
                    onChange={(e) => handleInputChange('firstName', e.target.value)}
                    error={errors.firstName}
                    disabled={isLoading}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Last Name</label>
                  <Input
                    type="text"
                    placeholder="Enter your last name"
                    value={formData.lastName}
                    onChange={(e) => handleInputChange('lastName', e.target.value)}
                    error={errors.lastName}
                    disabled={isLoading}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Email Address</label>
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  error={errors.email}
                  disabled={isLoading}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <Input
                  type="tel"
                  placeholder="+91 98765 43210"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  error={errors.phone}
                  disabled={isLoading}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Date of Birth</label>
                <Input
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                  error={errors.dateOfBirth}
                  disabled={isLoading}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Gender</label>
                <select 
                  className="form-select"
                  value={formData.gender}
                  onChange={(e) => handleInputChange('gender', e.target.value)}
                  disabled={isLoading}
                >
                  <option value="">Select Gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">ID Proof Type</label>
                <select 
                  className="form-select"
                  value={formData.idProofType}
                  onChange={(e) => handleInputChange('idProofType', e.target.value)}
                  disabled={isLoading}
                >
                  <option value="">Select ID Proof</option>
                  <option value="aadhaar">Aadhaar Card</option>
                  <option value="pan">PAN Card</option>
                  <option value="voter">Voter ID</option>
                  <option value="passport">Passport</option>
                  <option value="driving">Driving License</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">ID Proof Number</label>
                <Input
                  type="text"
                  placeholder="Enter your ID proof number"
                  value={formData.idProofNumber}
                  onChange={(e) => handleInputChange('idProofNumber', e.target.value)}
                  error={errors.idProofNumber}
                  disabled={isLoading}
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Password</label>
                  <div className="relative">
                    <Input
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Create a strong password"
                      value={formData.password}
                      onChange={(e) => handleInputChange('password', e.target.value)}
                      error={errors.password}
                      disabled={isLoading}
                    />
                    <button
                      type="button"
                      className="absolute right-3 top-3 text-gray-400"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <AlertCircle size={16} /> : <CheckCircle size={16} />}
                    </button>
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Confirm Password</label>
                  <div className="relative">
                    <Input
                      type={showConfirmPassword ? 'text' : 'password'}
                      placeholder="Confirm your password"
                      value={formData.confirmPassword}
                      onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                      error={errors.confirmPassword}
                      disabled={isLoading}
                    />
                    <button
                      type="button"
                      className="absolute right-3 top-3 text-gray-400"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    >
                      {showConfirmPassword ? <AlertCircle size={16} /> : <CheckCircle size={16} />}
                    </button>
                  </div>
                </div>
              </div>

              <div className="checkbox-group">
                <input
                  type="checkbox"
                  className="checkbox-input"
                  id="terms"
                  checked={formData.terms}
                  onChange={(e) => handleInputChange('terms', e.target.checked)}
                  disabled={isLoading}
                />
                <label htmlFor="terms" className="checkbox-label">
                  I agree to the Terms of Service and Privacy Policy
                </label>
                {errors.terms && <p className="text-red-500 text-sm mt-1">{errors.terms}</p>}
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className="register-button"
              >
                {isLoading ? (
                  <>
                    <div className="loading-spinner"></div>
                    <span>Creating Account...</span>
                  </>
                ) : (
                  'Create Account'
                )}
              </Button>
            </form>

            <div className="divider">
              <div className="divider-text">Or register with</div>
            </div>

            <div className="social-login">
              <button 
                className="social-button google-button" 
                onClick={handleGoogleRegister}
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
                onClick={handleFacebookRegister}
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

            <div className="divider">
              <div className="divider-text">Already have an account?</div>
            </div>

            <div className="footer-links">
              <button 
                className="footer-link" 
                onClick={() => navigate('/login')}
              >
                Sign in
              </button>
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
