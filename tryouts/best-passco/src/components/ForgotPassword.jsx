import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthShell from './AuthShell';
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
    <AuthShell
      badge="Password help"
      title="Reset your password"
      subtitle="Enter your email address and we'll send you a secure link to continue."
      screenClassName="auth-screen-forgot"
    >
      <div className="auth-entry">
        <form onSubmit={handleSubmit} className="auth-form">
          {error && <div className="error-message">{error}</div>}
          {message && <div className="success-message">{message}</div>}

          <div className="form-group">
            <label className="form-label" htmlFor="forgot-email">Email address</label>
            <input
              id="forgot-email"
              type="email"
              className="form-input"
              placeholder="Email address"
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

        <div className="auth-toggle">
          <p>
            Remember your password?{' '}
            <button type="button" className="toggle-btn" onClick={() => navigate('/auth')}>
              Sign in
            </button>
          </p>
        </div>
      </div>
    </AuthShell>
  );
};

export default ForgotPassword;
