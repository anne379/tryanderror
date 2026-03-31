import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { HiEye, HiEyeOff } from 'react-icons/hi';
import '../styles/Intro.css';



const Auth = ({ onAuthSuccess }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isLogin, setIsLogin] = useState(location.state?.isLogin !== false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    examType: 'WASSCE',
    yearsOfStudy: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const API_BASE_URL = `${'http://localhost:5001'}/api/auth`;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);


    if (!formData.email || !formData.password) {
      setError('Please fill in all required fields');
      setLoading(false);
      return;
    }

    if (!isLogin) {
      // Additional validation for signup
      if (!formData.firstName || !formData.lastName || !formData.yearsOfStudy) {
        setError('Please fill in all required fields');
        setLoading(false);
        return;
      }

      if (formData.password !== formData.confirmPassword) {
        setError('Passwords do not match');
        setLoading(false);
        return;
      }

      const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_])[A-Za-z\d\W_]{8,}$/;
      if (!passwordRegex.test(formData.password)) {
        setError('Password must be at least 8 characters and contain an uppercase letter, a lowercase letter, a number, and a symbol.');
        setLoading(false);
        return;
      }
    }

    try {
      if (isLogin) {

        const response = await fetch(`${API_BASE_URL}/login`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          credentials: 'include',
          body: JSON.stringify({
            email: formData.email,
            password: formData.password
          })
        });

        const data = await response.json();

        if (!response.ok) {
          setError(data.error || 'Login failed');
          setLoading(false);
          return;
        }


        const userData = {
          ...data.user,
          token: data.token,
          isNewUser: false
        };

        onAuthSuccess(userData);

      } else {

        const response = await fetch(`${API_BASE_URL}/signup`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          credentials: 'include',
          body: JSON.stringify({
            firstName: formData.firstName,
            lastName: formData.lastName,
            email: formData.email,
            password: formData.password,
            examType: 'WASSCE',
            yearsOfStudy: formData.yearsOfStudy
          })
        });

        const data = await response.json();

        if (!response.ok) {
          setError(data.error || 'Signup failed');
          setLoading(false);
          return;
        }


        const userData = {
          ...data.user,
          isNewUser: true
        };

        onAuthSuccess(userData);
      }
    } catch (err) {
      console.error('Auth error:', err);
      setError('Network error. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  const toggleAuthMode = () => {
    setIsLogin(!isLogin);
    setError('');
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      confirmPassword: '',
      examType: 'WASSCE',
      yearsOfStudy: ''
    });
  };

  return (
    <div className="examprep-container">
      <div className="background-overlay"></div>

      <div className="content-wrapper">
        <div className="logo">
          <img src="/lumi-logo.png" alt="Lumi Logo" className="auth-logo-image" />
        </div>

        <h1 className="title">
          {isLogin ? 'Welcome back to' : 'Join'} <span className="highlight">Lumi</span>
        </h1>
        <p className="subtitle auth-subtitle">
          {isLogin
            ? 'Sign in to continue your learning journey'
            : 'Create your account and start preparing for success'
          }
        </p>

        <div className="form-card">
          <form onSubmit={handleSubmit}>
            {error && (
              <div className="error-message">
                {error}
              </div>
            )}

            {!isLogin && (
              <>
                <div className="form-group">
                  <label className="form-label">First Name *</label>
                  <input
                    type="text"
                    name="firstName"
                    className={`form-input ${error && !formData.firstName ? 'error' : ''}`}
                    placeholder="Enter your first name"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    disabled={loading}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Last Name *</label>
                  <input
                    type="text"
                    name="lastName"
                    className={`form-input ${error && !formData.lastName ? 'error' : ''}`}
                    placeholder="Enter your last name"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    disabled={loading}
                    required
                  />
                </div>
              </>
            )}

            <div className="form-group">
              <label className="form-label">Email Address *</label>
              <input
                type="email"
                name="email"
                className={`form-input ${error && !formData.email ? 'error' : ''}`}
                placeholder="Enter your email address"
                value={formData.email}
                onChange={handleInputChange}
                disabled={loading}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Password *</label>
              <div className="password-input-wrap">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  className={`form-input password-input ${error && !formData.password ? 'error' : ''}`}
                  placeholder={isLogin ? "Enter your password" : "Create a strong password"}
                  value={formData.password}
                  onChange={handleInputChange}
                  disabled={loading}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="password-toggle-btn"
                  disabled={loading}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <HiEyeOff /> : <HiEye />}
                </button>
              </div>

              {isLogin && (
                <div className="forgot-password-row">
                  <button
                    type="button"
                    onClick={() => navigate('/forgot-password')}
                    className="forgot-password-btn"
                  >
                    Forgot Password?
                  </button>
                </div>
              )}
            </div>

            {!isLogin && (
              <>
                <div className="form-group">
                  <label className="form-label">Confirm Password *</label>
                  <div className="password-input-wrap">
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      name="confirmPassword"
                      className={`form-input password-input ${error && formData.password !== formData.confirmPassword ? 'error' : ''}`}
                      placeholder="Confirm your password"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      disabled={loading}
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="password-toggle-btn"
                      disabled={loading}
                      aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                    >
                      {showConfirmPassword ? <HiEyeOff /> : <HiEye />}
                    </button>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Years of Study *</label>
                  <select
                    name="yearsOfStudy"
                    className={`form-input ${error && !formData.yearsOfStudy ? 'error' : ''}`}
                    value={formData.yearsOfStudy}
                    onChange={handleInputChange}
                    disabled={loading}
                    required
                  >
                    <option value="">Select your current level</option>
                    <option value="SHS1">SHS 1 (Senior High School 1)</option>
                    <option value="SHS2">SHS 2 (Senior High School 2)</option>
                    <option value="SHS3">SHS 3 (Senior High School 3)</option>
                  </select>
                </div>
              </>
            )}

            <button
              type="submit"
              className={`get-started-btn ${loading ? 'loading' : ''}`}
              disabled={loading}
            >
              {loading ? (isLogin ? 'Signing In...' : 'Creating Account...') : (isLogin ? 'Sign In' : 'Create Account')}
            </button>
          </form>

          <div className="auth-toggle">
            {isLogin ? (
              <p>
                Don't have an account?{' '}
                <button
                  type="button"
                  className="toggle-btn"
                  onClick={toggleAuthMode}
                  disabled={loading}
                >
                  Sign up
                </button>
              </p>
            ) : (
              <p>
                Already have an account?{' '}
                <button
                  type="button"
                  className="toggle-btn"
                  onClick={toggleAuthMode}
                  disabled={loading}
                >
                  Sign in
                </button>
              </p>
            )}
          </div>
        </div>
      </div>


    </div>
  );
};

export default Auth;