import React, { useState, useEffect } from 'react';
import { HiAcademicCap, HiMoon, HiSun } from 'react-icons/hi';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate, useParams, useLocation } from 'react-router-dom';
import Auth from './components/Auth';
import ForgotPassword from './components/ForgotPassword';
import ResetPassword from './components/ResetPassword';
import ExamPrepGhana from './components/DashBoard';
import PracticeByYear from './components/YearDropDown';
import QuestionPractice from './components/QuestionPractice';
import { MockExamSubjects, MockExamYear, MockExamQuestion } from './components/MockExam';
import { MockExamResults } from './components/MockResultScreen';
import Pricing from './components/Pricing';
import Intro from './components/Intro';
import './styles/PremiumTheme.css';

// Authentication wrapper component
function AuthWrapper() {
  const navigate = useNavigate();

  const handleAuthSuccess = (userData) => {
    // Store user authentication data
    sessionStorage.setItem('examPrepAuth', JSON.stringify(userData));

    // Store complete user data including name fields
    sessionStorage.setItem('examPrepUserData', JSON.stringify({
      first_name: userData.first_name,
      last_name: userData.last_name,
      email: userData.email,
      examType: userData.examType,
      yearsOfStudy: userData.yearsOfStudy,
      school: userData.school || '',
      subscription: userData.subscription || 'Lumi Basic'
    }));

    // Redirect new users to the pricing page, returning users to dashboard
    if (userData.isNewUser) {
      navigate('/pricing');
    } else {
      navigate('/dashboard');
    }
  };

  return <Auth onAuthSuccess={handleAuthSuccess} />;
}

// Protected Route wrapper
function ProtectedRoute({ children }) {
  const authData = sessionStorage.getItem('examPrepAuth');

  if (!authData) {
    return <Navigate to="/auth" replace />;
  }

  return children;
}

// Home/Intro Page Wrapper - REMOVED (no longer needed)
// function IntroWrapper() { ... }

// Dashboard Wrapper (now protected)
function DashboardWrapper() {
  const navigate = useNavigate();
  const location = useLocation();
  const userData = location.state?.userData;

  // Get user data from session storage
  const storedUserData = JSON.parse(sessionStorage.getItem('examPrepUserData') || '{}');

  // Use provided userData or stored data
  const finalUserData = userData || storedUserData;

  // If no user data exists, something went wrong - redirect to auth
  if (!finalUserData.examType || !finalUserData.yearsOfStudy) {
    return <Navigate to="/auth" replace />;
  }

  const handleBackToIntro = () => {
    // Since we removed setup page, this could either:
    // 1. Do nothing, or 
    // 2. Go to a profile/settings page (if you have one), or
    // 3. Just stay on dashboard
    console.log('Back to intro clicked - setup page removed');
  };

  const handleLogout = async () => {
    try {
      // Call logout endpoint
      await fetch(`${'http://localhost:5001'}/api/auth/logout`, {
        method: 'POST',
        credentials: 'include'
      });
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      // Clear local storage
      sessionStorage.removeItem('examPrepAuth');
      sessionStorage.removeItem('examPrepUserData');

      // Force page reload to auth page
      window.location.href = '/auth';
    }
  };

  const handleSubjectSelect = (subject) => {
    // Strip icon component to ensure serialization
    const { icon: _icon, ...serializableSubject } = subject;
    navigate(`/practice/${encodeURIComponent(subject.name)}/options`, {
      state: { subject: serializableSubject }
    });
  };

  const handleMockExamStart = () => {
    navigate('/mock-exam');
  };

  return (
    <ExamPrepGhana
      userData={finalUserData}
      onBackToIntro={handleBackToIntro}
      onLogout={handleLogout}
      onSubjectSelect={handleSubjectSelect}
      onMockExamStart={handleMockExamStart}
    />
  );
}

// Practice Year Selection Wrapper (now protected)
function PracticeYearWrapper() {
  const navigate = useNavigate();
  const location = useLocation();
  const { subjectName } = useParams();
  const decodedSubjectName = decodeURIComponent(subjectName);

  // Get subject from location state or reconstruct from URL
  const subject = location.state?.subject || { name: decodedSubjectName };

  const handleBackToDashboard = () => {
    navigate('/dashboard');
  };

  return (
    <PracticeByYear
      subject={subject}
      onBackToDashboard={handleBackToDashboard}
    />
  );
}

// Practice Question Wrapper (now protected)
function PracticeQuestionWrapper() {
  const navigate = useNavigate();
  const location = useLocation();
  const { subjectName, mode, value, questionType } = useParams();
  const decodedSubjectName = decodeURIComponent(subjectName);

  // Get subject from location state or reconstruct from URL
  const subject = location.state?.subject || { name: decodedSubjectName };

  const handleBackToTypeSelect = () => {
    navigate(`/practice/${subjectName}/options`, {
      state: { subject }
    });
  };

  return (
    <QuestionPractice
      subject={subject}
      mode={mode}
      value={mode === 'year' ? parseInt(value) : decodeURIComponent(value)}
      questionType={questionType}
      onBackToTypeSelect={handleBackToTypeSelect}
    />
  );
}

// Mock Exam Subjects Wrapper (now protected)
function MockExamSubjectsWrapper() {
  const navigate = useNavigate();

  const handleSubjectSelect = (subject) => {
    // Strip icon component to ensure serialization
    const { icon: _icon, ...serializableSubject } = subject;
    navigate(`/mock-exam/${encodeURIComponent(subject.name)}`, {
      state: { subject: serializableSubject }
    });
  };

  const handleBackToDashboard = () => {
    navigate('/dashboard');
  };

  return (
    <MockExamSubjects
      onSubjectSelect={handleSubjectSelect}
      onBackToDashboard={handleBackToDashboard}
    />
  );
}

