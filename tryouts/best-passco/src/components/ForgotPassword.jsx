import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { HiAcademicCap } from 'react-icons/hi';
import '../styles/Intro.css';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);

    try {
      const response = await fetch('http://localhost:5001/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Failed to send reset link');
      } else {
        setMessage(data.message || 'If that email exists, a reset link has been sent. Check your inbox!');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="examprep-container">
      <div className="background-overlay"></div>
      <div className="content-wrapper">
        <div className="logo">
          <img src="/lumi-logo.png" alt="Lumi Logo" style={{ width: '80px', height: '80px' }} />
        </div>
        <h1 className="title">Reset <span className="highlight">Password</span></h1>
        <p className="subtitle" style={{ fontSize: '16px', fontWeight: '500', color: '#e0e0e0', marginTop: '12px' }}>
          Enter your email to receive a password reset link
        </p>
        
        <div className="form-card">
          <form onSubmit={handleSubmit}>
            {error && <div className="error-message">{error}</div>}
            {message && <div style={{ padding: '10px', backgroundColor: 'rgba(40,167,69,0.1)', color: '#28a745', borderRadius: '4px', marginBottom: '15px' }}>{message}</div>}
            
            <div className="form-group">
              <label className="form-label">Email Address *</label>
              <input
                type="email"
                className="form-input"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
                required
              />
            </div>
            
            <button type="submit" className={`get-started-btn ${loading ? 'loading' : ''}`} disabled={loading}>
              {loading ? 'Sending...' : 'Send Reset Link'}
            </button>
          </form>
          
          <div className="auth-toggle" style={{ marginTop: '20px' }}>
            <p>
              Remember your password?{' '}
              <button type="button" className="toggle-btn" onClick={() => navigate('/auth')}>
                Sign in
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
