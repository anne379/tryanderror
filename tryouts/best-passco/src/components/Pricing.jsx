import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  HiAcademicCap,
  HiArrowLeft,
  HiCheckCircle,
  HiOfficeBuilding,
  HiSparkles,
} from 'react-icons/hi';
import { usePaystackPayment } from 'react-paystack';
import '../styles/Pricing.css';

function PlanCard({
  plan,
  isCurrent,
  isVerifying,
  onSelect,
}) {
  return (
    <article className={`pricing-plan-card ${plan.featured ? 'is-featured' : ''}`}>
      <div className="pricing-plan-head">
        <span className={`pricing-plan-icon ${plan.iconClass}`}>
          <plan.icon size={22} />
        </span>

        <div className="pricing-plan-copy">
          <div className="pricing-plan-title-row">
            <h2 className="pricing-plan-title">{plan.name}</h2>
            {plan.badge ? <span className="pricing-plan-badge">{plan.badge}</span> : null}
          </div>
          <p className="pricing-plan-audience">{plan.audience}</p>
        </div>
      </div>

      <div className="pricing-plan-price-row">
        <span className="pricing-plan-currency">GHS</span>
        <span className="pricing-plan-price">{plan.price}</span>
        <span className="pricing-plan-period">{plan.period}</span>
      </div>

      <p className="pricing-plan-description">{plan.description}</p>

      <div className="pricing-plan-divider" />

      <ul className="pricing-feature-list">
        {plan.features.map((feature) => (
          <li
            key={feature.text}
            className={`pricing-feature-item ${feature.muted ? 'is-muted' : ''}`}
          >
            <HiCheckCircle className="pricing-feature-icon" size={18} />
            <span>{feature.text}</span>
          </li>
        ))}
      </ul>

      <button
        type="button"
        className={`pricing-plan-button ${plan.buttonVariant}`}
        onClick={onSelect}
        disabled={plan.disabled || isVerifying}
      >
        {plan.name === 'Lumi Pro' && isVerifying
          ? 'Verifying payment...'
          : isCurrent
            ? 'Current plan'
            : plan.buttonLabel}
      </button>

      <p className="pricing-plan-note">
        {isCurrent ? plan.currentNote : plan.note}
      </p>
    </article>
  );
}

