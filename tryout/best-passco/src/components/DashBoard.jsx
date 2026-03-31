import React, { useState, useEffect } from 'react';
import {
  HiCalculator, HiBookOpen, HiBeaker, HiGlobeAlt, HiBriefcase,
  HiClock, HiChip, HiLightningBolt, HiOfficeBuilding, HiStar,
  HiAcademicCap, HiChartBar, HiTrendingUp, HiFire,
  HiUserCircle, HiLogout, HiRefresh, HiClipboardList, HiArrowRight, HiSparkles
} from 'react-icons/hi';
import { GiDna2, GiChemicalDrop } from 'react-icons/gi';
import '../styles/DashBoard.css';

export default function ExamPrepGhana({ userData, onBackToIntro, onSubjectSelect, onMockExamStart, onLogout }) {
  const [activeTab, setActiveTab] = useState('practice');
  const [quizStats, setQuizStats] = useState(null);
  const [loadingStats, setLoadingStats] = useState(false);
  const [errorStats, setErrorStats] = useState(null);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const subjects = [
    { id: 1, name: 'Mathematics', icon: HiCalculator, color: 'mathematics', description: 'Practice past questions and improve your skills' },
    { id: 2, name: 'English Language', icon: HiBookOpen, color: 'english', description: 'Practice past questions and improve your skills' },
    { id: 3, name: 'Integrated Science', icon: HiBeaker, color: 'science', description: 'Practice past questions and improve your skills' },
    { id: 4, name: 'Social Studies', icon: HiGlobeAlt, color: 'social', description: 'Practice past questions and improve your skills' },
    { id: 5, name: 'Business Management', icon: HiBriefcase, color: 'business', description: 'Practice past questions and improve your skills' },
    { id: 6, name: 'History', icon: HiClock, color: 'history', description: 'Practice past questions and improve your skills' },
    { id: 7, name: 'Biology', icon: GiDna2, color: 'biology', description: 'Practice past questions and improve your skills' },
    { id: 8, name: 'Physics', icon: HiLightningBolt, color: 'physics', description: 'Practice past questions and improve your skills' },
    { id: 9, name: 'Chemistry', icon: GiChemicalDrop, color: 'chemistry', description: 'Practice past questions and improve your skills' },
    { id: 10, name: 'Government', icon: HiOfficeBuilding, color: 'government', description: 'Practice past questions and improve your skills' },
    { id: 11, name: 'CRS', icon: HiStar, color: 'government', description: 'Practice past questions and improve your skills' },
    { id: 12, name: 'Elective Mathematics', icon: HiCalculator, color: 'mathematics', description: 'Practice past questions and improve your skills' },

  ];


  useEffect(() => {
    fetchQuizStats();
  }, []);

  useEffect(() => {
    if (activeTab === 'progress' && !quizStats) {
      fetchQuizStats();
    }
  }, [activeTab]);

  const fetchQuizStats = async () => {
    try {
      setLoadingStats(true);
      const authData = JSON.parse(sessionStorage.getItem('examPrepAuth') || '{}');
      const token = authData.token;

      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL || 'http://localhost:5001'}/api/quiz-results/stats/me`, {
        method: 'GET',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          ...(token && { 'Authorization': `Bearer ${token}` })
        }
      });

      if (response.ok) {
        const data = await response.json();
        setQuizStats(data.data);
        setErrorStats(null);
      } else {
        const errorData = await response.json().catch(() => ({ error: 'Failed to fetch statistics' }));
        console.error('Failed to fetch quiz statistics:', errorData);
        setErrorStats(errorData.error || 'Failed to fetch statistics');
        // Set default stats if fetch fails
        setQuizStats({
          overview: {
            total_quizzes: 0,
            total_questions_answered: 0,
            average_score: 0,
            study_streak: 0
          },
          by_subject: {},
          recent_activity: []
        });
      }
    } catch (error) {
      console.error('Error fetching quiz stats:', error);
      setErrorStats('Network error. Failed to fetch statistics.');
      setQuizStats({
        overview: {
          total_quizzes: 0,
          total_questions_answered: 0,
          average_score: 0,
          study_streak: 0
        },
        by_subject: {},
        recent_activity: []
      });
    } finally {
      setLoadingStats(false);
    }
  };

  const handleSubjectClick = (subject) => {
    console.log('Subject clicked:', subject.name);
    if (onSubjectSelect) {
      onSubjectSelect(subject);
    }
  };

  const handleFullMockClick = () => {
    if (onMockExamStart) {
      onMockExamStart();
    }
  };

  const getScoreColor = (score) => {
    if (score >= 80) return '#10b981';
    if (score >= 60) return '#f59e0b';
    return '#ef4444';
  };

  return (
    <div className="exam-container">
      {/* Header */}
      <header className="exam-header">
        <div className="header-content">
          <h1 className="logo">
            <img src="/lumi-logo.png" alt="Lumi" className="logo-mark" />
            Lumi
          </h1>
          <div className="profile-container">
            <button
              className="upgrade-btn"
              onClick={() => { window.location.href = '/pricing'; }}
            >
              <HiSparkles className="upgrade-icon" />
              <span>
                {['lumi pro', 'lumi for schools', 'pro'].includes(userData?.subscription?.toLowerCase() || '') ? 'View Plans' : 'Upgrade to Pro'}
              </span>
            </button>
            <button
              className="user-icon-button"
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              aria-label="User profile menu"
            >
              <HiUserCircle size={24} />
            </button>
            {showProfileMenu && (
              <>
                <div
                  className="profile-menu-backdrop"
                  onClick={() => setShowProfileMenu(false)}
                />
                <div className="profile-menu">
                  <div className="profile-menu-header">
                    <div className="profile-menu-icon"><HiUserCircle size={32} /></div>
                    <div className="profile-menu-info">
                      <p className="profile-menu-email">{userData?.first_name} {userData?.last_name}</p>
                      <p className="profile-menu-level">{userData?.yearsOfStudy || 'SHS'}</p>
                    </div>
                  </div>
                  <div className="profile-menu-divider" />
                  <button
                    className="profile-menu-item logout"
                    onClick={() => {
                      setShowProfileMenu(false);
                      if (onLogout) onLogout();
                    }}
                  >
                    <span className="profile-menu-item-icon"><HiLogout size={18} /></span>
                    <span>Logout</span>
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="main-container">
        {/* Welcome Section */}
        <div className="welcome-section">
          <div className="welcome-row">
            <div>
              <h2 className="welcome-title">
                Welcome back, {userData?.first_name || 'Student'}!
              </h2>
              <p className="welcome-subtitle">
                Keep your streak alive and sharpen your exam confidence.
              </p>
            </div>
            <div className="welcome-badge">
              {userData?.subscription || 'Lumi Basic'}
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="nav-tabs">
          <button className={`nav-tab ${activeTab === 'practice' ? 'active' : 'inactive'}`} onClick={() => setActiveTab('practice')}>
            <HiAcademicCap className="tab-icon" /> Practice Past Questions
          </button>
          <button className={`nav-tab ${activeTab === 'mock' ? 'active' : 'inactive'} mock-tab`} onClick={() => setActiveTab('mock')}>
            <HiLightningBolt className="tab-icon" /> Mock Exam
            <span className="coming-soon-badge">Coming Soon</span>
          </button>
          <button className={`nav-tab ${activeTab === 'progress' ? 'active' : 'inactive'}`} onClick={() => setActiveTab('progress')}>
            <HiChartBar className="tab-icon" /> Progress Tracker
          </button>
        </div>

        {/* Content Area */}
        <div className="content-area">
          {activeTab === 'practice' && (
            <>
              <h3 className="section-title">Practice Past Questions</h3>
              <div className="subjects-grid">
                {subjects.map((subject) => (
                  <div
                    key={subject.id}
                    className="subject-card"
                    onClick={() => handleSubjectClick(subject)}
                  >
                    <div className={`subject-icon ${subject.color}`}><subject.icon /></div>
                    <h4 className="subject-title">{subject.name}</h4>
                    <p className="subject-description">{subject.description}</p>
                    {quizStats?.by_subject[subject.name]?.mcq && (
                      <div className="subject-stats">
                        <small>
                          Best: {quizStats.by_subject[subject.name].mcq.best_score}%
                          ({quizStats.by_subject[subject.name].mcq.total_attempts} attempts)
                        </small>
                      </div>
                    )}
                    <div className="subject-arrow"><HiArrowRight /></div>
                  </div>
                ))}
              </div>
            </>
          )}

          {activeTab === 'mock' && (
            <div className="coming-soon-container">
              <div className="coming-soon-icon-wrap">
                <HiLightningBolt size={56} />
              </div>
              <h3 className="coming-soon-title">Mock Exams Coming Soon</h3>
              <p className="coming-soon-description">
                We're working hard to bring you full timed mock exam simulations. Stay tuned — this feature will be available soon!
              </p>
              <div className="coming-soon-features">
                <div className="cs-feature-item">
                  <HiClipboardList size={20} />
                  <span>Full timed exam simulation</span>
                </div>
                <div className="cs-feature-item">
                  <HiChartBar size={20} />
                  <span>Instant score & detailed review</span>
                </div>
                <div className="cs-feature-item">
                  <HiAcademicCap size={20} />
                  <span>Subject-by-subject breakdown</span>
                </div>
              </div>
              <button
                className="cs-practice-cta"
                onClick={() => setActiveTab('practice')}
              >
                Practice Past Questions Instead <HiArrowRight style={{ verticalAlign: 'middle', marginLeft: 6 }} />
              </button>
            </div>
          )}

          {activeTab === 'progress' && (
            <>
              <h3 className="section-title">Your Progress</h3>

              {loadingStats ? (
                <div className="loading-stats">
                  <div className="loading-spinner"><HiRefresh className="spin" /></div>
                  <p>Loading your statistics...</p>
                </div>
              ) : errorStats ? (
                <div className="error-stats-container">
                  <div className="error-stats-message">
                    <HiRefresh className="error-icon" />
                    <p>{errorStats}</p>
                    <button onClick={fetchQuizStats} className="retry-button">
                      Retry Loading Stats
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  {/* Overall Statistics */}
                  <div className="progress-stats">
                    <div className="stat-card">
                      <div className="stat-icon"><HiTrendingUp size={32} /></div>
                      <h4 className="stat-title">Questions Solved</h4>
                      <div className="stat-value green">
                        {quizStats?.overview.total_questions_answered || 0}
                      </div>
                      <p className="stat-subtitle">
                        from {quizStats?.overview.total_quizzes || 0} quiz{quizStats?.overview.total_quizzes !== 1 ? 'es' : ''}
                      </p>
                    </div>

                    <div className="stat-card">
                      <div className="stat-icon"><HiChartBar size={32} /></div>
                      <h4 className="stat-title">Average Score</h4>
                      <div
                        className="stat-value"
                        style={{ color: getScoreColor(quizStats?.overview.average_score || 0) }}
                      >
                        {quizStats?.overview.average_score || 0}%
                      </div>
                      <p className="stat-subtitle">
                        Best: {quizStats?.overview.best_score || 0}%
                      </p>
                    </div>

                    <div className="stat-card">
                      <div className="stat-icon"><HiFire size={32} /></div>
                      <h4 className="stat-title">Study Streak</h4>
                      <div className="stat-value orange">
                        {quizStats?.overview.study_streak || 0}
                      </div>
                      <p className="stat-subtitle">
                        day{quizStats?.overview.study_streak !== 1 ? 's' : ''} in a row
                      </p>
                    </div>
                  </div>



                  {/* Recent Activity */}
                  {quizStats?.recent_activity?.length > 0 && (
                    <div className="recent-activity">
                      <h4 className="activity-title">Recent Quiz Activity</h4>
                      <div className="activity-list">
                        {quizStats.recent_activity.slice(0, 5).map((activity, index) => (
                          <div key={index} className="activity-item">
                            <div className="activity-info">
                              <span className="activity-subject">{activity.subject}</span>
                              <span className="activity-date">
                                {new Date(activity.completed_at).toLocaleDateString()}
                              </span>
                            </div>
                            <div
                              className="activity-score"
                              style={{ color: getScoreColor(activity.score_percentage) }}
                            >
                              {activity.score_percentage}%
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* No data message */}
                  {quizStats?.overview.total_quizzes === 0 && (
                    <div className="no-data-message">
                      <div className="no-data-icon"><HiAcademicCap size={64} /></div>
                      <h4>No Quiz Data Yet</h4>
                      <p>Complete your first practice quiz or mock exam to see your progress here!</p>
                      <button
                        className="start-quiz-button"
                        onClick={() => setActiveTab('practice')}
                      >
                        Start Practicing <HiArrowRight className="button-icon" />
                      </button>
                    </div>
                  )}
                </>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}