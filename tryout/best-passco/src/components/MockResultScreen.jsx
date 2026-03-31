import { useState, useEffect } from 'react';
import {
  HiExclamationCircle,
  HiUserCircle,
  HiChartBar,
  HiPencilAlt,
  HiClipboardList,
  HiRefresh,
  HiHome,
  HiArrowLeft,
  HiLightBulb,
  HiCheckCircle,
  HiXCircle,
  HiQuestionMarkCircle,
  HiArrowRight,
  HiCheck
} from 'react-icons/hi';
import '../styles/MockResult.css';


// Mock Exam Results Component
export const MockExamResults = ({ subject, year, userAnswers, onReturnToDashboard, onRetakeExam }) => {
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentView, setCurrentView] = useState('overview'); // overview, mcq-review, theory-review
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  useEffect(() => {
    calculateResults();
  }, []);

  const calculateResults = async () => {
    setLoading(true);
    setError(null);

    try {
      // Fetch both MCQ and Theory questions with solutions
      const mcqResponse = await fetch(
        `${'http://localhost:5001'}/api/questions?year=${year}&examType=WASSCE&subject=${encodeURIComponent(subject.name)}&type=mcq`
      );
      const theoryResponse = await fetch(
        `${'http://localhost:5001'}/api/questions?year=${year}&examType=WASSCE&subject=${encodeURIComponent(subject.name)}&type=mcq`
      );

      if (!mcqResponse.ok || !theoryResponse.ok) {
        throw new Error('Failed to fetch questions for review');
      }

      const mcqQuestions = await mcqResponse.json();
      const theoryQuestions = await theoryResponse.json();

      // Process MCQ results
      let mcqScore = 0;
      let mcqTotal = 0;
      const mcqResults = [];

      mcqQuestions.forEach(question => {
        if (question.question_number !== null) {
          mcqTotal++;
          const userAnswer = userAnswers[question.id];
          const isCorrect = userAnswer === question.correct_option;
          if (isCorrect) mcqScore++;

          mcqResults.push({
            ...question,
            userAnswer,
            isCorrect,
            status: userAnswer ? (isCorrect ? 'correct' : 'incorrect') : 'unanswered'
          });
        }
      });

      // Process Theory results (no scoring, just show marking scheme)
      const theoryResults = theoryQuestions.map(question => ({
        ...question,
        userAnswer: userAnswers[question.id] || '',
        hasAnswer: !!(userAnswers[question.id] && userAnswers[question.id].trim())
      }));

      const mcqPercentage = mcqTotal > 0 ? Math.round((mcqScore / mcqTotal) * 100) : 0;

      const finalResults = {
        mcq: {
          score: mcqScore,
          total: mcqTotal,
          percentage: mcqPercentage,
          questions: mcqResults.sort((a, b) => (a.question_number || 0) - (b.question_number || 0))
        },
        theory: {
          questions: theoryResults.sort((a, b) => {
            const aNum = parseFloat(a.question_number?.replace(/[a-z]/i, '') || 0);
            const bNum = parseFloat(b.question_number?.replace(/[a-z]/i, '') || 0);
            return aNum - bNum;
          }),
          answeredCount: theoryResults.filter(q => q.hasAnswer).length,
          totalCount: theoryResults.length
        }
      };

      setResults(finalResults);

      // Save to Progress Tracker
      try {
        const authData = JSON.parse(sessionStorage.getItem('examPrepAuth') || '{}');
        const token = authData.token;

        const resultData = {
          year: year.toString(),
          subject: subject.name,
          total_questions: mcqTotal,
          questions_correct: mcqScore,
          questions_incorrect: mcqTotal - mcqScore,
          questions_unanswered: mcqTotal - mcqResults.filter(q => q.userAnswer).length,
          questions_answered: mcqResults.filter(q => q.userAnswer).length,
          score_percentage: mcqPercentage,
          quiz_type: 'mock',
          time_taken_seconds: null
        };

        await fetch(`${import.meta.env.VITE_API_BASE_URL || 'http://localhost:5001'}/api/quiz-results`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(token && { 'Authorization': `Bearer ${token}` })
          },
          body: JSON.stringify(resultData),
          credentials: 'include'
        });
      } catch (saveError) {
        console.error('Failed to save mock results to progress tracker:', saveError);
      }

    } catch (error) {
      console.error('Error calculating results:', error);
      setError(`Failed to calculate results: ${error.message}`);
    }
    setLoading(false);
  };

  const getScoreGrade = (percentage) => {
    if (percentage >= 90) return { grade: 'A1', color: '#059669', description: 'Excellent' };
    if (percentage >= 80) return { grade: 'B2', color: '#0891b2', description: 'Very Good' };
    if (percentage >= 70) return { grade: 'B3', color: '#0891b2', description: 'Good' };
    if (percentage >= 60) return { grade: 'C4', color: '#ca8a04', description: 'Credit' };
    if (percentage >= 50) return { grade: 'C5', color: '#ca8a04', description: 'Credit' };
    if (percentage >= 45) return { grade: 'C6', color: '#ca8a04', description: 'Credit' };
    if (percentage >= 40) return { grade: 'D7', color: '#dc2626', description: 'Pass' };
    if (percentage >= 35) return { grade: 'E8', color: '#dc2626', description: 'Pass' };
    return { grade: 'F9', color: '#991b1b', description: 'Fail' };
  };

  if (loading) {
    return (
      <div className="results-loading-container">
        <div className="spinner"></div>
        <p className="loading-text">Calculating your results...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="results-error-container">
        <div className="error-card">
          <div className="error-icon"><HiExclamationCircle /></div>
          <h3 className="error-title">Error Loading Results</h3>
          <p className="error-message">{error}</p>
          <button onClick={onReturnToDashboard} className="error-button">
            Return to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const { mcq, theory } = results;
  const gradeInfo = getScoreGrade(mcq.percentage);

  // Overview Section
  if (currentView === 'overview') {
    return (
      <div className="results-container">
        {/* Header */}
        <header className="results-header">
          <div className="header-content">
            <h1 className="app-title">
              <img src="/lumi-logo.png" alt="Lumi" style={{ width: '28px', height: '28px', marginRight: '8px', verticalAlign: 'middle' }} />
              Lumi
            </h1>
            <div className="profile-icon"><HiUserCircle /></div>
          </div>
        </header>

        <div className="results-main-content">
          <div className="results-title-section">
            <h2 className="results-title">Mock Exam Results</h2>
            <p className="results-subtitle">
              {subject.name} • {year} WASSCE • Completed
            </p>
          </div>

          {/* Score Summary Cards */}
          <div className="score-summary-grid">
            {/* MCQ Score Card */}
            <div className="score-card mcq-score">
              <div className="score-card-header">
                <h3 className="score-card-title">Multiple Choice Questions</h3>
                <div className="score-card-icon"><HiChartBar /></div>
              </div>
              <div className="score-display">
                <div className="score-number">{mcq.score}/{mcq.total}</div>
                <div className="score-percentage">{mcq.percentage}%</div>
              </div>
              <div className="grade-display" style={{ backgroundColor: gradeInfo.color }}>
                <span className="grade-text">{gradeInfo.grade}</span>
                <span className="grade-description">{gradeInfo.description}</span>
              </div>
              <div className="score-breakdown">
                <div className="breakdown-item correct">
                  <span className="breakdown-count">{mcq.questions.filter(q => q.status === 'correct').length}</span>
                  <span className="breakdown-label">Correct</span>
                </div>
                <div className="breakdown-item incorrect">
                  <span className="breakdown-count">{mcq.questions.filter(q => q.status === 'incorrect').length}</span>
                  <span className="breakdown-label">Incorrect</span>
                </div>
                <div className="breakdown-item unanswered">
                  <span className="breakdown-count">{mcq.questions.filter(q => q.status === 'unanswered').length}</span>
                  <span className="breakdown-label">Unanswered</span>
                </div>
              </div>
            </div>

            {/* Theory Score Card */}
            <div className="score-card theory-score">
              <div className="score-card-header">
                <h3 className="score-card-title">Theory Questions</h3>
                <div className="score-card-icon"><HiPencilAlt /></div>
              </div>
              <div className="theory-summary">
                <div className="theory-stat">
                  <span className="theory-number">{theory.answeredCount}</span>
                  <span className="theory-label">Questions Answered</span>
                </div>
                <div className="theory-stat">
                  <span className="theory-number">{theory.totalCount}</span>
                  <span className="theory-label">Total Questions</span>
                </div>
              </div>
              <div className="theory-note">
                <p><HiClipboardList className="inline-icon" /> Review your answers against the marking scheme</p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="results-actions">
            <button
              onClick={() => setCurrentView('mcq-review')}
              className="review-button mcq-review-btn"
            >
              <HiChartBar className="button-icon" /> Review MCQ Answers
            </button>
            <button
              onClick={() => setCurrentView('theory-review')}
              className="review-button theory-review-btn"
            >
              <HiPencilAlt className="button-icon" /> Review Theory Answers
            </button>
            <button
              onClick={onRetakeExam}
              className="action-button retake-btn"
            >
              <HiRefresh className="button-icon" /> Retake Exam
            </button>
            <button
              onClick={onReturnToDashboard}
              className="action-button dashboard-btn"
            >
              <HiHome className="button-icon" /> Return to Dashboard
            </button>
          </div>

          {/* Performance Analysis */}
          <div className="performance-analysis">
            <h3 className="analysis-title">Performance Analysis</h3>
            <div className="analysis-content">
              <div className="analysis-item">
                <div className="analysis-label">Overall MCQ Performance</div>
                <div className="analysis-value">
                  {mcq.percentage >= 70 ? 'Strong' : mcq.percentage >= 50 ? 'Average' : 'Needs Improvement'}
                </div>
              </div>
              <div className="analysis-item">
                <div className="analysis-label">Question Completion Rate</div>
                <div className="analysis-value">
                  {Math.round(((mcq.questions.filter(q => q.status !== 'unanswered').length) / mcq.total) * 100)}%
                </div>
              </div>
              <div className="analysis-item">
                <div className="analysis-label">Theory Completion</div>
                <div className="analysis-value">
                  {Math.round((theory.answeredCount / theory.totalCount) * 100)}%
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // MCQ Review Section
  if (currentView === 'mcq-review') {
    const currentQuestion = mcq.questions[currentQuestionIndex];

    return (
      <div className="review-container">
        {/* Header */}
        <div className="review-header">
          <button
            onClick={() => setCurrentView('overview')}
            className="review-back-button"
          >
            <HiArrowLeft className="button-icon" /> Back to Results
          </button>
          <div className="review-title-section">
            <h2 className="review-title">MCQ Review - {subject.name}</h2>
            <p className="review-subtitle">Question {currentQuestionIndex + 1} of {mcq.questions.length}</p>
          </div>
          <div className="review-score-badge">
            Score: {mcq.score}/{mcq.total}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="review-progress-bar">
          <div className="progress-text">
            <span>Question {currentQuestionIndex + 1} of {mcq.questions.length}</span>
            <span>{Math.round(((currentQuestionIndex + 1) / mcq.questions.length) * 100)}% Complete</span>
          </div>
          <div className="progress-bar-bg">
            <div
              className="progress-bar-fill"
              style={{ width: `${((currentQuestionIndex + 1) / mcq.questions.length) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Question Review */}
        <div className="question-review-content">
          <div className="question-review-card">
            {/* Question Header */}
            <div className="question-review-header">
              <div className="question-number-badge">
                {currentQuestion.question_number}
              </div>
              <div className={`answer-status-badge ${currentQuestion.status}`}>
                {currentQuestion.status === 'correct' && <><HiCheckCircle className="status-icon" /> Correct</>}
                {currentQuestion.status === 'incorrect' && <><HiXCircle className="status-icon" /> Incorrect</>}
                {currentQuestion.status === 'unanswered' && <><HiQuestionMarkCircle className="status-icon" /> Unanswered</>}
              </div>
            </div>

            <div className="question-review-text" dangerouslySetInnerHTML={{ __html: currentQuestion.question_text }} />

            {/* Options Review */}
            <div className="options-review">
              {(() => {
                let optionsObj;
                try {
                  optionsObj = typeof currentQuestion.options === 'string'
                    ? JSON.parse(currentQuestion.options)
                    : currentQuestion.options;
                } catch (e) {
                  return <div className="error-message">Error loading options</div>;
                }

                if (Array.isArray(optionsObj)) {
                  return optionsObj.map((option, index) => {
                    const key = option.key || String.fromCharCode(65 + index);
                    const value = option.value || option.text || option;
                    const isUserAnswer = currentQuestion.userAnswer === key;
                    const isCorrectAnswer = currentQuestion.correct_option === key;

                    let optionClass = 'option-review';
                    if (isCorrectAnswer) optionClass += ' correct-answer';
                    if (isUserAnswer && !isCorrectAnswer) optionClass += ' user-wrong-answer';
                    if (isUserAnswer && isCorrectAnswer) optionClass += ' user-correct-answer';

                    return (
                      <div key={key} className={optionClass}>
                        <div className="option-key">{key}.</div>
                        <div className="option-value">{value}</div>
                        <div className="option-indicators">
                          {isCorrectAnswer && <span className="correct-indicator"><HiCheckCircle className="indicator-icon" /> Correct Answer</span>}
                          {isUserAnswer && <span className="user-indicator"><HiUserCircle className="indicator-icon" /> Your Answer</span>}
                        </div>
                      </div>
                    );
                  });
                } else if (optionsObj && typeof optionsObj === 'object') {
                  return Object.entries(optionsObj).map(([key, value]) => {
                    const isUserAnswer = currentQuestion.userAnswer === key;
                    const isCorrectAnswer = currentQuestion.correct_option === key;

                    let optionClass = 'option-review';
                    if (isCorrectAnswer) optionClass += ' correct-answer';
                    if (isUserAnswer && !isCorrectAnswer) optionClass += ' user-wrong-answer';
                    if (isUserAnswer && isCorrectAnswer) optionClass += ' user-correct-answer';

                    return (
                      <div key={key} className={optionClass}>
                        <div className="option-key">{key}.</div>
                        <div className="option-value">{value}</div>
                        <div className="option-indicators">
                          {isCorrectAnswer && <span className="correct-indicator"><HiCheckCircle className="indicator-icon" /> Correct Answer</span>}
                          {isUserAnswer && <span className="user-indicator"><HiUserCircle className="indicator-icon" /> Your Answer</span>}
                        </div>
                      </div>
                    );
                  });
                }
                return <div className="error-message">No options available</div>;
              })()}
            </div>

            {/* Explanation */}
            {currentQuestion.mcq_explanation && (
              <div className="explanation-section">
                <h4 className="explanation-title"><HiLightBulb className="inline-icon" /> Explanation</h4>
                <div className="explanation-text">
                  {currentQuestion.mcq_explanation.split('\n').map((line, index) => (
                    <p key={index}>{line}</p>
                  ))}
                </div>
              </div>
            )}

            {/* Navigation */}
            <div className="review-navigation">
              <button
                onClick={() => setCurrentQuestionIndex(prev => Math.max(0, prev - 1))}
                disabled={currentQuestionIndex === 0}
                className={`review-nav-button previous ${currentQuestionIndex === 0 ? 'disabled' : ''}`}
              >
                <HiArrowLeft className="button-icon" /> Previous Question
              </button>

              <div className="question-navigator">
                <select
                  value={currentQuestionIndex}
                  onChange={(e) => setCurrentQuestionIndex(parseInt(e.target.value))}
                  className="question-selector"
                >
                  {mcq.questions.map((q, index) => (
                    <option key={index} value={index}>
                      Question {q.question_number} {q.status === 'correct' ? '✓' : q.status === 'incorrect' ? '✗' : '-'}
                    </option>
                  ))}
                </select>
              </div>

              <button
                onClick={() => setCurrentQuestionIndex(prev => Math.min(mcq.questions.length - 1, prev + 1))}
                disabled={currentQuestionIndex === mcq.questions.length - 1}
                className={`review-nav-button next ${currentQuestionIndex === mcq.questions.length - 1 ? 'disabled' : ''}`}
              >
                Next Question <HiArrowRight className="button-icon" />
              </button>
            </div>
          </div>

          {/* Quick Navigation Grid */}
          <div className="quick-nav-grid">
            <h4 className="quick-nav-title">Quick Navigation</h4>
            <div className="nav-grid">
              {mcq.questions.map((question, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentQuestionIndex(index)}
                  className={`quick-nav-button 
                    ${index === currentQuestionIndex ? 'current' : ''}
                    ${question.status}`
                  }
                >
                  {question.question_number}
                </button>
              ))}
            </div>
            <div className="nav-legend">
              <div className="legend-item">
                <div className="legend-color correct"></div>
                <span>Correct</span>
              </div>
              <div className="legend-item">
                <div className="legend-color incorrect"></div>
                <span>Incorrect</span>
              </div>
              <div className="legend-item">
                <div className="legend-color unanswered"></div>
                <span>Unanswered</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Theory Review Section
  if (currentView === 'theory-review') {
    const currentQuestion = theory.questions[currentQuestionIndex];

    return (
      <div className="review-container">
        {/* Header */}
        <div className="review-header">
          <button
            onClick={() => setCurrentView('overview')}
            className="review-back-button"
          >
            <HiArrowLeft className="button-icon" /> Back to Results
          </button>
          <div className="review-title-section">
            <h2 className="review-title">Theory Review - {subject.name}</h2>
            <p className="review-subtitle">Question {currentQuestionIndex + 1} of {theory.questions.length}</p>
          </div>
          <div className="review-score-badge">
            Answered: {theory.answeredCount}/{theory.totalCount}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="review-progress-bar">
          <div className="progress-text">
            <span>Question {currentQuestionIndex + 1} of {theory.questions.length}</span>
            <span>{Math.round(((currentQuestionIndex + 1) / theory.questions.length) * 100)}% Complete</span>
          </div>
          <div className="progress-bar-bg">
            <div
              className="progress-bar-fill"
              style={{ width: `${((currentQuestionIndex + 1) / theory.questions.length) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Theory Question Review */}
        <div className="theory-review-content">
          <div className="theory-review-layout">
            {/* Question and User Answer */}
            <div className="theory-question-section">
              <div className="theory-question-card">
                <div className="theory-question-header">
                  <div className="question-number-badge">
                    {currentQuestion.question_number}
                  </div>
                  <div className={`answer-status-badge ${currentQuestion.hasAnswer ? 'answered' : 'unanswered'}`}>
                    {currentQuestion.hasAnswer ? <><HiCheckCircle className="status-icon" /> Answered</> : <><HiQuestionMarkCircle className="status-icon" /> Not Answered</>}
                  </div>
                </div>

                <div className="theory-question-text" dangerouslySetInnerHTML={{ __html: currentQuestion.question_text }} />

                <div className="user-answer-section">
                  <h4 className="user-answer-title"><HiUserCircle className="inline-icon" /> Your Answer:</h4>
                  <div className="user-answer-box">
                    {currentQuestion.userAnswer ? (
                      <div className="user-answer-text">
                        {currentQuestion.userAnswer.split('\n').map((line, index) => (
                          <p key={index}>{line}</p>
                        ))}
                      </div>
                    ) : (
                      <div className="no-answer-message">No answer provided</div>
                    )}
                  </div>
                </div>

                {/* Navigation */}
                <div className="theory-navigation">
                  <button
                    onClick={() => setCurrentQuestionIndex(prev => Math.max(0, prev - 1))}
                    disabled={currentQuestionIndex === 0}
                    className={`review-nav-button previous ${currentQuestionIndex === 0 ? 'disabled' : ''}`}
                  >
                    <HiArrowLeft className="button-icon" /> Previous Question
                  </button>

                  <div className="question-navigator">
                    <select
                      value={currentQuestionIndex}
                      onChange={(e) => setCurrentQuestionIndex(parseInt(e.target.value))}
                      className="question-selector"
                    >
                      {theory.questions.map((q, index) => (
                        <option key={index} value={index}>
                          Question {q.question_number} {q.hasAnswer ? '✓' : '-'}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    onClick={() => setCurrentQuestionIndex(prev => Math.min(theory.questions.length - 1, prev + 1))}
                    disabled={currentQuestionIndex === theory.questions.length - 1}
                    className={`review-nav-button next ${currentQuestionIndex === theory.questions.length - 1 ? 'disabled' : ''}`}
                  >
                    Next Question <HiArrowRight className="button-icon" />
                  </button>
                </div>
              </div>
            </div>

            {/* Marking Scheme */}
            <div className="marking-scheme-section">
              <div className="marking-scheme-card">
                <h4 className="marking-scheme-title"><HiClipboardList className="inline-icon" /> Marking Scheme</h4>
                <div className="marking-scheme-content">
                  {currentQuestion.solution_text ? (
                    <div className="marking-scheme-text">
                      {currentQuestion.solution_text.split('\n').map((line, index) => {
                        // Handle numbered points better
                        if (line.match(/^\d+\./)) {
                          return <div key={index} className="marking-point">{line}</div>;
                        }
                        return <p key={index}>{line}</p>;
                      })}
                    </div>
                  ) : (
                    <div className="no-marking-scheme">
                      No marking scheme available for this question.
                    </div>
                  )}
                </div>

                {currentQuestion.solution_text && (
                  <div className="marking-tips">
                    <h5 className="tips-title"><HiLightBulb className="inline-icon" /> Marking Tips:</h5>
                    <ul className="tips-list">
                      <li>Compare your answer with the points in the marking scheme</li>
                      <li>Check if you covered the main concepts mentioned</li>
                      <li>Look for keywords and phrases that match the scheme</li>
                      <li>Consider the depth and accuracy of your explanations</li>
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Quick Navigation Grid for Theory */}
          <div className="theory-quick-nav">
            <h4 className="quick-nav-title">Question Navigator</h4>
            <div className="theory-nav-grid">
              {theory.questions.map((question, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentQuestionIndex(index)}
                  className={`theory-nav-button 
                    ${index === currentQuestionIndex ? 'current' : ''}
                    ${question.hasAnswer ? 'answered' : 'unanswered'}`
                  }
                >
                  {question.question_number}
                </button>
              ))}
            </div>
            <div className="theory-nav-legend">
              <div className="legend-item">
                <div className="legend-color answered"></div>
                <span>Answered</span>
              </div>
              <div className="legend-item">
                <div className="legend-color unanswered"></div>
                <span>Not Answered</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
};
export default MockExamResults;