export default function Pricing() {
  const navigate = useNavigate();
  const [isVerifying, setIsVerifying] = useState(false);

  const userData = JSON.parse(sessionStorage.getItem('examPrepUserData') || '{}');
  const userAuth = JSON.parse(sessionStorage.getItem('examPrepAuth') || '{}');

  const isPro = ['lumi pro', 'lumi for schools', 'pro'].includes(
    userData?.subscription?.toLowerCase() || ''
  );

  const config = {
    reference: new Date().getTime().toString(),
    email: userData.email || 'guest@lumi.edu',
    amount: 300 * 100,
    publicKey: import.meta.env.VITE_PAYSTACK_PUBLIC_KEY || '',
    currency: 'GHS',
  };

  const initializePayment = usePaystackPayment(config);

  const handleBack = () => {
    navigate('/dashboard');
  };

  const onSuccess = async (reference) => {
    setIsVerifying(true);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_BASE_URL || 'http://localhost:5001'}/api/payment/verify`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${userAuth.token || ''}`,
          },
          credentials: 'include',
          body: JSON.stringify({ reference: reference.reference }),
        }
      );

      const data = await response.json();

      if (response.ok && data.success) {
        const updatedUserData = { ...userData, subscription: 'Lumi Pro' };
        sessionStorage.setItem('examPrepUserData', JSON.stringify(updatedUserData));
        alert('Payment successful. Welcome to Lumi Pro.');
        navigate('/dashboard');
      } else {
        alert(
          `Payment was received, but there was an issue upgrading your account: ${data.error}. Please contact support.`
        );
      }
    } catch (error) {
      console.error('Verification error:', error);
      alert('We could not verify the payment automatically. Please contact support for help.');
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
      return;
    }

    alert(
      "Ready to bring Lumi to your school? Send a quick email to sales@lumi.edu and we'll arrange a demo."
    );
  };

  const plans = useMemo(
    () => [
      {
        name: 'Lumi Basic',
        audience: 'For everyday revision',
        price: '0',
        period: '/ free',
        description:
          'A simple starting point for daily WASSCE practice.',
        icon: HiAcademicCap,
        iconClass: 'is-basic',
        features: [
          { text: '12+ WASSCE subjects' },
          { text: 'Practice by year or topic' },
          { text: 'Streak and score tracking' },
          { text: 'Instant MCQ feedback' },
          { text: 'AI theory examiner', muted: true },
        ],
        buttonLabel: isPro ? 'Back to dashboard' : 'Current plan',
        buttonVariant: 'is-secondary',
        note: 'Good for getting started.',
        currentNote: isPro
          ? 'Included inside Pro.'
          : 'You are on the free plan.',
        onSelect: handleBack,
        badge: null,
      },
      {
        name: 'Lumi Pro',
        audience: 'For serious exam prep',
        price: '300',
        period: '/ year',
        description:
          'Unlock full AI feedback for theory and essay practice.',
        icon: HiSparkles,
        iconClass: 'is-pro',
        features: [
          { text: 'Everything in Basic' },
          { text: 'AI grading for theory answers' },
          { text: 'Keyword and marking guidance' },
          { text: 'Essay feedback' },
          { text: 'Unlimited submissions' },
        ],
        buttonLabel: 'Upgrade to Pro',
        buttonVariant: 'is-primary',
        note: 'Annual billing for one student.',
        currentNote: 'Your Pro access is active.',
        onSelect: () => {
          if (!isPro) {
            handleSubscribe('Lumi Pro');
          }
        },
        featured: true,
        badge: 'Recommended',
        disabled: isPro,
      },
      {
        name: 'Lumi for Schools',
        audience: 'For school-wide access',
        price: '250',
        period: '/ student / yr',
        description:
          'Give every student Lumi Pro at a better annual rate.',
        icon: HiOfficeBuilding,
        iconClass: 'is-school',
        features: [
          { text: 'Lumi Pro for every student' },
          { text: 'Lower per-student pricing' },
          { text: 'Class-wide theory support' },
          { text: 'School rollout support' },
        ],
        buttonLabel: 'Contact sales',
        buttonVariant: 'is-tertiary',
        note: 'Best for schools and PTAs.',
        currentNote: 'Contact sales for onboarding.',
        onSelect: () => handleSubscribe('Lumi for Schools'),
        badge: null,
      },
    ],
    [isPro]
  );

  return (
    <div className="pricing-page">
      <div className="pricing-shell">
        <header className="pricing-topbar">
          <button type="button" className="pricing-back-btn" onClick={handleBack}>
            <HiArrowLeft size={18} />
            <span>Back to dashboard</span>
          </button>

          <span className="pricing-status-pill">Annual plans</span>
        </header>

        <section className="pricing-hero">
          <div className="pricing-hero-copy">
            <p className="pricing-eyebrow">Pricing</p>
            <h1 className="pricing-title">Simple pricing for better exam prep.</h1>
            <p className="pricing-subtitle">
              Choose how deeply you want Lumi to support your revision.
            </p>

            <div className="pricing-hero-tags">
              <span className="pricing-hero-tag">Secure checkout</span>
              <span className="pricing-hero-tag">Annual billing</span>
              <span className="pricing-hero-tag">Upgrade anytime</span>
            </div>
          </div>

          <aside className="pricing-summary-card">
            <p className="pricing-summary-label">Lumi Pro</p>
            <h2 className="pricing-summary-title">Clear pricing, full access.</h2>
            <p className="pricing-summary-copy">
              One annual plan unlocks the full AI examiner with no extra usage limits.
            </p>

            <div className="pricing-summary-points">
              <div className="pricing-summary-point">
                <span className="pricing-summary-value">24/7</span>
                <span className="pricing-summary-text">AI theory support</span>
              </div>
              <div className="pricing-summary-point">
                <span className="pricing-summary-value">Unlimited</span>
                <span className="pricing-summary-text">written submissions</span>
              </div>
              <div className="pricing-summary-point">
                <span className="pricing-summary-value">Simple</span>
                <span className="pricing-summary-text">annual pricing</span>
              </div>
            </div>
          </aside>
        </section>

        <section className="pricing-plan-grid">
          {plans.map((plan) => (
            <PlanCard
              key={plan.name}
              plan={plan}
              isCurrent={(plan.name === 'Lumi Basic' && !isPro) || (plan.name === 'Lumi Pro' && isPro)}
              isVerifying={isVerifying}
              onSelect={plan.onSelect}
            />
          ))}
        </section>

        <section className="pricing-footer-note">
          <div>
            <p className="pricing-footer-label">Included across Lumi</p>
            <p className="pricing-footer-text">
              Every plan includes your dashboard, onboarding profile, and subject-based revision flow.
            </p>
          </div>
          <button type="button" className="pricing-footer-link" onClick={handleBack}>
            Return to dashboard
          </button>
        </section>
      </div>
    </div>
  );
}
