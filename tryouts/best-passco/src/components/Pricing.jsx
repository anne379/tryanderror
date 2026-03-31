import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { HiCheckCircle, HiArrowLeft, HiSparkles, HiOfficeBuilding, HiAcademicCap } from 'react-icons/hi';
import { usePaystackPayment } from 'react-paystack';
import '../styles/Pricing.css';

export default function Pricing() {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate('/dashboard');
  };

  const [isVerifying, setIsVerifying] = useState(false);

  const userData = JSON.parse(sessionStorage.getItem('examPrepUserData') || '{}');
  const userAuth = JSON.parse(sessionStorage.getItem('examPrepAuth') || '{}');

  const isPro = ['lumi pro', 'lumi for schools', 'pro'].includes(userData?.subscription?.toLowerCase() || '');

  const config = {
    reference: (new Date()).getTime().toString(),
    email: userData.email || 'guest@lumi.edu',
    amount: 300 * 100,
    publicKey: import.meta.env.VITE_PAYSTACK_PUBLIC_KEY || '',
    currency: 'GHS',
  };

  const initializePayment = usePaystackPayment(config);

  const onSuccess = async (reference) => {
    setIsVerifying(true);
    try {
      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL || 'http://localhost:5001'}/api/payment/verify`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${userAuth.token || ''}`
        },
        credentials: 'include',
        body: JSON.stringify({ reference: reference.reference })
      });

      const data = await response.json();

      if (response.ok && data.success) {

        const updatedUserData = { ...userData, subscription: 'Lumi Pro' };
        sessionStorage.setItem('examPrepUserData', JSON.stringify(updatedUserData));
        alert('🎉 Payment Successful! Welcome to Lumi Pro. Your AI Examiner is fully unlocked.');
        navigate('/dashboard');
      } else {
        alert(`Payment verified, but there was an issue upgrading your account: ${data.error}. Please contact support.`);
      }
    } catch (error) {
      console.error('Verification error:', error);
      alert('Error verifying payment on our servers. Your money is safe, but please contact support.');
    } finally {
      setIsVerifying(false);
    }
  };

  const onClose = () => {
    console.log('Payment window closed.');
  };

  const handleSubscribe = (tier) => {
    if (tier === 'Lumi Pro') {
      if (!userData.email) {
        alert('Please sign in to upgrade to Lumi Pro.');
        return;
      }
      initializePayment({ onSuccess, onClose });
    } else {
      alert(`🌟 Ready to unlock your personal AI WAEC Examiner?\n\nWe are currently integrating our secure Mobile Money gateway for the ${tier} plan. Please check back very soon!`);
    }
  };

  return (
    <div className="pricing-container">
      {/* Background decoration */}
      <div className="pricing-bg-blob-1"></div>
      <div className="pricing-bg-blob-2"></div>

      <div className="back-btn-container">
        <button className="pricing-back-btn" onClick={handleBack}>
          <HiArrowLeft size={20} /> Back to Dashboard
        </button>
      </div>

      <div className="pricing-header">
        <h1>Unlock Your Full Potential</h1>
        <p>Choose the plan that fits you best and get your own personal AI WAEC Examiner today.</p>
      </div>

      <div className="pricing-grid">
        {/* FREE TIER */}
        <div className="pricing-card">
          <div className="tier-icon tier-icon-basic"><HiAcademicCap size={32} /></div>
          <h2 className="tier-name">Lumi Basic</h2>
          <div className="tier-price">
            <span className="currency">GHS</span>
            <span>0</span>
          </div>
          <p className="tier-description">Perfect for trying out the platform and practicing standard MCQs.</p>

          <div className="pricing-divider"></div>

          <ul className="features-list">
            <li className="feature-item">
              <HiCheckCircle size={20} className="feature-icon" />
              <span>Practice across <strong>12+ WASSCE Subjects</strong></span>
            </li>
            <li className="feature-item">
              <HiCheckCircle size={20} className="feature-icon" />
              <span>Filter questions by <strong>Year (2015+)</strong> or by <strong>Topic</strong></span>
            </li>
            <li className="feature-item">
              <HiCheckCircle size={20} className="feature-icon" />
              <span>Track your <strong>Study Streaks</strong> and global score average</span>
            </li>
            <li className="feature-item">
              <HiCheckCircle size={20} className="feature-icon" />
              <span>Instant Correct/Incorrect feedback for all MCQs</span>
            </li>
            <li className="feature-item">
              <HiCheckCircle size={20} className="feature-icon feature-icon-muted" />
              <span className="muted-feature">Personal AI WAEC Examiner (Theory)</span>
            </li>
          </ul>

          <button className="cta-button cta-basic" onClick={() => handleBack()}>
            {!isPro ? 'Current Plan' : 'Go to Dashboard'}
          </button>
        </div>

        {/* PRO TIER */}
        <div className="pricing-card popular">
          <div className="popular-badge">Most Popular</div>
          <div className="tier-icon tier-icon-pro"><HiSparkles size={32} /></div>
          <h2 className="tier-name">Lumi Pro</h2>
          <div className="tier-price">
            <span className="currency">GHS</span>
            <span>300</span>
            <span className="billing-period">/ year</span>
          </div>
          <p className="tier-description">For serious students. Get your own 24/7 personal AI WAEC Examiner.</p>

          <div className="pricing-divider"></div>

          <ul className="features-list">
            <li className="feature-item">
              <HiCheckCircle size={20} className="feature-icon pro" />
              <span>Everything in Basic, plus:</span>
            </li>
            <li className="feature-item">
              <HiCheckCircle size={20} className="feature-icon pro" />
              <span><strong className="feature-strong">AI WAEC Examiner:</strong> Instant grading and scores for all written theory answers.</span>
            </li>
            <li className="feature-item">
              <HiCheckCircle size={20} className="feature-icon pro" />
              <span><strong>Marking Scheme Reveal:</strong> See exactly which required WAEC keywords you missed to achieve full marks.</span>
            </li>
            <li className="feature-item">
              <HiCheckCircle size={20} className="feature-icon pro" />
              <span><strong>Strengths & Weaknesses:</strong> Get explicit AI feedback on how to improve your essay writing style.</span>
            </li>
            <li className="feature-item">
              <HiCheckCircle size={20} className="feature-icon pro" />
              <span><strong>Unlimited Usage:</strong> Submit as many theory answers as you want for grading without limits.</span>
            </li>
          </ul>

          <button
            className={`cta-button ${isPro ? 'cta-basic' : 'cta-pro'}`}
            onClick={() => !isPro && handleSubscribe('Lumi Pro')}
            disabled={isVerifying || isPro}
            style={{ opacity: isPro ? 0.8 : 1 }}
          >
            {isPro ? '⭐ Current Plan' : isVerifying ? 'Verifying payment...' : 'Upgrade to Pro Now'}
          </button>
        </div>

        {/* SCHOOLS TIER */}
        <div className="pricing-card">
          <div className="tier-icon tier-icon-school"><HiOfficeBuilding size={32} /></div>
          <h2 className="tier-name">Lumi for Schools</h2>
          <div className="tier-price">
            <span className="currency">GHS</span>
            <span>250</span>
            <span className="billing-period">/ student / yr</span>
          </div>
          <p className="tier-description">Massive bulk discount for entire schools. Empower your teachers.</p>

          <div className="pricing-divider"></div>

          <ul className="features-list">
            <li className="feature-item">
              <HiCheckCircle size={20} className="feature-icon school" />
              <span>Every single student gets a full <strong className="feature-strong">Lumi Pro</strong> account.</span>
            </li>
            <li className="feature-item">
              <HiCheckCircle size={20} className="feature-icon school" />
              <span><strong>Massive Discount:</strong> At 250 GHS, it is significantly cheaper than students buying individual Pro accounts.</span>
            </li>
            <li className="feature-item">
              <HiCheckCircle size={20} className="feature-icon school" />
              <span>Provide your entire class with instant AI feedback on their written essays and theory answers.</span>
            </li>

            <li className="feature-item">
              <HiCheckCircle size={20} className="feature-icon school" />
              <span>Boost your school's overall historical WASSCE pass rate.</span>
            </li>
          </ul>

          <button className="cta-button cta-school" onClick={() => alert("🏢 Bring Lumi to your School!\n\nSend a quick email to sales@lumi.edu with your school's name, and we will set up a free demo for your Headmaster or PTA.")}>
            Contact Sales
          </button>
        </div>
      </div>
    </div>
  );
}
