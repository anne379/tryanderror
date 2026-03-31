import React, { useState, useEffect, useMemo } from 'react';
import { HiCheckCircle, HiXCircle, HiExclamationCircle, HiRefresh, HiAcademicCap, HiArrowLeft, HiChip, HiLightningBolt } from 'react-icons/hi';
import MathText from './MathText';
import '../styles/TheoryResultsScreen.css';
import { sortQuestionNumbers } from '../utils/questionSort';

export default function TheoryResultsScreen({
  questions,
  selectedAnswers,
  subject,
  year,
  questionType,
  onRetakeQuiz,
  onBackToTypeSelect,
  getQuestionImagePath,
  handleImageError,
  handleImageLoad
}) {

  const [aiResults, setAiResults] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [saveStatus, setSaveStatus] = useState(null); // 'saving', 'success', 'error'
  const [saveError, setSaveError] = useState(null);
  const [showSaveStatus, setShowSaveStatus] = useState(false);
  const [resultsSaved, setResultsSaved] = useState(false); // Track if results have been saved

  // Sort and filter questions (only markable items)
  const sortedQuestions = useMemo(() => {
    return sortQuestionNumbers(questions).filter(q =>
      q.question_number &&
      q.question_number !== 'CASE STUDY' &&
      q.question_text
    );
  }, [questions]);

  const answeredQuestions = Object.keys(selectedAnswers).length;
  const completionRate = (answeredQuestions / sortedQuestions.length) * 100;

  // Cache helper functions
  const generateCacheKey = () => {
    const answersString = JSON.stringify(selectedAnswers);
    // Simple hash function for cache key
    const hash = answersString.split('').reduce((a, b) => {
      a = ((a << 5) - a) + b.charCodeAt(0);
      return a & a;
    }, 0);
    return `ai_results_${subject.name}_${year}_${questionType}_${hash}`;
  };

  const getCachedResults = () => {
    try {
      const cacheKey = generateCacheKey();
      const cached = localStorage.getItem(cacheKey);
      if (cached) {
        const { results, timestamp } = JSON.parse(cached);
        // Cache is valid for 24 hours
        const isValid = Date.now() - timestamp < 24 * 60 * 60 * 1000;
        if (isValid) {
          console.log('Using cached AI results');
          return results;
        } else {
          // Clear expired cache
          localStorage.removeItem(cacheKey);
        }
      }
    } catch (error) {
      console.error('Error reading cache:', error);
    }
    return null;
  };

  const saveCachedResults = (results) => {
    try {
      const cacheKey = generateCacheKey();
      const cacheData = {
        results,
        timestamp: Date.now()
      };
      localStorage.setItem(cacheKey, JSON.stringify(cacheData));
      console.log('Saved AI results to cache');
    } catch (error) {
      console.error('Error saving cache:', error);
    }
  };

  const clearCachedResults = () => {
    try {
      const cacheKey = generateCacheKey();
      localStorage.removeItem(cacheKey);
      console.log('Cleared cached AI results');
    } catch (error) {
      console.error('Error clearing cache:', error);
    }
  };

  // Fetch AI marking when component mounts - check cache first
  useEffect(() => {
    if (answeredQuestions > 0) {
      // Check cache first
      const cached = getCachedResults();
      if (cached) {
        setAiResults(cached);
        setLoading(false);
        setResultsSaved(true); // If cached, results were already saved
      } else {
        markAnswersWithAI();
      }
    } else {
      setLoading(false);
    }
  }, []);

  const markAnswersWithAI = async () => {
    try {
      setLoading(true);
      setError(null);

      const authData = JSON.parse(sessionStorage.getItem('examPrepAuth') || '{}');
      const token = authData.token;

      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL || 'http://localhost:5001'}/api/mark-theory`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token && { 'Authorization': `Bearer ${token}` })
        },
        credentials: 'include',
        body: JSON.stringify({
          answers: selectedAnswers,
          questions: sortedQuestions
        })
      });

      if (!response.ok) {
        throw new Error('Failed to mark answers');
      }

      const data = await response.json();
      setAiResults(data.results);

      // Save results to cache
      saveCachedResults(data.results);

      // Save to Progress Tracker - only if not already saved
      if (!resultsSaved) {
        const totalScoreData = data.results.reduce((acc, res) => {
          acc.score += res.score;
          acc.max += res.max_marks;
          return acc;
        }, { score: 0, max: 0 });

        const percentage = totalScoreData.max > 0 ? Math.round((totalScoreData.score / totalScoreData.max) * 100) : 0;

        const resultData = {
          year: year.toString(),
          subject: subject.name,
          total_questions: sortedQuestions.length,
          questions_correct: totalScoreData.score, // For theory, we treat accumulated marks as "correct"
          questions_incorrect: totalScoreData.max - totalScoreData.score,
          questions_unanswered: 0,
          questions_answered: sortedQuestions.length,
          score_percentage: percentage,
          quiz_type: 'theory',
          time_taken_seconds: null
        };

        setSaveStatus('saving');
        setShowSaveStatus(true);

        await fetch(`${import.meta.env.VITE_API_BASE_URL || 'http://localhost:5001'}/api/quiz-results`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(token && { 'Authorization': `Bearer ${token}` })
          },
          body: JSON.stringify(resultData),
          credentials: 'include'
        });

        setSaveStatus('success');
        setResultsSaved(true);

        setTimeout(() => {
          setShowSaveStatus(false);
        }, 3000);
      }

    } catch (err) {
      console.error('Error marking answers:', err);
      setError(err.message);
      setSaveStatus('error');
      setSaveError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Calculate total score if AI results are available
  const calculateTotalScore = () => {
    if (!aiResults) return null;

    const totalScore = aiResults.reduce((sum, result) => sum + result.score, 0);
    const totalMaxMarks = aiResults.reduce((sum, result) => sum + result.max_marks, 0);
    const percentage = totalMaxMarks > 0 ? (totalScore / totalMaxMarks) * 100 : 0;

    return { totalScore, totalMaxMarks, percentage };
  };

  const totalScoreData = calculateTotalScore();

  // Note: Results are now saved directly in markAnswersWithAI function
  // This prevents duplicate saves when user refreshes the page

  // Handle retake - clear cache before retaking
  const handleRetakeQuiz = () => {
    clearCachedResults();
    setResultsSaved(false); // Reset saved flag for new attempt
    onRetakeQuiz();
  };

  // Show loading state while AI is marking
  if (loading) {
    return (
      <div className="theory-results-container">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <h2>AI is marking your answers...</h2>
          <p>This may take a few moments. Please wait.</p>
          <div className="marking-progress">
            <div className="progress-bar">
              <div className="progress-fill"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="theory-results-container">
      {/* Header */}
      <div className="results-header">
        <div className="breadcrumb">
          <button className="back-button" onClick={onBackToTypeSelect}>
            <HiArrowLeft className="button-icon" /> Back to Question Types
          </button>
        </div>

        <div className="results-title-section">
          <h1>Theory Practice Complete - AI Marked</h1>
          <p>{subject.name} - {year} - Theory Questions</p>
        </div>

        {/* Save Status */}
        {showSaveStatus && (
          <div style={{ textAlign: 'center', marginTop: '10px' }}>
            {saveStatus === 'saving' && (
              <p style={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: '14px' }}>
                💾 Saving to progress tracker...
              </p>
            )}
            {saveStatus === 'success' && (
              <p style={{ color: '#10b981', fontSize: '14px', fontWeight: '600' }}>
                ✅ Saved to progress tracker!
              </p>
            )}
            {saveStatus === 'error' && (
              <p style={{ color: '#ef4444', fontSize: '14px' }}>
                ❌ Failed to save: {saveError}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Summary Card */}
      <div className="summary-card">
        {error ? (
          <div className="error-message">
            <p><HiExclamationCircle className="inline-icon" /> Could not get AI marking: {error}</p>
            <p>Showing your answers without marks.</p>
          </div>
        ) : totalScoreData ? (
          <div className="ai-score-summary">
            <div className="summary-stats">
              <div className="stat-item">
                <span className="stat-number">{sortedQuestions.length}</span>
                <span className="stat-label">Total Questions</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">{answeredQuestions}</span>
                <span className="stat-label">Answered</span>
              </div>
              <div className="stat-item highlight">
                <span className="stat-number">{totalScoreData.totalScore.toFixed(1)}/{totalScoreData.totalMaxMarks}</span>
                <span className="stat-label">Total Score</span>
              </div>
              <div className="stat-item highlight">
                <span className="stat-number">{totalScoreData.percentage.toFixed(1)}%</span>
                <span className="stat-label">Overall Grade</span>
              </div>
            </div>
            <div className="ai-badge">
              <span className="ai-icon"><HiChip /></span>
              <span>Marked by AI using WAEC standards</span>
            </div>
          </div>
        ) : (
          <div className="summary-stats">
            <div className="stat-item">
              <span className="stat-number">{sortedQuestions.length}</span>
              <span className="stat-label">Total Questions</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">{answeredQuestions}</span>
              <span className="stat-label">Answered</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">{completionRate.toFixed(0)}%</span>
              <span className="stat-label">Completion Rate</span>
            </div>
          </div>
        )}
      </div>

      {/* Questions Review */}
      <div className="questions-review">
        <h2>Your Answers Review with AI Feedback</h2>

        {sortedQuestions.map((question, index) => {
          const questionImagePath = getQuestionImagePath(question.question_number);
          const userAnswer = selectedAnswers[question.id];
          const aiResult = aiResults?.find(r => r.question_id === question.id);

          // Check if user has provided an answer (text or images)
          const hasTextAnswer = userAnswer &&
            ((typeof userAnswer === 'string' && userAnswer.trim().length > 0) ||
              (typeof userAnswer === 'object' && userAnswer.text && userAnswer.text.trim().length > 0));

          const hasImageAnswer = userAnswer && typeof userAnswer === 'object' &&
            ((userAnswer.images && userAnswer.images.length > 0) || userAnswer.image);

          const hasAnswer = hasTextAnswer || hasImageAnswer;

          return (
            <div key={question.id} className="question-review-card">
              <div className="question-header">

                <div className={`answer-status ${hasAnswer ? 'answered' : 'not-answered'}`}>
                  {hasAnswer ? <><HiCheckCircle className="inline-icon" /> Answered</> : <><HiXCircle className="inline-icon" /> Not Answered</>}
                </div>
                {aiResult && (
                  <div className="ai-score-badge">
                    {aiResult.score}/{aiResult.max_marks} ({aiResult.percentage.toFixed(0)}%)
                  </div>
                )}
              </div>

              <div className="question-content">
                {/* Question Image */}
                {questionImagePath && (
                  <img
                    src={questionImagePath}
                    alt={`Question ${question.question_number}`}
                    className="question-image"
                    onError={handleImageError}
                    onLoad={handleImageLoad}
                    style={{ display: 'none' }}
                  />
                )}

                {/* Question Text with Number */}
                <div className="question-text">
                  <h3>Question:</h3>
                  <div className="question-with-number">
                    <span className="question-number-inline">
                      {question.question_number || (index + 1)}.
                    </span>
                    <span
                      className="question-text-content"
                      dangerouslySetInnerHTML={{
                        __html: question.question_text || 'Question text not available'
                      }}
                    />
                    {question.mark && (
                      <span className="question-marks-badge">
                        [{question.mark} marks]
                      </span>
                    )}
                  </div>
                </div>

                {/* User Answer */}
                <div className="user-answer">
                  <h3>Your Answer:</h3>
                  {hasAnswer ? (
                    <div className="answer-content">
                      {typeof userAnswer === 'object' ? (
                        <div className="answer-with-media">
                          {userAnswer.text && userAnswer.text.trim() && (
                            <div className="answer-text-section">
                              <MathText text={userAnswer.text} className="answer-text" />
                            </div>
                          )}
                          {userAnswer.images && userAnswer.images.length > 0 && (
                            <div className="answer-images-section">
                              <h4>Submitted Images ({userAnswer.images.length}):</h4>
                              <div className="submitted-images-grid">
                                {userAnswer.images.map((image, imgIdx) => (
                                  <div key={image.id || imgIdx} className="submitted-image-item">
                                    <img
                                      src={image.data}
                                      alt={`Submitted answer ${imgIdx + 1}`}
                                      className="submitted-answer-image"
                                    />
                                    {image.name && (
                                      <span className="submitted-image-name">{image.name}</span>
                                    )}
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                          {/* Legacy support for single image */}
                          {userAnswer.image && !userAnswer.images && (
                            <div className="answer-images-section">
                              <h4>Submitted Image:</h4>
                              <img
                                src={userAnswer.image}
                                alt="User uploaded answer"
                                className="submitted-answer-image"
                              />
                            </div>
                          )}
                        </div>
                      ) : (
                        <MathText text={userAnswer} className="answer-text" />
                      )}
                    </div>
                  ) : (
                    <p className="no-answer">No answer provided</p>
                  )}
                </div>

                {/* AI Feedback Section */}
                {aiResult && hasAnswer && (
                  <div className="ai-feedback-section">
                    <h3><HiChip className="inline-icon" /> AI Examiner Feedback</h3>

                    <div className="feedback-content">
                      <p className="feedback-text">{aiResult.feedback}</p>

                      {aiResult.strengths && aiResult.strengths.length > 0 && (
                        <div className="feedback-strengths">
                          <h4><HiCheckCircle className="inline-icon" /> Strengths:</h4>
                          <ul>
                            {aiResult.strengths.map((strength, idx) => (
                              <li key={idx}>{strength}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {aiResult.improvements && aiResult.improvements.length > 0 && (
                        <div className="feedback-improvements">
                          <h4> Areas for Improvement:</h4>
                          <ul>
                            {aiResult.improvements.map((improvement, idx) => (
                              <li key={idx}>{improvement}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Model Answer/Solution */}
                {question.solution_text && (
                  <div className="model-answer">
                    <h3>Model Answer:</h3>
                    <div className="solution-content">
                      <div className="solution-text">
                        {question.solution_text.split(/(\d+\.\s*)/).map((part, idx) => {
                          if (/^\d+\.\s*$/.test(part)) {
                            // This is a number with dot (like "1. " or "2. ")
                            return <span key={idx} className="list-number">{part}</span>;
                          } else if (part.trim()) {
                            // This is the text content
                            return (
                              <span key={idx} className="list-content">
                                {part}
                                {idx < question.solution_text.split(/(\d+\.\s*)/).length - 1 &&
                                  /\d+\.\s*/.test(question.solution_text.split(/(\d+\.\s*)/)[idx + 1]) &&
                                  <br />}
                              </span>
                            );
                          }
                          return null;
                        })}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Action Buttons */}
      <div className="action-buttons">
        <button className="retake-button" onClick={handleRetakeQuiz}>
          <span className="button-icon"><HiRefresh /></span>
          Retake This Practice
        </button>
        <button className="back-button-primary" onClick={onBackToTypeSelect}>
          <span className="button-icon"><HiAcademicCap /></span>
          Return to Question Types
        </button>
      </div>
    </div>
  );
}