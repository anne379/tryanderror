import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { HiEye, HiEyeOff } from 'react-icons/hi';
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
      <div className="examprep-container">
        <div className="background-overlay"></div>
        <div className="content-wrapper">
          <div className="form-card" style={{ textAlign: 'center' }}>
            <h2>Invalid Link</h2>
            <p style={{marginBottom: "20px", marginTop: "10px"}}>This password reset link is invalid or has expired.</p>
            <button className="get-started-btn" onClick={() => navigate('/forgot-password')}>
              Request New Link
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="examprep-container">
      <div className="background-overlay"></div>
      <div className="content-wrapper">
        <div className="logo">
          <img src="/lumi-logo.png" alt="Lumi Logo" style={{ width: '80px', height: '80px' }} />
        </div>
        <h1 className="title">Create New <span className="highlight">Password</span></h1>
        
        <div className="form-card">
          <form onSubmit={handleSubmit}>
            {error && <div className="error-message">{error}</div>}
            {message && <div style={{ padding: '10px', backgroundColor: 'rgba(40,167,69,0.1)', color: '#28a745', borderRadius: '4px', marginBottom: '15px' }}>{message}<br/>Redirecting to login...</div>}
            
            <div className="form-group">
              <label className="form-label">New Password *</label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPassword ? "text" : "password"}
                  className="form-input"
                  placeholder="Enter new password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  disabled={loading}
                  required
                  style={{ paddingRight: '45px' }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)',
                    background: 'none', border: 'none', cursor: 'pointer', fontSize: '20px', color: '#666',
                    padding: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center'
                  }}
                >
                  {showPassword ? <HiEyeOff /> : <HiEye />}
                </button>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Confirm Password *</label>
              <input
                type={showPassword ? "text" : "password"}
                className="form-input"
                placeholder="Confirm new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                disabled={loading}
                required
              />
            </div>
            
            <button type="submit" className={`get-started-btn ${loading ? 'loading' : ''}`} disabled={loading || message}>
              {loading ? 'Updating...' : 'Update Password'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
