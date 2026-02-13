import React, { useState } from 'react';

function WalletPage() {
  const [activeTab, setActiveTab] = useState('balance');
  const [addAmount, setAddAmount] = useState('');

  // Sample wallet data
  const currentBalance = 2500;
  const transactions = [
    {
      id: 'TXN001',
      type: 'credit',
      amount: 1000,
      description: 'Wallet Recharge',
      date: '2024-02-10',
      paymentMethod: 'Credit Card'
    },
    {
      id: 'TXN002',
      type: 'debit',
      amount: 800,
      description: 'Bus Booking - Mumbai to Pune',
      date: '2024-02-08',
      bookingId: 'BK001'
    },
    {
      id: 'TXN003',
      type: 'credit',
      amount: 500,
      description: 'Refund - Cancelled Booking',
      date: '2024-02-05',
      bookingId: 'BK005'
    },
    {
      id: 'TXN004',
      type: 'debit',
      amount: 1200,
      description: 'Bus Booking - Delhi to Jaipur',
      date: '2024-01-20',
      bookingId: 'BK004'
    }
  ];

  const paymentMethods = [
    { id: 'credit-card', name: 'Credit Card', icon: '💳' },
    { id: 'debit-card', name: 'Debit Card', icon: '💳' },
    { id: 'upi', name: 'UPI', icon: '📱' },
    { id: 'net-banking', name: 'Net Banking', icon: '🏦' }
  ];

  const handleAddMoney = () => {
    if (!addAmount || addAmount <= 0) {
      alert('Please enter a valid amount');
      return;
    }
    alert(`Adding ₹${addAmount} to wallet`);
    // Add money logic here
    setAddAmount('');
  };

  const handlePaymentMethod = (method) => {
    alert(`Selected payment method: ${method.name}`);
    // Payment method selection logic here
  };

  return (
    <div className="wallet-page">
      <div className="wallet-header">
        <h1>My Wallet</h1>
        <p>Manage your wallet balance and transactions</p>
      </div>

      <div className="wallet-balance-card">
        <div className="balance-info">
          <h2>Current Balance</h2>
          <div className="balance-amount">₹{currentBalance}</div>
        </div>
        <div className="balance-actions">
          <button 
            className="btn btn-primary"
            onClick={() => setActiveTab('add-money')}
          >
            Add Money
          </button>
        </div>
      </div>

      <div className="wallet-tabs">
        <button 
          className={`tab-btn ${activeTab === 'balance' ? 'active' : ''}`}
          onClick={() => setActiveTab('balance')}
        >
          Balance
        </button>
        <button 
          className={`tab-btn ${activeTab === 'add-money' ? 'active' : ''}`}
          onClick={() => setActiveTab('add-money')}
        >
          Add Money
        </button>
        <button 
          className={`tab-btn ${activeTab === 'transactions' ? 'active' : ''}`}
          onClick={() => setActiveTab('transactions')}
        >
          Transactions
        </button>
      </div>

      {activeTab === 'balance' && (
        <div className="balance-section">
          <div className="quick-recharge">
            <h3>Quick Recharge</h3>
            <div className="recharge-amounts">
              {[500, 1000, 2000, 5000].map((amount) => (
                <button 
                  key={amount}
                  className="recharge-btn"
                  onClick={() => setAddAmount(amount)}
                >
                  ₹{amount}
                </button>
              ))}
            </div>
          </div>

          <div className="wallet-stats">
            <h3>Wallet Statistics</h3>
            <div className="stats-grid">
              <div className="stat-card">
                <h4>Total Added</h4>
                <p>₹5,000</p>
              </div>
              <div className="stat-card">
                <h4>Total Spent</h4>
                <p>₹2,500</p>
              </div>
              <div className="stat-card">
                <h4>This Month</h4>
                <p>₹1,200</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'add-money' && (
        <div className="add-money-section">
          <div className="add-money-form">
            <h3>Add Money to Wallet</h3>
            <div className="form-group">
              <label>Enter Amount</label>
              <input
                type="number"
                placeholder="Enter amount"
                value={addAmount}
                onChange={(e) => setAddAmount(e.target.value)}
                min="1"
              />
            </div>
            <button className="btn btn-primary" onClick={handleAddMoney}>
              Add ₹{addAmount || '0'}
            </button>
          </div>

          <div className="payment-methods">
            <h3>Select Payment Method</h3>
            <div className="payment-grid">
              {paymentMethods.map((method) => (
                <div 
                  key={method.id}
                  className="payment-method-card"
                  onClick={() => handlePaymentMethod(method)}
                >
                  <div className="payment-icon">{method.icon}</div>
                  <h4>{method.name}</h4>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'transactions' && (
        <div className="transactions-section">
          <h3>Transaction History</h3>
          <div className="transactions-list">
            {transactions.map((transaction) => (
              <div key={transaction.id} className="transaction-card">
                <div className="transaction-info">
                  <div className="transaction-details">
                    <h4>{transaction.description}</h4>
                    <p>{transaction.date}</p>
                    {transaction.bookingId && (
                      <p className="booking-id">Booking ID: {transaction.bookingId}</p>
                    )}
                    {transaction.paymentMethod && (
                      <p className="payment-method">Paid via {transaction.paymentMethod}</p>
                    )}
                  </div>
                  <div className={`transaction-amount ${transaction.type}`}>
                    {transaction.type === 'credit' ? '+' : '-'}₹{transaction.amount}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default WalletPage;
