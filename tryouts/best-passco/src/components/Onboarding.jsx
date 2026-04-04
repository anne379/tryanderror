import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { HiAcademicCap, HiArrowRight, HiCheckCircle, HiSparkles } from 'react-icons/hi';
import '../styles/Onboarding.css';

const goalOptions = [
  {
    id: 'confidence',
    label: 'Build exam confidence',
    description: 'Feel calmer and more prepared before test day.',
  },
  {
    id: 'consistency',
    label: 'Study more consistently',
    description: 'Create a steady routine and keep your streak going.',
  },
  {
    id: 'accuracy',
    label: 'Improve answer accuracy',
    description: 'Reduce mistakes and strengthen your exam technique.',
  },
  {
    id: 'speed',
    label: 'Work faster under pressure',
    description: 'Practice timing and complete questions more efficiently.',
  },
  {
    id: 'weak-topics',
    label: 'Fix weak topics',
    description: 'Focus on the subjects and areas that need the most support.',
  },
  {
    id: 'top-grades',
    label: 'Aim for top grades',
    description: 'Push toward stronger scores and higher performance.',
  },
];

const courseOptions = [
  'Mathematics',
  'English Language',
  'Integrated Science',
  'Social Studies',
  'Business Management',
  'History',
  'Biology',
  'Physics',
  'Chemistry',
  'Government',
  'CRS',
  'Elective Mathematics',
];

export default function Onboarding({ userData, initialProfile, onSave }) {
  const navigate = useNavigate();
  const [selectedGoals, setSelectedGoals] = useState(initialProfile?.goals || []);
  const [selectedCourses, setSelectedCourses] = useState(initialProfile?.courses || []);
  const [error, setError] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const firstName = userData?.first_name || 'Student';
  const helperLabel = useMemo(() => {
    if (selectedGoals.length === 0 && selectedCourses.length === 0) {
      return 'Choose a few goals and courses so Lumi can personalize your dashboard.';
    }

    return `${selectedGoals.length} goal${selectedGoals.length === 1 ? '' : 's'} and ${selectedCourses.length} course${selectedCourses.length === 1 ? '' : 's'} selected.`;
  }, [selectedCourses.length, selectedGoals.length]);

  const toggleSelection = (currentValues, nextValue, maxCount) => {
    if (currentValues.includes(nextValue)) {
      return currentValues.filter((value) => value !== nextValue);
    }

    if (currentValues.length >= maxCount) {
      return currentValues;
    }

    return [...currentValues, nextValue];
  };

  const handleGoalToggle = (goalId) => {
    setError('');
    setSelectedGoals((currentGoals) => toggleSelection(currentGoals, goalId, 3));
  };

  const handleCourseToggle = (course) => {
    setError('');
    setSelectedCourses((currentCourses) => toggleSelection(currentCourses, course, 6));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!selectedGoals.length || !selectedCourses.length) {
      setError('Select at least one goal and one course to continue.');
      return;
    }

    try {
      setIsSaving(true);
      setError('');
      await onSave({
        goals: selectedGoals,
        courses: selectedCourses,
      });
      navigate('/dashboard', { replace: true });
    } catch (saveError) {
      console.error('Failed to save onboarding:', saveError);
      setError('Something went wrong while saving your setup. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="onboarding-screen">
      <div className="onboarding-shell">
        <header className="onboarding-topbar">
          <button type="button" className="onboarding-brand" onClick={() => navigate('/dashboard')}>
            <img src="/logo.png" alt="Lumi" className="onboarding-brand-mark" />
            <span>Lumi</span>
          </button>

          <div className="onboarding-user-pill">
            <HiAcademicCap />
            <span>{userData?.yearsOfStudy || 'SHS level'}</span>
          </div>
        </header>

        <main className="onboarding-layout">
          <section className="onboarding-copy">
            <span className="onboarding-badge">Student onboarding</span>
            <h1>Let&apos;s set up a dashboard that feels like it was built for you.</h1>
            <p>
              Pick the goals you care about most and the courses you&apos;re actively studying.
              We&apos;ll use them to personalize what shows up on your dashboard.
            </p>

            <div className="onboarding-benefits">
              <div>
                <HiCheckCircle />
                <span>Personalized study focus on your dashboard</span>
              </div>
              <div>
                <HiCheckCircle />
                <span>Your saved setup stays tied to your account on this device</span>
              </div>
              <div>
                <HiCheckCircle />
                <span>Update your choices later whenever your focus changes</span>
              </div>
            </div>

            <div className="onboarding-spotlight">
              <div className="onboarding-spotlight-icon">
                <HiSparkles />
              </div>
              <div>
                <strong>{firstName}, your dashboard will adapt to what you select here.</strong>
                <p>{helperLabel}</p>
              </div>
            </div>
          </section>

          <section className="onboarding-panel">
            <form className="onboarding-form" onSubmit={handleSubmit}>
              <div className="onboarding-section">
                <div className="onboarding-section-head">
                  <div>
                    <span className="onboarding-section-kicker">Step 1</span>
                    <h2>Select your goals</h2>
                  </div>
                  <small>Choose up to 3</small>
                </div>

                <div className="onboarding-goal-grid">
                  {goalOptions.map((goal) => {
                    const isSelected = selectedGoals.includes(goal.id);

                    return (
                      <button
                        key={goal.id}
                        type="button"
                        className={`onboarding-goal-card ${isSelected ? 'is-selected' : ''}`}
                        onClick={() => handleGoalToggle(goal.id)}
                      >
                        <div className="onboarding-checkmark">
                          <HiCheckCircle />
                        </div>
                        <strong>{goal.label}</strong>
                        <p>{goal.description}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="onboarding-section">
                <div className="onboarding-section-head">
                  <div>
                    <span className="onboarding-section-kicker">Step 2</span>
                    <h2>Select your courses</h2>
                  </div>
                  <small>Choose up to 6</small>
                </div>

                <div className="onboarding-course-grid">
                  {courseOptions.map((course) => {
                    const isSelected = selectedCourses.includes(course);

                    return (
                      <button
                        key={course}
                        type="button"
                        className={`onboarding-course-chip ${isSelected ? 'is-selected' : ''}`}
                        onClick={() => handleCourseToggle(course)}
                      >
                        {course}
                      </button>
                    );
                  })}
                </div>
              </div>

              {error && <div className="onboarding-error">{error}</div>}

              <div className="onboarding-actions">
                <button type="submit" className="onboarding-primary-btn" disabled={isSaving}>
                  {isSaving ? 'Saving your setup...' : 'Save and continue'}
                  <HiArrowRight />
                </button>
              </div>
            </form>
          </section>
        </main>
      </div>
    </div>
  );
}
