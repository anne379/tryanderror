import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { HiEye, HiEyeOff } from 'react-icons/hi';
import AuthShell from './AuthShell';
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
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleGooglePlaceholder = () => {
    setError('Google sign-in is coming soon. Please continue with email for now.');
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

  const title = isLogin
    ? 'Welcome back to Lumi'
    : 'Create your Lumi account';

  const subtitle = isLogin
    ? 'Sign in to continue your focused WASSCE preparation with practice, mock exams, and progress tracking in one place.'
    : 'Start with a free account and build a calmer, more structured exam routine from your first session.';

  return (
    <AuthShell
      badge={isLogin ? 'Welcome back' : 'Create your account'}
      title={title}
      subtitle={subtitle}
      screenClassName={isLogin ? '' : 'auth-screen-signup'}
    >
      <div className="auth-entry">
        <div className="auth-actions-stack">
          <button
            type="button"
            className="google-signin-btn"
            onClick={handleGooglePlaceholder}
            disabled={loading}
          >
            <span className="google-icon" aria-hidden="true">
              <span className="google-mark">G</span>
            </span>
            <span>Continue with Google</span>
          </button>

          <div className="divider">
            <span>or continue with email</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          {!isLogin && (
            <div className="auth-name-grid">
              <div className="form-group">
                <label className="form-label" htmlFor="firstName">First name</label>
                <input
                  id="firstName"
                  type="text"
                  name="firstName"
                  className={`form-input ${error && !formData.firstName ? 'error' : ''}`}
                  placeholder="First name"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  disabled={loading}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="lastName">Last name</label>
                <input
                  id="lastName"
                  type="text"
                  name="lastName"
                  className={`form-input ${error && !formData.lastName ? 'error' : ''}`}
                  placeholder="Last name"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  disabled={loading}
                  required
                />
              </div>
            </div>
          )}

          <div className="form-group">
            <label className="form-label" htmlFor="email">Email address</label>
            <input
              id="email"
              type="email"
              name="email"
              className={`form-input ${error && !formData.email ? 'error' : ''}`}
              placeholder="Email address"
              value={formData.email}
              onChange={handleInputChange}
              disabled={loading}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="password">Password</label>
            <div className="password-input-wrap">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                name="password"
                className={`form-input password-input ${error && !formData.password ? 'error' : ''}`}
                placeholder={isLogin ? 'Password' : 'Create password'}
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
                aria-label={showPassword ? 'Hide password' : 'Show password'}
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
                  Forgot password?
                </button>
              </div>
            )}
          </div>

          {!isLogin && (
            <>
              <div className="form-group">
                <label className="form-label" htmlFor="confirmPassword">Confirm password</label>
                <div className="password-input-wrap">
                  <input
                    id="confirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    className={`form-input password-input ${error && formData.password !== formData.confirmPassword ? 'error' : ''}`}
                    placeholder="Confirm password"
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
                    aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                  >
                    {showConfirmPassword ? <HiEyeOff /> : <HiEye />}
                  </button>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="yearsOfStudy">Years of study</label>
                <select
                  id="yearsOfStudy"
                  name="yearsOfStudy"
                  className={`form-select ${error && !formData.yearsOfStudy ? 'error' : ''}`}
                  value={formData.yearsOfStudy}
                  onChange={handleInputChange}
                  disabled={loading}
                  required
                >
                  <option value="">Select your level</option>
                  <option value="SHS1">SHS 1</option>
                  <option value="SHS2">SHS 2</option>
                  <option value="SHS3">SHS 3</option>
                </select>
              </div>
            </>
          )}

          <button
            type="submit"
            className={`get-started-btn ${loading ? 'loading' : ''}`}
            disabled={loading}
          >
            {loading ? (isLogin ? 'Signing in...' : 'Creating account...') : (isLogin ? 'Continue with email' : 'Create account')}
          </button>
        </form>

        <p className="terms-note">
          By {isLogin ? 'signing in' : 'creating an account'}, I agree to Lumi&apos;s <a href="#0">Terms</a>, <a href="#0">Privacy Policy</a>, and <a href="#0">Cookie Notice</a>.
        </p>

        <div className="auth-toggle">
          {isLogin ? (
            <p>
              New to Lumi?{' '}
              <button
                type="button"
                className="toggle-btn"
                onClick={toggleAuthMode}
                disabled={loading}
              >
                Create an account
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
    </AuthShell>
  );
};

export default Auth;
