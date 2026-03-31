import React, { useState, useMemo, useEffect } from 'react';
import {
  HiCheckCircle,
  HiXCircle,
  HiQuestionMarkCircle,
  HiPencilAlt,
  HiRefresh,
  HiAcademicCap,
  HiThumbUp,
  HiSparkles,
  HiArrowLeft,
  HiInformationCircle,
  HiChevronDown,
  HiChevronRight
} from 'react-icons/hi';
import '../styles/ResultScreen.css'; // Assuming you have a CSS file for styling

export default function ResultsScreen({
  questions,
  selectedAnswers,
  subject,
  year,
  questionType,
  onRetakeQuiz,
  onBackToTypeSelect,
  getQuestionImagePath,
  getOptionImagePath,
  handleImageError,
  handleImageLoad,
  timeTaken = null // Optional: time taken in seconds
}) {
  const [showDetailedResults, setShowDetailedResults] = useState(false);
  const [expandedQuestion, setExpandedQuestion] = useState(null);

  // Save status states
  const [saveStatus, setSaveStatus] = useState('saving'); // 'saving', 'success', 'error', 'idle'
  const [saveError, setSaveError] = useState(null);
  const [showSaveStatus, setShowSaveStatus] = useState(true);

  // Debug logging
  console.log('ResultsScreen - Questions:', questions);
  console.log('ResultsScreen - Selected Answers:', selectedAnswers);

  // Calculate results
  const results = useMemo(() => {
    let correct = 0;
    let incorrect = 0;
    let unanswered = 0;
    const questionResults = [];

    questions.forEach(question => {
      const userAnswer = selectedAnswers[question.id];
      const correctAnswer = question.correct_option;

      let status = 'unanswered';
      let isCorrect = false;

      if (questionType === 'mcq') {
        if (!userAnswer) {
          unanswered++;
          status = 'unanswered';
        } else if (userAnswer.toLowerCase() === correctAnswer?.toLowerCase()) {
          correct++;
          status = 'correct';
          isCorrect = true;
        } else {
          incorrect++;
          status = 'incorrect';
        }
      } else if (questionType === 'theory') {
        // For theory questions, we can't automatically grade them
        if (!userAnswer || userAnswer.trim() === '') {
          unanswered++;
          status = 'unanswered';
        } else {
          // Mark as answered but not graded
          status = 'answered';
        }
      }

      questionResults.push({
        question,
        userAnswer,
        correctAnswer,
        status,
        isCorrect
      });
    });

    const totalAnswered = correct + incorrect;
    // Count only questions the user reached before submitting
    // This is the sum of answered questions + questions they saw but didn't answer
    const totalQuestions = totalAnswered + unanswered;
    const percentage = totalQuestions > 0 ? Math.round((correct / totalQuestions) * 100) : 0;

    return {
      correct,
      incorrect,
      unanswered,
      totalAnswered,
      totalQuestions,
      percentage,
      questionResults
    };
  }, [questions, selectedAnswers, questionType]);

  // Auto-save results when component mounts
  useEffect(() => {
    const saveQuizResults = async () => {
      try {
        setSaveStatus('saving');
        setSaveError(null);

        // Prepare the data to send (no need to manually get user_id since it's handled by auth middleware)
        const resultData = {
          year: year.toString(),
          subject: subject.name,
          total_questions: results.totalQuestions,
          questions_correct: results.correct,
          questions_incorrect: results.incorrect,
          questions_unanswered: results.unanswered,
          questions_answered: results.totalAnswered, // ADDED: This was missing!
          score_percentage: results.percentage,
          quiz_type: questionType,
          time_taken_seconds: timeTaken
        };

        console.log('Saving quiz results:', resultData);

        const authData = JSON.parse(sessionStorage.getItem('examPrepAuth') || '{}');
        const token = authData.token;

        const response = await fetch(`${import.meta.env.VITE_API_BASE_URL || 'http://localhost:5001'}/api/quiz-results`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(token && { 'Authorization': `Bearer ${token}` })
          },
          credentials: 'include',
          body: JSON.stringify(resultData)
        });

        const responseData = await response.json();

        if (!response.ok) {
          throw new Error(responseData.error || 'Failed to save results');
        }

        console.log('Results saved successfully:', responseData);
        setSaveStatus('success');

        // Hide the save status after 3 seconds
        setTimeout(() => {
          setShowSaveStatus(false);
        }, 3000);

      } catch (error) {
        console.error('Error saving quiz results:', error);
        setSaveStatus('error');
        setSaveError(error.message);
      }
    };

    // Only save if we have valid results
    if (results.totalQuestions > 0) {
      saveQuizResults();
    }
  }, [results, subject, year, questionType, timeTaken]);

  // Retry save function
  const retrySave = () => {
    // Trigger the save effect again by temporarily changing save status
    setSaveStatus('saving');
    setSaveError(null);

    // Re-run the save logic
    const saveQuizResults = async () => {
      try {
        const resultData = {
          year: year.toString(),
          subject: subject.name,
          total_questions: results.totalQuestions,
          questions_correct: results.correct,
          questions_incorrect: results.incorrect,
          questions_unanswered: results.unanswered,
          questions_answered: results.totalAnswered, // ADDED: This was missing here too!
          score_percentage: results.percentage,
          quiz_type: questionType,
          time_taken_seconds: timeTaken
        };

        const response = await fetch(`${'http://localhost:5001'}/api/quiz-results`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          credentials: 'include',
          body: JSON.stringify(resultData)
        });

        const responseData = await response.json();

        if (!response.ok) {
          throw new Error(responseData.error || 'Failed to save results');
        }

        setSaveStatus('success');
        setTimeout(() => {
          setShowSaveStatus(false);
        }, 3000);

      } catch (error) {
        console.error('Error saving quiz results:', error);
        setSaveStatus('error');
        setSaveError(error.message);
      }
    };

    saveQuizResults();
  };

  const getScoreColor = (percentage) => {
    if (percentage >= 80) return '#10b981'; // Green
    if (percentage >= 60) return '#f59e0b'; // Yellow
    return '#ef4444'; // Red
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'correct': return <HiCheckCircle />;
      case 'incorrect': return <HiXCircle />;
      case 'unanswered': return <HiQuestionMarkCircle />;
      case 'answered': return <HiPencilAlt />;
      default: return <HiQuestionMarkCircle />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'correct': return '#10b981';
      case 'incorrect': return '#ef4444';
      case 'unanswered': return '#6b7280';
      case 'answered': return '#3b82f6';
      default: return '#6b7280';
    }
  };

  const toggleQuestionExpansion = (questionId) => {
    setExpandedQuestion(expandedQuestion === questionId ? null : questionId);
  };

  const renderOptionContent = (question, optionKey) => {
    const option = question.options?.find(opt => opt.key === optionKey);
    if (!option) return optionKey?.toUpperCase();

    return (
      <div className="option-content-preview">
        <img
          src={getOptionImagePath(question.question_number, optionKey)}
          alt={`Option ${optionKey?.toUpperCase()}`}
          className="option-image-small"
          onError={(e) => {
            e.target.style.display = 'none';
            e.target.nextElementSibling.style.display = 'inline';
          }}
          onLoad={(e) => {
            e.target.style.display = 'inline';
            e.target.nextElementSibling.style.display = 'none';
          }}
          style={{ display: 'none' }}
        />
        <span className="option-text-preview" style={{ display: 'inline' }}>
          {option.value}
        </span>
      </div>
    );
  };

  return (
    <div className="results-screen">
      {/* Save Status Notification */}
      {showSaveStatus && (
        <div className={`save-status ${saveStatus}`}>
          {saveStatus === 'saving' && (
            <div className="save-message">
              <HiRefresh className="save-spinner spin" />
              Saving your results...
            </div>
          )}
          {saveStatus === 'success' && (
            <div className="save-message success">
              <HiCheckCircle className="save-icon" />
              Results saved successfully!
            </div>
          )}
          {saveStatus === 'error' && (
            <div className="save-message error">
              <HiXCircle className="save-icon" />
              Failed to save results: {saveError}
              <button className="retry-button" onClick={retrySave}>
                Retry
              </button>
            </div>
          )}
        </div>
      )}

      <div className="results-header">
        <div className="breadcrumb">
          <button className="back-button" onClick={onBackToTypeSelect}>
            <HiArrowLeft className="button-icon" /> Back to Question Types
          </button>
        </div>

        <div className="results-title-section">
          <h1>Quiz Results</h1>
          <p className="results-subtitle">
            <span className="subject-name">{subject.name}</span> • {year} • {questionType.toUpperCase()}
          </p>
        </div>
      </div>

      <div className="summary-card">
        {/* Score Summary */}
        <div className="score-summary">
          <div className="score-circle" style={{ '--score-color': getScoreColor(results.percentage) }}>
            <div className="score-value">{results.percentage}%</div>
            <div className="score-label">Score</div>
          </div>

          <div className="score-breakdown">
            <div className="score-item correct">
              <div className="score-number">{results.correct}</div>
              <div className="score-text">Correct</div>
            </div>
            <div className="score-item incorrect">
              <div className="score-number">{results.incorrect}</div>
              <div className="score-text">Incorrect</div>
            </div>
            <div className="score-item unanswered">
              <div className="score-number">{results.unanswered}</div>
              <div className="score-text">Unanswered</div>
            </div>
          </div>
        </div>

        {/* Performance Message */}
        <div className="performance-message">
          {results.percentage >= 80 && (
            <div className="message excellent">
              <HiSparkles className="inline-icon" /> Excellent work! You have a strong understanding of the material.
            </div>
          )}
          {results.percentage >= 60 && results.percentage < 80 && (
            <div className="message good">
              <HiThumbUp className="inline-icon" /> Good job! You're on the right track. Review the missed questions to improve further.
            </div>
          )}
          {results.percentage < 60 && questionType === 'mcq' && (
            <div className="message needs-work">
              <HiAcademicCap className="inline-icon" /> Keep studying! Review the concepts and try again to improve your understanding.
            </div>
          )}
          {questionType === 'theory' && (
            <div className="message theory-note">
              <HiPencilAlt className="inline-icon" /> Your theory answers have been recorded. Please review them with your teacher for feedback.
            </div>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="results-actions">
        <button className="action-button secondary" onClick={onBackToTypeSelect}>
          <HiArrowLeft className="button-icon" /> Back to Question Types
        </button>
        <button
          className="action-button primary"
          onClick={() => setShowDetailedResults(!showDetailedResults)}
        >
          {showDetailedResults ? 'Hide Details' : 'View Detailed Results'}
        </button>
        <button className="action-button secondary" onClick={onRetakeQuiz}>
          <HiRefresh className="button-icon" /> Retake Quiz
        </button>
      </div>

      {/* Detailed Results */}
      {showDetailedResults && (
        <div className="detailed-results">
          <h2>Question by Question Review</h2>

          <div className="results-legend">
            <div className="legend-item">
              <span className="legend-icon correct"><HiCheckCircle /></span>
              <span>Correct Answer</span>
            </div>
            <div className="legend-item">
              <span className="legend-icon incorrect"><HiXCircle /></span>
              <span>Incorrect Answer</span>
            </div>
            <div className="legend-item">
              <span className="legend-icon unanswered"><HiQuestionMarkCircle /></span>
              <span>Not Answered</span>
            </div>
            {questionType === 'theory' && (
              <div className="legend-item">
                <span className="legend-icon answered"><HiPencilAlt /></span>
                <span>Theory Answer</span>
              </div>
            )}
          </div>

          <div className="questions-review">
            {results.questionResults.map((result, index) => (
              <div key={result.question.id} className={`question-review ${result.status}`}>
                <div
                  className="question-review-header"
                  onClick={() => toggleQuestionExpansion(result.question.id)}
                >
                  <div className="question-info">
                    <span className="question-status-icon">
                      {getStatusIcon(result.status)}
                    </span>
                    <span className="question-number">
                      Question {result.question.question_number || index + 1}
                    </span>
                    <span className="question-preview">
                      {result.question.question_text?.substring(0, 80)}
                      {result.question.question_text?.length > 80 ? '...' : ''}
                    </span>
                  </div>
                  <div className="expand-icon">
                    {expandedQuestion === result.question.id ? <HiChevronDown /> : <HiChevronRight />}
                  </div>
                </div>

                {expandedQuestion === result.question.id && (
                  <div className="question-review-details">
                    <div className="question-full-text" dangerouslySetInnerHTML={{ __html: result.question.question_text }} />

                    {/* Question Image */}
                    {result.question.question_number && (
                      <img
                        src={getQuestionImagePath(result.question.question_number)}
                        alt={`Question ${result.question.question_number} diagram`}
                        className="question-image-review"
                        onError={handleImageError}
                        onLoad={handleImageLoad}
                        style={{ display: 'none' }}
                      />
                    )}

                    {questionType === 'mcq' && result.question.options && (
                      <div className="answer-comparison">
                        <div className="answer-row">
                          <div className="answer-label">Your Answer:</div>
                          <div className={`answer-value ${result.status}`}>
                            {result.userAnswer ? (
                              <span>
                                <strong>{result.userAnswer.toUpperCase()}.</strong> {renderOptionContent(result.question, result.userAnswer)}
                              </span>
                            ) : (
                              <span className="no-answer">Not answered</span>
                            )}
                          </div>
                        </div>

                        <div className="answer-row">
                          <div className="answer-label">Correct Answer:</div>
                          <div className="answer-value correct">
                            <strong>{result.correctAnswer?.toUpperCase()}.</strong> {renderOptionContent(result.question, result.correctAnswer)}
                          </div>
                        </div>

                        {/* MCQ Explanation */}
                        {result.question.mcq_explanation && (
                          <div className="explanation-section">
                            <div className="explanation-label">Explanation:</div>
                            <div className="explanation-content">
                              {result.question.mcq_explanation.split('\n').map((line, lineIndex) => (
                                <div key={lineIndex} className="explanation-line">
                                  {line}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {questionType === 'theory' && (
                      <div className="theory-answer-review">
                        <div className="answer-label">Your Answer:</div>
                        <div className="theory-answer-content">
                          {result.userAnswer ? (
                            <div className="theory-text">{result.userAnswer}</div>
                          ) : (
                            <div className="no-answer">No answer provided</div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}