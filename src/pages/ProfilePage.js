import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  User, 
  Edit, 
  Camera, 
  Shield, 
  Bell, 
  CreditCard,
  Award,
  Settings,
  LogOut,
  Save,
  X,
  Download,
  Upload,
  Trash2,
  HelpCircle,
  FileText,
  Globe,
  Smartphone,
  Wifi,
  Battery,
  MapPin,
  Clock,
  Star,
  Gift,
  TrendingUp,
  Users,
  MessageSquare,
  Calendar,
  Zap,
  Lock,
  Eye,
  EyeOff,
  Heart,
  Bus,
  Mail,
  CheckCircle
} from 'lucide-react';
import { Container, Button, Input, Badge } from '../styles/DesignSystem';
import '../styles/ProfilePage.css';
import razorpayService from '../services/razorpayService';
import notificationService from '../services/notificationService';
import bookingService from '../services/bookingService';

export default function ProfilePage() {
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState('personal');
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState(null);

  // Initialize with empty profile data - will be populated from API/localStorage
  const [profileData, setProfileData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    gender: '',
    address: '',
    emergencyContact: '',
    emergencyName: ''
  });

  const [notifications, setNotifications] = useState({
    email: true,
    sms: true,
    push: false,
    bookingUpdates: true,
    promotions: false
  });

  const [preferences, setPreferences] = useState({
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
    travelReminders: true,
    offlineMode: false,
    autoBackup: true,
    pushNotifications: true,
    emailDigest: 'weekly',
    dataUsage: 'normal',
    batteryOptimization: true,
    gpsTracking: true,
    autoCheckIn: false,
    smartRecommendations: true,
    priceAlerts: true,
    tripSharing: 'friends'
  });

  const [accountData, setAccountData] = useState({
    subscription: 'free',
    billingCycle: 'monthly',
    paymentMethods: [],
    upcomingPayments: [],
    transactionHistory: [],
    storageUsed: 0,
    storageLimit: 100,
    apiCalls: 0,
    apiLimit: 1000
  });

  const [activityData, setActivityData] = useState({
    totalTrips: 0,
    totalDistance: 0,
    totalSpent: 0,
    favoriteRoutes: [],
    recentActivity: [],
    achievements: [],
    streakDays: 0,
    savedMoney: 0
  });

  const [walletData, setWalletData] = useState({
    balance: 0,
    pendingRewards: 0,
    vouchers: [],
    cashback: 0,
    referralEarnings: 0,
    totalEarned: 0,
    totalSpent: 0,
    lastTransaction: null,
    quickRecharge: false
  });

  const loadWalletData = useCallback(async () => {
    try {
      const storedWallet = localStorage.getItem('userWallet');
      if (storedWallet) {
        setWalletData(JSON.parse(storedWallet));
      } else {
        const defaultWallet = {
          balance: parseInt(localStorage.getItem('loyaltyPoints') || '0') * 0.1, // Convert points to wallet balance
          pendingRewards: 50,
          vouchers: [],
          cashback: 0,
          referralEarnings: 0,
          totalEarned: 0,
          totalSpent: 0,
          lastTransaction: null,
          quickRecharge: false
        };
        setWalletData(defaultWallet);
        localStorage.setItem('userWallet', JSON.stringify(defaultWallet));
      }
    } catch (error) {
      console.error('Error loading wallet data:', error);
    }
  }, []);

  const loadActivityData = useCallback(async () => {
    try {
      const storedActivity = localStorage.getItem('userActivity');
      if (storedActivity) {
        setActivityData(JSON.parse(storedActivity));
      } else {
        const defaultActivity = {
          totalTrips: 0,
          totalDistance: 0,
          totalSpent: 0,
          favoriteRoutes: [],
          recentActivity: [],
          achievements: [],
          streakDays: 0,
          savedMoney: 0
        };
        setActivityData(defaultActivity);
        localStorage.setItem('userActivity', JSON.stringify(defaultActivity));
      }
    } catch (error) {
      console.error('Error loading activity data:', error);
    }
  }, []);

  const loadAccountData = useCallback(async () => {
    try {
      const storedAccount = localStorage.getItem('userAccount');
      if (storedAccount) {
        setAccountData(JSON.parse(storedAccount));
      } else {
        const defaultAccount = {
          subscription: 'free',
          billingCycle: 'monthly',
          paymentMethods: [],
          upcomingPayments: [],
          transactionHistory: [],
          storageUsed: 0,
          storageLimit: 100,
          apiCalls: 0,
          apiLimit: 1000
        };
        setAccountData(defaultAccount);
        localStorage.setItem('userAccount', JSON.stringify(defaultAccount));
      }
    } catch (error) {
      console.error('Error loading account data:', error);
    }
  }, []);

  const loadUserProfile = useCallback(async () => {
    try {
      // Check if user is logged in
      const token = localStorage.getItem('userToken');
      if (!token) {
        navigate('/login');
        return;
      }

      // Try to get user data from localStorage first
      const storedUser = localStorage.getItem('userData');
      if (storedUser) {
        const userData = JSON.parse(storedUser);
        setUser(userData);
        setProfileData({
          firstName: userData.firstName || '',
          lastName: userData.lastName || '',
          email: userData.email || '',
          phone: userData.phone || '',
          dateOfBirth: userData.dateOfBirth || '',
          gender: userData.gender || '',
          address: userData.address || '',
          emergencyContact: userData.emergencyContact || '',
          emergencyName: userData.emergencyName || ''
        });
        
        // Load preferences and notifications
        const storedPreferences = localStorage.getItem('userPreferences');
        const storedNotifications = localStorage.getItem('userNotifications');
        
        if (storedPreferences) {
          setPreferences(JSON.parse(storedPreferences));
        }
        if (storedNotifications) {
          setNotifications(JSON.parse(storedNotifications));
        }
      } else {
        // Create new user profile if not exists
        await createNewUserProfile();
      }
    } catch (error) {
      console.error('Error loading user profile:', error);
      // Create default profile on error
      await createNewUserProfile();
    } finally {
      setIsLoading(false);
    }
  }, [navigate]);

  // Real-time user data loading
  useEffect(() => {
    loadUserProfile();
    loadActivityData();
    loadAccountData();
    loadWalletData();
  }, [loadUserProfile, loadActivityData, loadAccountData, loadWalletData]);

  const createNewUserProfile = async () => {
    try {
      // Get user info from token or create default
      const token = localStorage.getItem('userToken');
      const email = token ? 'user@example.com' : 'guest@example.com';
      
      const defaultProfile = {
        firstName: '',
        lastName: '',
        email: email,
        phone: '',
        dateOfBirth: '',
        gender: '',
        address: '',
        emergencyContact: '',
        emergencyName: ''
      };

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

      const defaultNotifications = {
        email: true,
        sms: true,
        push: false,
        bookingUpdates: true,
        promotions: false
      };

      setProfileData(defaultProfile);
      setPreferences(defaultPreferences);
      setNotifications(defaultNotifications);
      setUser({ email });
      
      // Save to localStorage
      localStorage.setItem('userData', JSON.stringify(defaultProfile));
      localStorage.setItem('userPreferences', JSON.stringify(defaultPreferences));
      localStorage.setItem('userNotifications', JSON.stringify(defaultNotifications));
    } catch (error) {
      console.error('Error creating user profile:', error);
    }
  };

  const handleSave = async () => {
    try {
      // Save profile data to localStorage (in real app, this would be API call)
      const updatedProfile = {
        ...profileData,
        updatedAt: new Date().toISOString()
      };
      
      localStorage.setItem('userData', JSON.stringify(updatedProfile));
      localStorage.setItem('userPreferences', JSON.stringify(preferences));
      localStorage.setItem('userNotifications', JSON.stringify(notifications));
      
      setUser(updatedProfile);
      setIsEditing(false);
      
      // Show success message
      alert('Profile updated successfully!');
    } catch (error) {
      console.error('Error saving profile:', error);
      alert('Error saving profile. Please try again.');
    }
  };

  const handleAddMoney = () => {
    // Get user details from profile
    const userDetails = {
      name: `${profileData.firstName} ${profileData.lastName}`.trim() || profileData.email,
      email: profileData.email,
      phone: profileData.phone,
      id: user?.id || profileData.email
    };

    // Create booking details for wallet recharge
    const bookingDetails = {
      id: 'WALLET_RECHARGE_' + Date.now(),
      amount: 500, // Default amount, you can make this dynamic
      from: 'Wallet',
      to: 'BusHub Account',
      date: new Date().toISOString().split('T')[0],
      busType: 'Wallet Recharge'
    };

    // Set up success callback
    razorpayService.onSuccess((paymentData) => {
      console.log('Payment successful:', paymentData);
      // Reload wallet data to show updated balance
      loadWalletData();
      // Show success message
      alert('₹' + paymentData.amount + ' added to your wallet successfully!');
    });

    // Set up failure callback
    razorpayService.onFailure((paymentData) => {
      console.log('Payment failed:', paymentData);
    });

    // Initialize payment
    razorpayService.initializePayment(bookingDetails, userDetails);
  };

  const handleWithdrawMoney = () => {
    const amount = window.prompt('Enter amount to withdraw (₹):');
    if (amount && !isNaN(amount) && parseFloat(amount) > 0) {
      if (parseFloat(amount) <= walletData.balance) {
        // Process withdrawal (simulation - actual withdrawal requires server-side)
        const withdrawalData = {
          id: 'WITHDRAW_' + Date.now(),
          type: 'debit',
          amount: parseFloat(amount),
          description: 'Wallet withdrawal',
          timestamp: new Date().toISOString(),
          status: 'success'
        };

        // Update wallet
        const updatedWallet = {
          ...walletData,
          balance: walletData.balance - parseFloat(amount),
          transactions: [withdrawalData, ...(walletData.transactions || [])]
        };

        setWalletData(updatedWallet);
        localStorage.setItem('userWallet', JSON.stringify(updatedWallet));

        alert('₹' + amount + ' withdrawn successfully!');
      } else {
        alert('Insufficient balance!');
      }
    }
  };

  const handleClaimRewards = () => {
    if (walletData.pendingRewards > 0) {
      // Add pending rewards to wallet balance
      const updatedWallet = {
        ...walletData,
        balance: walletData.balance + walletData.pendingRewards,
        pendingRewards: 0,
        transactions: [{
          id: 'REWARD_CLAIM_' + Date.now(),
          type: 'credit',
          amount: walletData.pendingRewards,
          description: 'Rewards claimed',
          timestamp: new Date().toISOString(),
          status: 'success'
        }, ...(walletData.transactions || [])]
      };

      setWalletData(updatedWallet);
      localStorage.setItem('userWallet', JSON.stringify(updatedWallet));

      alert('₹' + walletData.pendingRewards + ' rewards claimed successfully!');
    } else {
      alert('No pending rewards to claim!');
    }
  };

  const handleUseVoucher = (voucherCode, discount) => {
    // Simulate voucher usage
    alert(`Voucher ${voucherCode} applied! You got ${discount} discount on your next booking.`);
    
    // Remove used voucher from list
    const updatedWallet = {
      ...walletData,
      vouchers: walletData.vouchers.filter(v => v.code !== voucherCode)
    };

    setWalletData(updatedWallet);
    localStorage.setItem('userWallet', JSON.stringify(updatedWallet));
  };

  const handleAddPaymentMethod = () => {
    // Simulate adding payment method
    const cardNumber = prompt('Enter card number (last 4 digits):');
    if (cardNumber && cardNumber.length === 4) {
      const newPaymentMethod = {
        id: 'CARD_' + Date.now(),
        type: 'card',
        last4: cardNumber,
        brand: 'Visa', // Can be dynamic
        expiry: '12/25', // Can be dynamic
        isDefault: walletData.paymentMethods?.length === 0
      };

      const updatedWallet = {
        ...walletData,
        paymentMethods: [...(walletData.paymentMethods || []), newPaymentMethod]
      };

      setWalletData(updatedWallet);
      localStorage.setItem('userWallet', JSON.stringify(updatedWallet));

      alert('Payment method added successfully!');
    }
  };

  const handleRedeemPoints = () => {
    const loyaltyPoints = parseInt(localStorage.getItem('loyaltyPoints') || '0');
    if (loyaltyPoints >= 100) {
      const redeemAmount = Math.floor(loyaltyPoints / 100) * 10; // 100 points = ₹10
      
      if (window.confirm(`Redeem ${Math.floor(loyaltyPoints / 100) * 100} points for ₹${redeemAmount}?`)) {
        // Update loyalty points
        const newPoints = loyaltyPoints - (Math.floor(loyaltyPoints / 100) * 100);
        localStorage.setItem('loyaltyPoints', newPoints.toString());

        // Add to wallet
        const updatedWallet = {
          ...walletData,
          balance: walletData.balance + redeemAmount,
          transactions: [{
            id: 'POINTS_REDEEM_' + Date.now(),
            type: 'credit',
            amount: redeemAmount,
            description: 'Loyalty points redeemed',
            timestamp: new Date().toISOString(),
            status: 'success'
          }, ...(walletData.transactions || [])]
        };

        setWalletData(updatedWallet);
        localStorage.setItem('userWallet', JSON.stringify(updatedWallet));

        alert(`₹${redeemAmount} added to wallet from ${Math.floor(loyaltyPoints / 100) * 100} points!`);
      }
    } else {
      alert('You need at least 100 points to redeem!');
    }
  };

  const handleViewNotifications = () => {
    const emailNotifications = notificationService.getNotificationHistory('email');
    const smsNotifications = notificationService.getNotificationHistory('sms');
    
    const notificationHistory = {
      email: emailNotifications,
      sms: smsNotifications,
      timestamp: new Date().toISOString()
    };
    
    const dataStr = JSON.stringify(notificationHistory, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `notification-history-${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
    
    alert('Notification history downloaded successfully!');
  };

  const handleViewBookings = () => {
    const bookings = bookingService.getAllBookings();
    const bookingStats = bookingService.getBookingStats();
    
    const bookingData = {
      bookings: bookings,
      stats: bookingStats,
      timestamp: new Date().toISOString()
    };
    
    const dataStr = JSON.stringify(bookingData, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `booking-history-${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
    
    alert('Booking history downloaded successfully!');
  };

  const handleStartChat = () => {
    // Simulate opening live chat
    alert('Live chat feature would open here. Connecting you to our support team...');
  };

  const handleViewFAQs = () => {
    // Navigate to FAQs page or open FAQ modal
    alert('FAQs section would open here with common questions and answers.');
  };

  const handleSendEmail = () => {
    // Open email client with pre-filled support email
    const email = 'support@bushub.com';
    const subject = 'Support Request - ' + (profileData.email || 'user@example.com');
    const body = 'Dear BusHub Support Team,\n\nI need help with:\n\n[Please describe your issue here]\n\nThank you!';
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleDownloadHistory = () => {
    // Generate and download trip history
    const tripHistory = {
      user: profileData.email || 'user@example.com',
      downloadDate: new Date().toISOString(),
      trips: activityData.recentActivity || [],
      totalTrips: activityData.totalTrips,
      totalSpent: activityData.totalSpent
    };
    
    const dataStr = JSON.stringify(tripHistory, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `trip-history-${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
    
    alert('Trip history downloaded successfully!');
  };

  const handleGenerateInvoice = () => {
    // Generate invoice for last transaction
    const invoice = {
      invoiceNumber: 'INV-' + Date.now(),
      date: new Date().toISOString(),
      customer: profileData.email || 'user@example.com',
      amount: walletData.lastTransaction?.amount || 0,
      description: walletData.lastTransaction?.description || 'Bus Booking'
    };
    
    const dataStr = JSON.stringify(invoice, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `invoice-${invoice.invoiceNumber}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
    
    alert('Invoice generated successfully!');
  };

  const handleClearCache = () => {
    // Clear application cache
    const shouldClear = window.confirm('Are you sure you want to clear the cache? This will remove all stored data except your profile.');
    if (shouldClear) {
      // Keep essential data, clear others
      localStorage.removeItem('userActivity');
      localStorage.removeItem('userAccount');
      localStorage.removeItem('userWallet');
      
      // Reset to defaults
      loadActivityData();
      loadAccountData();
      loadWalletData();
      
      alert('Cache cleared successfully! Some data has been reset to defaults.');
    }
  };

  const handleExportData = () => {
    // Export all user data
    const allData = {
      profile: profileData,
      preferences: preferences,
      notifications: notifications,
      activity: activityData,
      account: accountData,
      wallet: walletData,
      exportDate: new Date().toISOString()
    };
    
    const dataStr = JSON.stringify(allData, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `bushub-data-export-${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
    
    alert('All your data has been exported successfully!');
  };

  const handleLogout = () => {
    localStorage.removeItem('userToken');
    localStorage.removeItem('userData');
    localStorage.removeItem('userPreferences');
    localStorage.removeItem('userNotifications');
    navigate('/login');
  };

  const tabs = [
    { id: 'personal', label: 'Personal Info', icon: User },
    { id: 'activity', label: 'Activity', icon: TrendingUp },
    { id: 'wallet', label: 'Wallet & Rewards', icon: Gift },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'account', label: 'Account & Billing', icon: CreditCard },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'preferences', label: 'Preferences', icon: Settings },
    { id: 'help', label: 'Help & Support', icon: HelpCircle }
  ];

  // Dynamic loyalty points based on user activity
  const loyaltyPoints = parseInt(localStorage.getItem('loyaltyPoints') || '0');
  const membershipLevel = loyaltyPoints >= 5000 ? 'Gold' : loyaltyPoints >= 2500 ? 'Silver' : 'Bronze';
  const nextLevelPoints = membershipLevel === 'Gold' ? 10000 : membershipLevel === 'Silver' ? 5000 : 2500;

  return (
    <div className="profile-page">
      <div className="profile-container">
        {isLoading ? (
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p>Loading your profile...</p>
          </div>
        ) : (
          <>
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="profile-header"
            >
              <h1>My Profile</h1>
              <p>Manage your account settings and preferences</p>
            </motion.div>

            <div className="profile-content">
              {/* Profile Card */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="profile-card"
              >
                <div className="profile-avatar-section">
                  <div className="profile-avatar">
                    {profileData.firstName && profileData.lastName 
                      ? `${profileData.firstName[0]}${profileData.lastName[0]}`.toUpperCase()
                      : profileData.email 
                        ? profileData.email[0].toUpperCase()
                        : 'U'
                    }
                  </div>
                  <div className="camera-overlay">
                    <Camera size={16} />
                  </div>
                  <h2 className="profile-name">
                    {profileData.firstName && profileData.lastName 
                      ? `${profileData.firstName} ${profileData.lastName}`
                      : profileData.email 
                        ? profileData.email.split('@')[0]
                        : 'User'
                    }
                  </h2>
                  <p className="profile-email">{profileData.email || 'user@example.com'}</p>
                  <button className="edit-profile-btn" onClick={() => setIsEditing(!isEditing)}>
                    <Edit size={16} />
                    {isEditing ? 'Cancel' : 'Edit Profile'}
                  </button>
                </div>
              </motion.div>

          {/* Main Content */}
          <div className="main-content">
            {/* Tabs */}
            <div className="profile-tabs">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
                    onClick={() => setActiveTab(tab.id)}
                  >
                    <Icon size={16} />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Tab Content */}
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="tab-content"
            >
              {activeTab === 'personal' && (
                <div>
                  <div className="form-section">
                    <h3 className="section-title">
                      <User size={20} />
                      Personal Information
                    </h3>
                    <div className="form-grid">
                      <div className="form-group">
                        <label className="form-label">First Name</label>
                        <input
                          type="text"
                          className="form-input"
                          value={profileData.firstName}
                          onChange={(e) => setProfileData({...profileData, firstName: e.target.value})}
                          disabled={!isEditing}
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Last Name</label>
                        <input
                          type="text"
                          className="form-input"
                          value={profileData.lastName}
                          onChange={(e) => setProfileData({...profileData, lastName: e.target.value})}
                          disabled={!isEditing}
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Email</label>
                        <input
                          type="email"
                          className="form-input"
                          value={profileData.email}
                          onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                          disabled={!isEditing}
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Phone</label>
                        <input
                          type="tel"
                          className="form-input"
                          value={profileData.phone}
                          onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                          disabled={!isEditing}
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Date of Birth</label>
                        <input
                          type="date"
                          className="form-input"
                          value={profileData.dateOfBirth}
                          onChange={(e) => setProfileData({...profileData, dateOfBirth: e.target.value})}
                          disabled={!isEditing}
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Address</label>
                        <input
                          type="text"
                          className="form-input"
                          value={profileData.address}
                          onChange={(e) => setProfileData({...profileData, address: e.target.value})}
                          disabled={!isEditing}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="form-section">
                    <h3 className="section-title">
                      <Shield size={20} />
                      Security Settings
                    </h3>
                    <div className="form-group">
                      <label className="form-label">Emergency Contact</label>
                      <input
                        type="text"
                        className="form-input"
                        value={profileData.emergencyName}
                        onChange={(e) => setProfileData({...profileData, emergencyName: e.target.value})}
                        disabled={!isEditing}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Emergency Phone</label>
                      <input
                        type="tel"
                        className="form-input"
                        value={profileData.emergencyContact}
                        onChange={(e) => setProfileData({...profileData, emergencyContact: e.target.value})}
                        disabled={!isEditing}
                      />
                    </div>
                  </div>

                  {isEditing && (
                    <div className="action-buttons">
                      <button className="save-btn" onClick={handleSave}>
                        <Save size={16} />
                        Save Changes
                      </button>
                      <button className="cancel-btn" onClick={() => setIsEditing(false)}>
                        <X size={16} />
                        Cancel
                      </button>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'activity' && (
                <div>
                  <div className="form-section">
                    <h3 className="section-title">
                      <TrendingUp size={20} />
                      Travel Statistics
                    </h3>
                    <div className="stats-grid">
                      <div className="stat-card">
                        <div className="stat-icon">
                          <MapPin size={24} />
                        </div>
                        <div className="stat-content">
                          <h4>{activityData.totalTrips}</h4>
                          <p>Total Trips</p>
                        </div>
                      </div>
                      <div className="stat-card">
                        <div className="stat-icon">
                          <Clock size={24} />
                        </div>
                        <div className="stat-content">
                          <h4>{activityData.streakDays} days</h4>
                          <p>Current Streak</p>
                        </div>
                      </div>
                      <div className="stat-card">
                        <div className="stat-icon">
                          <TrendingUp size={24} />
                        </div>
                        <div className="stat-content">
                          <h4>{activityData.totalDistance} km</h4>
                          <p>Total Distance</p>
                        </div>
                      </div>
                      <div className="stat-card">
                        <div className="stat-icon">
                          <Gift size={24} />
                        </div>
                        <div className="stat-content">
                          <h4>₹{activityData.savedMoney}</h4>
                          <p>Money Saved</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="form-section">
                    <h3 className="section-title">
                      <Star size={20} />
                      Achievements
                    </h3>
                    <div className="achievements-grid">
                      <div className="achievement-card">
                        <div className="achievement-icon">
                          <Award size={32} />
                        </div>
                        <div className="achievement-content">
                          <h4>First Journey</h4>
                          <p>Completed your first trip</p>
                          <div className="achievement-date">Earned on first login</div>
                        </div>
                      </div>
                      <div className="achievement-card">
                        <div className="achievement-icon">
                          <Zap size={32} />
                        </div>
                        <div className="achievement-content">
                          <h4>Speed Traveler</h4>
                          <p>Booked 5 trips in one month</p>
                          <div className="achievement-date">Achieved recently</div>
                        </div>
                      </div>
                      <div className="achievement-card">
                        <div className="achievement-icon">
                          <Users size={32} />
                        </div>
                        <div className="achievement-content">
                          <h4>Social Traveler</h4>
                          <p>Shared 3 trips with friends</p>
                          <div className="achievement-date">Keep sharing!</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="form-section">
                    <h3 className="section-title">
                      <Calendar size={20} />
                      Recent Activity
                    </h3>
                    <div className="activity-timeline">
                      <div className="activity-item">
                        <div className="activity-icon">
                          <Bus size={16} />
                        </div>
                        <div className="activity-content">
                          <h4>Trip to Mumbai</h4>
                          <p>Completed journey successfully</p>
                          <div className="activity-time">2 days ago</div>
                        </div>
                      </div>
                      <div className="activity-item">
                        <div className="activity-icon">
                          <CreditCard size={16} />
                        </div>
                        <div className="activity-content">
                          <h4>Payment Received</h4>
                          <p>Refund processed for cancelled trip</p>
                          <div className="activity-time">5 days ago</div>
                        </div>
                      </div>
                      <div className="activity-item">
                        <div className="activity-icon">
                          <Gift size={16} />
                        </div>
                        <div className="activity-content">
                          <h4>Reward Earned</h4>
                          <p>Received 50 loyalty points</p>
                          <div className="activity-time">1 week ago</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="form-section">
                    <h3 className="section-title">
                      <Heart size={20} />
                      Favorite Routes
                    </h3>
                    <div className="favorite-routes">
                      <div className="route-card">
                        <div className="route-info">
                          <h4>Mumbai → Pune</h4>
                          <p>Traveled 12 times</p>
                        </div>
                        <div className="route-action">
                          <button className="route-book-btn">Book Again</button>
                        </div>
                      </div>
                      <div className="route-card">
                        <div className="route-info">
                          <h4>Pune → Nashik</h4>
                          <p>Traveled 8 times</p>
                        </div>
                        <div className="route-action">
                          <button className="route-book-btn">Book Again</button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'wallet' && (
                <div>
                  <div className="form-section">
                    <h3 className="section-title">
                      <CreditCard size={20} />
                      Wallet Balance
                    </h3>
                    <div className="wallet-balance-card">
                      <div className="balance-header">
                        <h4>Current Balance</h4>
                        <div className="balance-amount">₹{walletData.balance.toFixed(2)}</div>
                      </div>
                      <div className="balance-actions">
                        <button className="wallet-btn primary" onClick={handleAddMoney}>
                          <CreditCard size={16} />
                          Add Money
                        </button>
                        <button className="wallet-btn secondary" onClick={handleWithdrawMoney}>
                          <Download size={16} />
                          Withdraw
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="form-section">
                    <h3 className="section-title">
                      <Gift size={20} />
                      Rewards & Cashback
                    </h3>
                    <div className="rewards-grid">
                      <div className="reward-card">
                        <div className="reward-icon">
                          <Gift size={24} />
                        </div>
                        <div className="reward-content">
                          <h4>Pending Rewards</h4>
                          <div className="reward-amount">₹{walletData.pendingRewards}</div>
                          <button className="claim-btn" onClick={handleClaimRewards}>Claim Now</button>
                        </div>
                      </div>
                      <div className="reward-card">
                        <div className="reward-icon">
                          <TrendingUp size={24} />
                        </div>
                        <div className="reward-content">
                          <h4>Cashback Earned</h4>
                          <div className="reward-amount">₹{walletData.cashback}</div>
                          <button className="claim-btn">View History</button>
                        </div>
                      </div>
                      <div className="reward-card">
                        <div className="reward-icon">
                          <Users size={24} />
                        </div>
                        <div className="reward-content">
                          <h4>Referral Earnings</h4>
                          <div className="reward-amount">₹{walletData.referralEarnings}</div>
                          <button className="claim-btn">Invite Friends</button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="form-section">
                    <h3 className="section-title">
                      <FileText size={20} />
                      Available Vouchers
                    </h3>
                    <div className="vouchers-list">
                      <div className="voucher-card">
                        <div className="voucher-discount">20% OFF</div>
                        <div className="voucher-details">
                          <h4>Weekend Special</h4>
                          <p>Valid for next 7 days</p>
                          <div className="voucher-code">WEEKEND20</div>
                        </div>
                        <button className="voucher-use-btn" onClick={() => handleUseVoucher('WEEKEND20', '20%')}>Use Now</button>
                      </div>
                      <div className="voucher-card">
                        <div className="voucher-discount">₹50 OFF</div>
                        <div className="voucher-details">
                          <h4>First Trip Bonus</h4>
                          <p>Valid for next 30 days</p>
                          <div className="voucher-code">FIRST50</div>
                        </div>
                        <button className="voucher-use-btn" onClick={() => handleUseVoucher('FIRST50', '₹50')}>Use Now</button>
                      </div>
                    </div>
                  </div>

                  <div className="form-section">
                    <h3 className="section-title">
                      <Clock size={20} />
                      Transaction History
                    </h3>
                    <div className="wallet-transactions">
                      <div className="wallet-transaction">
                        <div className="transaction-icon credit">
                          <Download size={16} />
                        </div>
                        <div className="transaction-details">
                          <h4>Loyalty Points Converted</h4>
                          <p>Points to wallet balance</p>
                          <div className="transaction-time">Today, 2:30 PM</div>
                        </div>
                        <div className="transaction-amount credit">+₹25.00</div>
                      </div>
                      <div className="wallet-transaction">
                        <div className="transaction-icon debit">
                          <Upload size={16} />
                        </div>
                        <div className="transaction-details">
                          <h4>Trip Payment</h4>
                          <p>Mumbai to Pune</p>
                          <div className="transaction-time">Yesterday, 10:15 AM</div>
                        </div>
                        <div className="transaction-amount debit">-₹450.00</div>
                      </div>
                      <div className="wallet-transaction">
                        <div className="transaction-icon credit">
                          <Gift size={16} />
                        </div>
                        <div className="transaction-details">
                          <h4>Cashback Received</h4>
                          <p>5% cashback on trip</p>
                          <div className="transaction-time">2 days ago</div>
                        </div>
                        <div className="transaction-amount credit">+₹22.50</div>
                      </div>
                    </div>
                  </div>

                  <div className="form-section">
                    <h3 className="section-title">
                      <Zap size={20} />
                      Quick Actions
                    </h3>
                    <div className="wallet-actions">
                      <div className="switch-group">
                        <div className="switch-label">
                          Quick Recharge
                          <div className={`custom-switch ${walletData.quickRecharge ? 'active' : ''}`} onClick={() => {
                            const newWalletData = {...walletData, quickRecharge: !walletData.quickRecharge};
                            setWalletData(newWalletData);
                            localStorage.setItem('userWallet', JSON.stringify(newWalletData));
                          }}>
                            <div className="switch-thumb"></div>
                          </div>
                        </div>
                      </div>
                      <button className="wallet-action-btn" onClick={handleAddPaymentMethod}>
                        <CreditCard size={16} />
                        Add Payment Method
                      </button>
                      <button className="wallet-action-btn" onClick={handleDownloadHistory}>
                        <FileText size={16} />
                        Download Statement
                      </button>
                      <button className="wallet-action-btn" onClick={handleRedeemPoints}>
                        <Gift size={16} />
                        Redeem Points
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'account' && (
                <div>
                  <div className="form-section">
                    <h3 className="section-title">
                      <CreditCard size={20} />
                      Subscription Plan
                    </h3>
                    <div className="subscription-card">
                      <div className="subscription-header">
                        <h4>{accountData.subscription.charAt(0).toUpperCase() + accountData.subscription.slice(1)} Plan</h4>
                        <span className="subscription-price">
                          {accountData.subscription === 'free' ? 'Free' : accountData.billingCycle === 'monthly' ? '₹99/month' : '₹999/year'}
                        </span>
                      </div>
                      <div className="subscription-features">
                        <div className="feature-item">
                          <CheckCircle size={16} />
                          <span>Unlimited trip bookings</span>
                        </div>
                        <div className="feature-item">
                          <CheckCircle size={16} />
                          <span>Real-time tracking</span>
                        </div>
                        <div className="feature-item">
                          <CheckCircle size={16} />
                          <span>24/7 customer support</span>
                        </div>
                        {accountData.subscription !== 'free' && (
                          <div className="feature-item">
                            <CheckCircle size={16} />
                            <span>Priority boarding</span>
                          </div>
                        )}
                      </div>
                      <button className="upgrade-btn">
                        {accountData.subscription === 'free' ? 'Upgrade to Premium' : 'Manage Subscription'}
                      </button>
                    </div>
                  </div>

                  <div className="form-section">
                    <h3 className="section-title">
                      <Smartphone size={20} />
                      Usage Statistics
                    </h3>
                    <div className="usage-stats">
                      <div className="usage-item">
                        <div className="usage-label">Storage Used</div>
                        <div className="usage-bar">
                          <div className="usage-fill" style={{width: `${(accountData.storageUsed / accountData.storageLimit) * 100}%`}}></div>
                        </div>
                        <div className="usage-text">{accountData.storageUsed}MB / {accountData.storageLimit}MB</div>
                      </div>
                      <div className="usage-item">
                        <div className="usage-label">API Calls</div>
                        <div className="usage-bar">
                          <div className="usage-fill" style={{width: `${(accountData.apiCalls / accountData.apiLimit) * 100}%`}}></div>
                        </div>
                        <div className="usage-text">{accountData.apiCalls} / {accountData.apiLimit}</div>
                      </div>
                    </div>
                  </div>

                  <div className="form-section">
                    <h3 className="section-title">
                      <FileText size={20} />
                      Transaction History
                    </h3>
                    <div className="transaction-list">
                      <div className="transaction-item">
                        <div className="transaction-info">
                          <h4>Trip Booking</h4>
                          <p>Mumbai to Pune</p>
                        </div>
                        <div className="transaction-amount negative">
                          -₹450
                        </div>
                      </div>
                      <div className="transaction-item">
                        <div className="transaction-info">
                          <h4>Wallet Refund</h4>
                          <p>Cancelled trip</p>
                        </div>
                        <div className="transaction-amount positive">
                          +₹450
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'help' && (
                <div>
                  <div className="form-section">
                    <h3 className="section-title">
                      <HelpCircle size={20} />
                      Help Center
                    </h3>
                    <div className="help-options">
                      <div className="help-card">
                        <div className="help-icon">
                          <MessageSquare size={24} />
                        </div>
                        <div className="help-content">
                          <h4>Live Chat</h4>
                          <p>Chat with our support team</p>
                          <button className="help-btn" onClick={handleStartChat}>Start Chat</button>
                        </div>
                      </div>
                      <div className="help-card">
                        <div className="help-icon">
                          <FileText size={24} />
                        </div>
                        <div className="help-content">
                          <h4>FAQs</h4>
                          <p>Find answers to common questions</p>
                          <button className="help-btn" onClick={handleViewFAQs}>View FAQs</button>
                        </div>
                      </div>
                      <div className="help-card">
                        <div className="help-icon">
                          <Mail size={24} />
                        </div>
                        <div className="help-content">
                          <h4>Email Support</h4>
                          <p>Get help via email</p>
                          <button className="help-btn" onClick={handleSendEmail}>Send Email</button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="form-section">
                    <h3 className="section-title">
                      <Download size={20} />
                      Quick Actions
                    </h3>
                    <div className="quick-actions">
                      <button className="action-btn" onClick={handleDownloadHistory}>
                        <Download size={16} />
                        Download Trip History
                      </button>
                      <button className="action-btn" onClick={handleGenerateInvoice}>
                        <FileText size={16} />
                        Generate Invoice
                      </button>
                      <button className="action-btn" onClick={handleViewBookings}>
                        <Calendar size={16} />
                        View Booking History
                      </button>
                      <button className="action-btn" onClick={handleViewNotifications}>
                        <Bell size={16} />
                        View Notifications
                      </button>
                      <button className="action-btn" onClick={handleClearCache}>
                        <Trash2 size={16} />
                        Clear Cache
                      </button>
                      <button className="action-btn" onClick={handleExportData}>
                        <Upload size={16} />
                        Export Data
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'notifications' && (
                <div>
                  <div className="form-section">
                    <h3 className="section-title">
                      <Bell size={20} />
                      Notification Preferences
                    </h3>
                    <div className="switch-group">
                      <div className="switch-label">
                        Email Notifications
                        <div className={`custom-switch ${notifications.email ? 'active' : ''}`} onClick={() => setNotifications({...notifications, email: !notifications.email})}>
                          <div className="switch-thumb"></div>
                        </div>
                      </div>
                    </div>
                    <div className="switch-group">
                      <div className="switch-label">
                        SMS Notifications
                        <div className={`custom-switch ${notifications.sms ? 'active' : ''}`} onClick={() => setNotifications({...notifications, sms: !notifications.sms})}>
                          <div className="switch-thumb"></div>
                        </div>
                      </div>
                    </div>
                    <div className="switch-group">
                      <div className="switch-label">
                        Push Notifications
                        <div className={`custom-switch ${notifications.push ? 'active' : ''}`} onClick={() => setNotifications({...notifications, push: !notifications.push})}>
                          <div className="switch-thumb"></div>
                        </div>
                      </div>
                    </div>
                    <div className="switch-group">
                      <div className="switch-label">
                        Booking Updates
                        <div className={`custom-switch ${notifications.bookingUpdates ? 'active' : ''}`} onClick={() => setNotifications({...notifications, bookingUpdates: !notifications.bookingUpdates})}>
                          <div className="switch-thumb"></div>
                        </div>
                      </div>
                    </div>
                    <div className="switch-group">
                      <div className="switch-label">
                        Promotional Offers
                        <div className={`custom-switch ${notifications.promotions ? 'active' : ''}`} onClick={() => setNotifications({...notifications, promotions: !notifications.promotions})}>
                          <div className="switch-thumb"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'preferences' && (
                <div>
                  <div className="form-section">
                    <h3 className="section-title">
                      <Settings size={20} />
                      App Preferences
                    </h3>
                    <div className="form-group">
                      <label className="form-label">Language</label>
                      <select className="form-input" value={preferences.language} onChange={(e) => {
                        const newPreferences = {...preferences, language: e.target.value};
                        setPreferences(newPreferences);
                        localStorage.setItem('userPreferences', JSON.stringify(newPreferences));
                        // Apply language change immediately
                        document.documentElement.lang = e.target.value;
                      }}>
                        <option value="english">English</option>
                        <option value="hindi">हिंदी</option>
                        <option value="marathi">मराठठी</option>
                        <option value="tamil">தமிழ்</option>
                        <option value="telugu">తెలుగు</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Currency</label>
                      <select className="form-input" value={preferences.currency} onChange={(e) => {
                        const newPreferences = {...preferences, currency: e.target.value};
                        setPreferences(newPreferences);
                        localStorage.setItem('userPreferences', JSON.stringify(newPreferences));
                        // Update currency display immediately
                        window.dispatchEvent(new CustomEvent('currencyChange', { detail: e.target.value }));
                      }}>
                        <option value="INR">Indian Rupee (₹)</option>
                        <option value="USD">US Dollar ($)</option>
                        <option value="EUR">Euro (€)</option>
                        <option value="GBP">British Pound (£)</option>
                        <option value="AED">UAE Dirham (د.إ)</option>
                      </select>
                    </div>
                    <div className="switch-group">
                      <div className="switch-label">
                        Auto Save Data
                        <div className={`custom-switch ${preferences.autoSave ? 'active' : ''}`} onClick={() => {
                          const newPreferences = {...preferences, autoSave: !preferences.autoSave};
                          setPreferences(newPreferences);
                          localStorage.setItem('userPreferences', JSON.stringify(newPreferences));
                        }}>
                          <div className="switch-thumb"></div>
                        </div>
                      </div>
                    </div>
                    <div className="switch-group">
                      <div className="switch-label">
                        Dark Mode
                        <div className={`custom-switch ${preferences.theme === 'dark' ? 'active' : ''}`} onClick={() => {
                          const newTheme = preferences.theme === 'dark' ? 'light' : 'dark';
                          const newPreferences = {...preferences, theme: newTheme};
                          setPreferences(newPreferences);
                          localStorage.setItem('userPreferences', JSON.stringify(newPreferences));
                          // Apply theme change immediately
                          if (newTheme === 'dark') {
                            document.documentElement.classList.add('dark');
                          } else {
                            document.documentElement.classList.remove('dark');
                          }
                        }}>
                          <div className="switch-thumb"></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="form-section">
                    <h3 className="section-title">
                      <Bell size={20} />
                      Notification Preferences
                    </h3>
                    <div className="switch-group">
                      <div className="switch-label">
                        Email Notifications
                        <div className={`custom-switch ${notifications.email ? 'active' : ''}`} onClick={() => {
                          const newNotifications = {...notifications, email: !notifications.email};
                          setNotifications(newNotifications);
                          localStorage.setItem('userNotifications', JSON.stringify(newNotifications));
                        }}>
                          <div className="switch-thumb"></div>
                        </div>
                      </div>
                    </div>
                    <div className="switch-group">
                      <div className="switch-label">
                        SMS Notifications
                        <div className={`custom-switch ${notifications.sms ? 'active' : ''}`} onClick={() => {
                          const newNotifications = {...notifications, sms: !notifications.sms};
                          setNotifications(newNotifications);
                          localStorage.setItem('userNotifications', JSON.stringify(newNotifications));
                        }}>
                          <div className="switch-thumb"></div>
                        </div>
                      </div>
                    </div>
                    <div className="switch-group">
                      <div className="switch-label">
                        Push Notifications
                        <div className={`custom-switch ${notifications.push ? 'active' : ''}`} onClick={() => {
                          const newNotifications = {...notifications, push: !notifications.push};
                          setNotifications(newNotifications);
                          localStorage.setItem('userNotifications', JSON.stringify(newNotifications));
                        }}>
                          <div className="switch-thumb"></div>
                        </div>
                      </div>
                    </div>
                    <div className="switch-group">
                      <div className="switch-label">
                        Booking Updates
                        <div className={`custom-switch ${notifications.bookingUpdates ? 'active' : ''}`} onClick={() => {
                          const newNotifications = {...notifications, bookingUpdates: !notifications.bookingUpdates};
                          setNotifications(newNotifications);
                          localStorage.setItem('userNotifications', JSON.stringify(newNotifications));
                        }}>
                          <div className="switch-thumb"></div>
                        </div>
                      </div>
                    </div>
                    <div className="switch-group">
                      <div className="switch-label">
                        Promotional Offers
                        <div className={`custom-switch ${notifications.promotions ? 'active' : ''}`} onClick={() => {
                          const newNotifications = {...notifications, promotions: !notifications.promotions};
                          setNotifications(newNotifications);
                          localStorage.setItem('userNotifications', JSON.stringify(newNotifications));
                        }}>
                          <div className="switch-thumb"></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="form-section">
                    <h3 className="section-title">
                      <Shield size={20} />
                      Privacy & Security
                    </h3>
                    <div className="switch-group">
                      <div className="switch-label">
                        Two-Factor Authentication
                        <div className={`custom-switch ${preferences.twoFactorAuth ? 'active' : ''}`} onClick={() => {
                          const newPreferences = {...preferences, twoFactorAuth: !preferences.twoFactorAuth};
                          setPreferences(newPreferences);
                          localStorage.setItem('userPreferences', JSON.stringify(newPreferences));
                        }}>
                          <div className="switch-thumb"></div>
                        </div>
                      </div>
                    </div>
                    <div className="switch-group">
                      <div className="switch-label">
                        Profile Visibility
                        <select className="form-input" value={preferences.profileVisibility || 'public'} onChange={(e) => {
                          const newPreferences = {...preferences, profileVisibility: e.target.value};
                          setPreferences(newPreferences);
                          localStorage.setItem('userPreferences', JSON.stringify(newPreferences));
                        }}>
                          <option value="public">Public</option>
                          <option value="friends">Friends Only</option>
                          <option value="private">Private</option>
                        </select>
                      </div>
                    </div>
                    <div className="switch-group">
                      <div className="switch-label">
                        Location Services
                        <div className={`custom-switch ${preferences.locationServices ? 'active' : ''}`} onClick={() => {
                          const newPreferences = {...preferences, locationServices: !preferences.locationServices};
                          setPreferences(newPreferences);
                          localStorage.setItem('userPreferences', JSON.stringify(newPreferences));
                        }}>
                          <div className="switch-thumb"></div>
                        </div>
                      </div>
                    </div>
                    <div className="switch-group">
                      <div className="switch-label">
                        Data Analytics
                        <div className={`custom-switch ${preferences.dataAnalytics ? 'active' : ''}`} onClick={() => {
                          const newPreferences = {...preferences, dataAnalytics: !preferences.dataAnalytics};
                          setPreferences(newPreferences);
                          localStorage.setItem('userPreferences', JSON.stringify(newPreferences));
                        }}>
                          <div className="switch-thumb"></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="form-section">
                    <h3 className="section-title">
                      <CreditCard size={20} />
                      Payment Preferences
                    </h3>
                    <div className="form-group">
                      <label className="form-label">Default Payment Method</label>
                      <select className="form-input" value={preferences.defaultPayment || 'card'} onChange={(e) => {
                        const newPreferences = {...preferences, defaultPayment: e.target.value};
                        setPreferences(newPreferences);
                        localStorage.setItem('userPreferences', JSON.stringify(newPreferences));
                      }}>
                        <option value="card">Credit/Debit Card</option>
                        <option value="upi">UPI</option>
                        <option value="wallet">Digital Wallet</option>
                        <option value="netbanking">Net Banking</option>
                        <option value="cash">Cash on Board</option>
                      </select>
                    </div>
                    <div className="switch-group">
                      <div className="switch-label">
                        Save Payment Methods
                        <div className={`custom-switch ${preferences.savePaymentMethods ? 'active' : ''}`} onClick={() => {
                          const newPreferences = {...preferences, savePaymentMethods: !preferences.savePaymentMethods};
                          setPreferences(newPreferences);
                          localStorage.setItem('userPreferences', JSON.stringify(newPreferences));
                        }}>
                          <div className="switch-thumb"></div>
                        </div>
                      </div>
                    </div>
                    <div className="switch-group">
                      <div className="switch-label">
                        Quick Payment
                        <div className={`custom-switch ${preferences.quickPayment ? 'active' : ''}`} onClick={() => {
                          const newPreferences = {...preferences, quickPayment: !preferences.quickPayment};
                          setPreferences(newPreferences);
                          localStorage.setItem('userPreferences', JSON.stringify(newPreferences));
                        }}>
                          <div className="switch-thumb"></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="form-section">
                    <h3 className="section-title">
                      <Award size={20} />
                      Travel Preferences
                    </h3>
                    <div className="form-group">
                      <label className="form-label">Preferred Seat Type</label>
                      <select className="form-input" value={preferences.preferredSeat || 'any'} onChange={(e) => {
                        const newPreferences = {...preferences, preferredSeat: e.target.value};
                        setPreferences(newPreferences);
                        localStorage.setItem('userPreferences', JSON.stringify(newPreferences));
                      }}>
                        <option value="any">Any</option>
                        <option value="window">Window</option>
                        <option value="aisle">Aisle</option>
                        <option value="middle">Middle</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Bus Type Preference</label>
                      <select className="form-input" value={preferences.busType || 'any'} onChange={(e) => {
                        const newPreferences = {...preferences, busType: e.target.value};
                        setPreferences(newPreferences);
                        localStorage.setItem('userPreferences', JSON.stringify(newPreferences));
                      }}>
                        <option value="any">Any</option>
                        <option value="ac">AC Bus</option>
                        <option value="nonac">Non-AC Bus</option>
                        <option value="sleeper">Sleeper</option>
                        <option value="semi-sleeper">Semi-Sleeper</option>
                      </select>
                    </div>
                    <div className="switch-group">
                      <div className="switch-label">
                        Travel Reminders
                        <div className={`custom-switch ${preferences.travelReminders ? 'active' : ''}`} onClick={() => {
                          const newPreferences = {...preferences, travelReminders: !preferences.travelReminders};
                          setPreferences(newPreferences);
                          localStorage.setItem('userPreferences', JSON.stringify(newPreferences));
                        }}>
                          <div className="switch-thumb"></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="form-section">
                    <h3 className="section-title">
                      <Smartphone size={20} />
                      Advanced Features
                    </h3>
                    <div className="switch-group">
                      <div className="switch-label">
                        Offline Mode
                        <div className={`custom-switch ${preferences.offlineMode ? 'active' : ''}`} onClick={() => {
                          const newPreferences = {...preferences, offlineMode: !preferences.offlineMode};
                          setPreferences(newPreferences);
                          localStorage.setItem('userPreferences', JSON.stringify(newPreferences));
                        }}>
                          <div className="switch-thumb"></div>
                        </div>
                      </div>
                    </div>
                    <div className="switch-group">
                      <div className="switch-label">
                        Auto Backup
                        <div className={`custom-switch ${preferences.autoBackup ? 'active' : ''}`} onClick={() => {
                          const newPreferences = {...preferences, autoBackup: !preferences.autoBackup};
                          setPreferences(newPreferences);
                          localStorage.setItem('userPreferences', JSON.stringify(newPreferences));
                        }}>
                          <div className="switch-thumb"></div>
                        </div>
                      </div>
                    </div>
                    <div className="switch-group">
                      <div className="switch-label">
                        Push Notifications
                        <div className={`custom-switch ${preferences.pushNotifications ? 'active' : ''}`} onClick={() => {
                          const newPreferences = {...preferences, pushNotifications: !preferences.pushNotifications};
                          setPreferences(newPreferences);
                          localStorage.setItem('userPreferences', JSON.stringify(newPreferences));
                        }}>
                          <div className="switch-thumb"></div>
                        </div>
                      </div>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Email Digest Frequency</label>
                      <select className="form-input" value={preferences.emailDigest || 'weekly'} onChange={(e) => {
                        const newPreferences = {...preferences, emailDigest: e.target.value};
                        setPreferences(newPreferences);
                        localStorage.setItem('userPreferences', JSON.stringify(newPreferences));
                      }}>
                        <option value="daily">Daily</option>
                        <option value="weekly">Weekly</option>
                        <option value="monthly">Monthly</option>
                        <option value="never">Never</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-section">
                    <h3 className="section-title">
                      <Battery size={20} />
                      Performance & Battery
                    </h3>
                    <div className="form-group">
                      <label className="form-label">Data Usage</label>
                      <select className="form-input" value={preferences.dataUsage || 'normal'} onChange={(e) => {
                        const newPreferences = {...preferences, dataUsage: e.target.value};
                        setPreferences(newPreferences);
                        localStorage.setItem('userPreferences', JSON.stringify(newPreferences));
                      }}>
                        <option value="low">Low (Save Data)</option>
                        <option value="normal">Normal</option>
                        <option value="high">High (Best Quality)</option>
                      </select>
                    </div>
                    <div className="switch-group">
                      <div className="switch-label">
                        Battery Optimization
                        <div className={`custom-switch ${preferences.batteryOptimization ? 'active' : ''}`} onClick={() => {
                          const newPreferences = {...preferences, batteryOptimization: !preferences.batteryOptimization};
                          setPreferences(newPreferences);
                          localStorage.setItem('userPreferences', JSON.stringify(newPreferences));
                        }}>
                          <div className="switch-thumb"></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="form-section">
                    <h3 className="section-title">
                      <MapPin size={20} />
                      Location & Tracking
                    </h3>
                    <div className="switch-group">
                      <div className="switch-label">
                        GPS Tracking
                        <div className={`custom-switch ${preferences.gpsTracking ? 'active' : ''}`} onClick={() => {
                          const newPreferences = {...preferences, gpsTracking: !preferences.gpsTracking};
                          setPreferences(newPreferences);
                          localStorage.setItem('userPreferences', JSON.stringify(newPreferences));
                        }}>
                          <div className="switch-thumb"></div>
                        </div>
                      </div>
                    </div>
                    <div className="switch-group">
                      <div className="switch-label">
                        Auto Check-in
                        <div className={`custom-switch ${preferences.autoCheckIn ? 'active' : ''}`} onClick={() => {
                          const newPreferences = {...preferences, autoCheckIn: !preferences.autoCheckIn};
                          setPreferences(newPreferences);
                          localStorage.setItem('userPreferences', JSON.stringify(newPreferences));
                        }}>
                          <div className="switch-thumb"></div>
                        </div>
                      </div>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Trip Sharing</label>
                      <select className="form-input" value={preferences.tripSharing || 'friends'} onChange={(e) => {
                        const newPreferences = {...preferences, tripSharing: e.target.value};
                        setPreferences(newPreferences);
                        localStorage.setItem('userPreferences', JSON.stringify(newPreferences));
                      }}>
                        <option value="private">Private</option>
                        <option value="friends">Friends Only</option>
                        <option value="public">Public</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-section">
                    <h3 className="section-title">
                      <Zap size={20} />
                      Smart Features
                    </h3>
                    <div className="switch-group">
                      <div className="switch-label">
                        Smart Recommendations
                        <div className={`custom-switch ${preferences.smartRecommendations ? 'active' : ''}`} onClick={() => {
                          const newPreferences = {...preferences, smartRecommendations: !preferences.smartRecommendations};
                          setPreferences(newPreferences);
                          localStorage.setItem('userPreferences', JSON.stringify(newPreferences));
                        }}>
                          <div className="switch-thumb"></div>
                        </div>
                      </div>
                    </div>
                    <div className="switch-group">
                      <div className="switch-label">
                        Price Alerts
                        <div className={`custom-switch ${preferences.priceAlerts ? 'active' : ''}`} onClick={() => {
                          const newPreferences = {...preferences, priceAlerts: !preferences.priceAlerts};
                          setPreferences(newPreferences);
                          localStorage.setItem('userPreferences', JSON.stringify(newPreferences));
                        }}>
                          <div className="switch-thumb"></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="action-buttons">
                    <button className="save-btn" onClick={() => {
                      // Save all preferences at once
                      localStorage.setItem('userPreferences', JSON.stringify(preferences));
                      localStorage.setItem('userNotifications', JSON.stringify(notifications));
                      alert('Settings saved successfully!');
                    }}>
                      <Save size={16} />
                      Save All Settings
                    </button>
                    <button className="cancel-btn" onClick={() => {
                      // Reset to defaults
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
                      setPreferences(defaultPreferences);
                      localStorage.setItem('userPreferences', JSON.stringify(defaultPreferences));
                    }}>
                      <X size={16} />
                      Reset to Defaults
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </div>

          {/* Stats Card */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="profile-card"
          >
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-value">{loyaltyPoints}</div>
                <div className="stat-label">Loyalty Points</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">{membershipLevel}</div>
                <div className="stat-label">Membership Level</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">{nextLevelPoints}</div>
                <div className="stat-label">Points to Next Level</div>
              </div>
            </div>
            
            <div className="action-buttons">
              <button className="save-btn" onClick={handleSave}>
                <Save size={16} />
                Save All Changes
              </button>
              <button className="cancel-btn" onClick={handleLogout}>
                <LogOut size={16} />
                Logout
              </button>
            </div>
          </motion.div>
        </div>
        </>
      )}
      </div>
    </div>
  );
}