// Mock Exam Year Selection Wrapper (now protected)
function MockExamYearWrapper() {
  const navigate = useNavigate();
  const location = useLocation();
  const { subjectName } = useParams();
  const decodedSubjectName = decodeURIComponent(subjectName);

  // Get subject from location state or reconstruct from URL
  const subject = location.state?.subject || { name: decodedSubjectName };

  const handleYearSelect = (year) => {
    // Strip icon component to ensure serialization
    const { icon: _icon, ...serializableSubject } = subject;
    navigate(`/mock-exam/${subjectName}/${year}`, {
      state: { subject: serializableSubject }
    });
  };

  const handleBack = () => {
    navigate('/mock-exam');
  };

  return (
    <MockExamYear
      subject={subject}
      onYearSelect={handleYearSelect}
      onBack={handleBack}
    />
  );
}

// Mock Exam Question Wrapper (now protected)
function MockExamQuestionWrapper() {
  const navigate = useNavigate();
  const location = useLocation();
  const { subjectName, year } = useParams();
  const decodedSubjectName = decodeURIComponent(subjectName);

  // Get subject from location state or reconstruct from URL
  const subject = location.state?.subject || { name: decodedSubjectName };

  const handleBack = () => {
    navigate('/mock-exam');
  };

  const handleComplete = (answers) => {
    // Strip icon component to ensure serialization
    const { icon: _icon, ...serializableSubject } = subject;
    navigate(`/mock-exam/${subjectName}/${year}/results`, {
      state: {
        userAnswers: answers,
        subject: serializableSubject,
        year: parseInt(year)
      }
    });
  };

  return (
    <MockExamQuestion
      subject={subject}
      year={parseInt(year)}
      onBack={handleBack}
      onComplete={handleComplete}
    />
  );
}

// Mock Exam Results Wrapper (now protected)
function MockExamResultsWrapper() {
  const navigate = useNavigate();
  const location = useLocation();
  const { subjectName, year } = useParams();
  const decodedSubjectName = decodeURIComponent(subjectName);

  const { userAnswers, subject: stateSubject } = location.state || {};
  const subject = stateSubject || { name: decodedSubjectName };

  // Redirect if no answers data
  if (!userAnswers) {
    return <Navigate to="/mock-exam" replace />;
  }

  const handleReturnToDashboard = () => {
    navigate('/dashboard');
  };

  const handleRetakeExam = () => {
    // Strip icon component to ensure serialization
    const { icon: _icon, ...serializableSubject } = subject;
    navigate(`/mock-exam/${subjectName}/${year}`, {
      state: { subject: serializableSubject }
    });
  };

  return (
    <MockExamResults
      subject={subject}
      year={parseInt(year)}
      userAnswers={userAnswers}
      onReturnToDashboard={handleReturnToDashboard}
      onRetakeExam={handleRetakeExam}
    />
  );
}

// Main App Component
function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    // Check if user is already authenticated
    const authData = sessionStorage.getItem('examPrepAuth');
    setIsAuthenticated(!!authData);

    const savedTheme = localStorage.getItem('lumiTheme');
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialTheme = savedTheme || (prefersDark ? 'dark' : 'light');
    setTheme(initialTheme);
    document.documentElement.setAttribute('data-theme', initialTheme);

    setIsLoading(false);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    localStorage.setItem('lumiTheme', nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
  };

  if (isLoading) {
    return (
      <div className="examprep-container">
        <div className="background-overlay"></div>
        <div className="content-wrapper">
          <div className="logo">
            <div className="logo-icon"><HiAcademicCap /></div>
          </div>
          <h1 className="title">Loading...</h1>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <div className="App">
        <button
          type="button"
          className="theme-toggle-button"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {theme === 'dark' ? <HiSun /> : <HiMoon />}
        </button>
        <Routes>
          {/* Authentication page */}
          <Route
            path="/auth"
            element={
              isAuthenticated ? <Navigate to="/dashboard" replace /> : <AuthWrapper />
            }
          />

          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />

          {/* Protected routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardWrapper />
              </ProtectedRoute>
            }
          />

          <Route
            path="/pricing"
            element={
              <ProtectedRoute>
                <Pricing />
              </ProtectedRoute>
            }
          />

          <Route
            path="/practice/:subjectName/options"
            element={
              <ProtectedRoute>
                <PracticeYearWrapper />
              </ProtectedRoute>
            }
          />

          <Route
            path="/practice/:subjectName/:mode/:value/:questionType"
            element={
              <ProtectedRoute>
                <PracticeQuestionWrapper />
              </ProtectedRoute>
            }
          />

          <Route
            path="/mock-exam"
            element={
              <ProtectedRoute>
                <MockExamSubjectsWrapper />
              </ProtectedRoute>
            }
          />

          <Route
            path="/mock-exam/:subjectName"
            element={
              <ProtectedRoute>
                <MockExamYearWrapper />
              </ProtectedRoute>
            }
          />

          <Route
            path="/mock-exam/:subjectName/:year"
            element={
              <ProtectedRoute>
                <MockExamQuestionWrapper />
              </ProtectedRoute>
            }
          />

          <Route
            path="/mock-exam/:subjectName/:year/results"
            element={
              <ProtectedRoute>
                <MockExamResultsWrapper />
              </ProtectedRoute>
            }
          />

          {/* Default Route / Landing Page */}
          <Route
            path="/"
            element={
              isAuthenticated
                ? <Navigate to="/dashboard" replace />
                : <Intro />
            }
          />

          {/* Catch all - redirect appropriately */}
          <Route
            path="*"
            element={
              <Navigate
                to={isAuthenticated ? "/dashboard" : "/"}
                replace
              />
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;