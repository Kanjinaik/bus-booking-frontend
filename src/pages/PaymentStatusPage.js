import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { Check, AlertCircle, Clock, RefreshCw } from 'lucide-react';
import { Container, Card, Button } from '../styles/DesignSystem';

export default function PaymentStatusPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { paymentData, bookingId } = location.state || {};
  
  const [paymentStatus, setPaymentStatus] = useState('processing');
  const [isChecking, setIsChecking] = useState(false);

  const checkPaymentStatus = () => {
    setIsChecking(true);
    
    // Get payment data from localStorage or use passed data
    const lastPayment = JSON.parse(localStorage.getItem('lastPayment') || '{}');
    const currentPaymentData = paymentData || lastPayment;
    
    console.log('checkPaymentStatus - currentPaymentData:', currentPaymentData);
    
    if (currentPaymentData.status === 'success') {
      setPaymentStatus('success');
      console.log('Payment successful, redirecting to booking-success in 3 seconds...');
      // Auto-redirect to success page after 3 seconds
      setTimeout(() => {
        const finalBookingId = currentPaymentData.bookingDetails?.bookingId || currentPaymentData.bookingId || bookingId;
        console.log('Redirecting to booking-success with bookingId:', finalBookingId);
        navigate('/booking-success', {
          state: {
            bookingId: finalBookingId,
            paymentData: currentPaymentData,
            selectedBus: currentPaymentData.bookingDetails?.selectedBus,
            selectedSeats: currentPaymentData.bookingDetails?.selectedSeats,
            totalPrice: currentPaymentData.bookingDetails?.totalPrice
          }
        });
      }, 3000);
    } else if (currentPaymentData.status === 'failed' || currentPaymentData.status === 'dismissed') {
      setPaymentStatus('failed');
    } else {
      setPaymentStatus('processing');
    }
    
    setIsChecking(false);
  };

  useEffect(() => {
    // Get payment data from localStorage or use passed data
    const lastPayment = JSON.parse(localStorage.getItem('lastPayment') || '{}');
    const currentPaymentData = paymentData || lastPayment;
    
    console.log('PaymentStatusPage - paymentData:', paymentData);
    console.log('PaymentStatusPage - bookingId:', bookingId);
    console.log('PaymentStatusPage - lastPayment:', lastPayment);
    
    // Only redirect to home if no payment data at all
    if (!paymentData && !bookingId && (!lastPayment || !lastPayment.status)) {
      console.log('No payment data found, redirecting to home');
      navigate('/');
      return;
    }

    // Check payment status automatically
    checkPaymentStatus();
    
    // Set up periodic status checking
    const interval = setInterval(() => {
      checkPaymentStatus();
    }, 5000); // Check every 5 seconds

    return () => clearInterval(interval);
  }, [paymentData, bookingId, navigate]);

  const getStatusIcon = () => {
    switch (paymentStatus) {
      case 'success':
        return <Check className="w-8 h-8 text-green-600" />;
      case 'failed':
        return <AlertCircle className="w-8 h-8 text-red-600" />;
      default:
        return <Clock className="w-8 h-8 text-blue-600" />;
    }
  };

  const getStatusColor = () => {
    switch (paymentStatus) {
      case 'success':
        return 'bg-green-100 border-green-200';
      case 'failed':
        return 'bg-red-100 border-red-200';
      default:
        return 'bg-blue-100 border-blue-200';
    }
  };

  const getStatusText = () => {
    switch (paymentStatus) {
      case 'success':
        return 'Payment Successful!';
      case 'failed':
        return 'Payment Failed';
      default:
        return 'Processing Payment...';
    }
  };

  const getStatusMessage = () => {
    switch (paymentStatus) {
      case 'success':
        return 'Your payment has been successfully processed. Redirecting to booking confirmation...';
      case 'failed':
        return 'Payment could not be processed. Please try again.';
      default:
        return 'We are processing your payment. Please wait...';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Container className="py-8">
        <div className="max-w-md mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <Card className={`p-8 border-2 ${getStatusColor()}`}>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2 }}
                className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
              >
                {getStatusIcon()}
              </motion.div>

              <h1 className="text-2xl font-bold mb-4">{getStatusText()}</h1>
              <p className="text-gray-600 mb-6">{getStatusMessage()}</p>

              {paymentStatus === 'processing' && (
                <div className="flex items-center justify-center space-x-2 mb-6">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  >
                    <RefreshCw className="w-5 h-5 text-blue-600" />
                  </motion.div>
                  <span className="text-sm text-gray-600">
                    Checking payment status...
                  </span>
                </div>
              )}

              {paymentData && (
                <div className="text-left space-y-3 mb-6">
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                    <span className="text-sm text-gray-600">Payment ID:</span>
                    <span className="font-mono text-sm">{paymentData.razorpay_payment_id}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                    <span className="text-sm text-gray-600">Amount:</span>
                    <span className="font-semibold">₹{paymentData.amount}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                    <span className="text-sm text-gray-600">Time:</span>
                    <span className="text-sm">{new Date(paymentData.timestamp).toLocaleTimeString()}</span>
                  </div>
                </div>
              )}

              <div className="space-y-3">
                <Button
                  onClick={checkPaymentStatus}
                  disabled={isChecking}
                  className="w-full"
                  variant="outline"
                >
                  {isChecking ? (
                    <div className="flex items-center space-x-2">
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Checking...</span>
                    </div>
                  ) : (
                    <div className="flex items-center space-x-2">
                      <RefreshCw className="w-4 h-4" />
                      <span>Check Status</span>
                    </div>
                  )}
                </Button>

                {paymentStatus === 'failed' && (
                  <Button
                    onClick={() => navigate('/payment')}
                    className="w-full"
                  >
                    Try Again
                  </Button>
                )}

                <Button
                  variant="outline"
                  onClick={() => navigate('/dashboard')}
                  className="w-full"
                >
                  Go to Dashboard
                </Button>
              </div>
            </Card>
          </motion.div>
        </div>
      </Container>
    </div>
  );
}
