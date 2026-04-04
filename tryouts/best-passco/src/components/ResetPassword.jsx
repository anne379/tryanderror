import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { HiEye, HiEyeOff } from 'react-icons/hi';
import AuthShell from './AuthShell';
import '../styles/Intro.css';

const ResetPassword = () => {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    if (!token) {
      setError('Invalid or missing reset token.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_])[A-Za-z\d\W_]{8,}$/;
    if (!passwordRegex.test(newPassword)) {
      setError('Password must be at least 8 characters and contain an uppercase letter, a lowercase letter, a number, and a symbol.');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('http://localhost:5001/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, newPassword })
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Failed to reset password');
      } else {
        setMessage('Password updated successfully!');
        setTimeout(() => navigate('/auth'), 3000);
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!token) {
    return (
      <AuthShell
        badge="Reset unavailable"
        title="Invalid reset link"
        subtitle="This password reset link is invalid or has expired."
      >
        <div className="auth-entry">
            <button className="get-started-btn" onClick={() => navigate('/forgot-password')}>
              Request New Link
            </button>
        </div>
      </AuthShell>
    );
  }

  return (
    <AuthShell
      badge="Create new password"
      title="Choose a new password"
      subtitle="Enter a strong new password, then confirm it to finish resetting your account."
    >
      <div className="auth-entry">
          <form onSubmit={handleSubmit} className="auth-form">
            {error && <div className="error-message">{error}</div>}
            {message && <div className="success-message">{message}<br />Redirecting to login...</div>}
            
            <div className="form-group">
              <label className="form-label" htmlFor="new-password">New password</label>
              <div className="password-input-wrap">
                <input
                  id="new-password"
                  type={showPassword ? 'text' : 'password'}
                  className="form-input password-input"
                  placeholder="New password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  disabled={loading}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="password-toggle-btn"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <HiEyeOff /> : <HiEye />}
                </button>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="confirm-password">Confirm password</label>
              <input
                id="confirm-password"
                type={showPassword ? 'text' : 'password'}
                className="form-input"
                placeholder="Confirm password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                disabled={loading}
                required
              />
            </div>
            
            <button type="submit" className={`get-started-btn ${loading ? 'loading' : ''}`} disabled={loading || !!message}>
              {loading ? 'Updating...' : 'Update Password'}
            </button>
          </form>
      </div>
    </AuthShell>
  );
};

export default ResetPassword;
