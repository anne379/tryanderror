import React, { useState, useEffect } from 'react';
import { HiArrowLeft, HiArrowRight, HiFlag, HiOutlineFlag } from 'react-icons/hi';

export default function ComprehensionLayout({
  currentQuestion,
  questionType,
  selectedAnswers,
  handleAnswerSelect,
  currentQuestionIndex,
  questions,
  handlePrevious,
  handleNext,
  year,
  subject,
  getQuestionImagePath,
  getOptionImagePath,
  handleImageError,
  handleImageLoad,
  isOptionImageBased,
  flaggedQuestions,
  onToggleFlag
}) {
  const [passage, setPassage] = useState(null);
  const [passageLoading, setPassageLoading] = useState(true);

  useEffect(() => {
    fetchPassage();
  }, [currentQuestion.question_number]);

  const fetchPassage = async () => {
    try {
      setPassageLoading(true);
      const examType = 'WASSCE';
      const response = await fetch(
        `${'http://localhost:5001'}/api/questions?year=${year}&examType=${examType}&subject=${subject.name}&type=${questionType}`
      );

      if (response.ok) {
        const data = await response.json();
        const foundPassage = data.find(q => q.question_number === null && q.question_text);
        setPassage(foundPassage);
      }
    } catch (err) {
      console.error('Error fetching passage:', err);
    } finally {
      setPassageLoading(false);
    }
  };

  return (
    <div className="comprehension-container">
      {/* Passage Box - Left Side */}
      <div className="passage-card">
        <div className="passage-header">
          <h3>Reading Passage</h3>
        </div>
        <div className="passage-content">
          {passageLoading ? (
            <p>Loading passage...</p>
          ) : passage ? (
            <p className="passage-text" dangerouslySetInnerHTML={{ __html: passage.question_text }} />
          ) : (
            <p>Passage not available</p>
          )}
        </div>
      </div>

      {/* Question Box - Right Side */}
      <div className="question-card comprehension-question">
        <div className="question-header">
          <h2>Question {currentQuestion.question_number} {currentQuestion.year ? `(${currentQuestion.year})` : ''}</h2>
          {onToggleFlag && (
            <button
              className={`flag-button ${flaggedQuestions && flaggedQuestions.has(currentQuestion.id) ? 'flagged' : ''}`}
              onClick={() => onToggleFlag(currentQuestion.id)}
              title={flaggedQuestions && flaggedQuestions.has(currentQuestion.id) ? 'Remove flag' : 'Flag for review'}
            >
              {flaggedQuestions && flaggedQuestions.has(currentQuestion.id) ? <HiFlag /> : <HiOutlineFlag />}
            </button>
          )}
        </div>

        <div className="question-content">
          <p className="question-text" dangerouslySetInnerHTML={{ __html: currentQuestion.question_text }} />

          {/* Question Image - Show if exists (even for comprehension) */}
          {currentQuestion.question_number && (
            <img
              src={getQuestionImagePath(currentQuestion.question_number)}
              alt={`Question ${currentQuestion.question_number} diagram`}
              className="question-image"
              onError={handleImageError}
              onLoad={handleImageLoad}
              style={{ display: 'none' }}
            />
          )}

          {questionType === 'mcq' && currentQuestion.options && (
            <div className="options-container">
              {currentQuestion.options.map((option, index) => (
                <div
                  key={option.key}
                  className={`option ${selectedAnswers[currentQuestion.id] === option.key ? 'selected' : ''}`}
                  onClick={() => handleAnswerSelect(currentQuestion.id, option.key)}
                >
                  <span className="option-letter">{option.key.toUpperCase()}.</span>

                  {/* Option content - either text or image */}
                  <div className="option-content">
                    {/* Try to load option image first */}
                    <img
                      src={getOptionImagePath(currentQuestion.question_number, option.key)}
                      alt={`Option ${option.key.toUpperCase()}`}
                      className="option-image"
                      onError={(e) => {
                        e.target.style.display = 'none';

                        e.target.nextElementSibling.style.display = 'block';
                      }}
                      onLoad={(e) => {
                        e.target.style.display = 'block';
                        e.target.nextElementSibling.style.display = 'none';
                      }}
                      style={{ display: 'none' }}
                    />

                    {/* Text fallback - shown when image is not available */}
                    <span className="option-text-content" style={{ display: 'block' }}>
                      {option.value}
                    </span>
                  </div>

                  <div className="option-radio">
                    <div className={`radio-button ${selectedAnswers[currentQuestion.id] === option.key ? 'selected' : ''}`}>
                      {selectedAnswers[currentQuestion.id] === option.key && <div className="radio-inner"></div>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {questionType === 'theory' && (
            <div className="theory-answer-container">
              <textarea
                className="theory-textarea"
                placeholder="Write your answer here..."
                value={selectedAnswers[currentQuestion.id] || ''}
                onChange={(e) => handleAnswerSelect(currentQuestion.id, e.target.value)}
                rows={6}
              />
            </div>
          )}
        </div>

        {/* Navigation for Comprehension */}
        <div className="navigation-container">
          <button
            className={`nav-button ${currentQuestionIndex === 0 ? 'disabled' : ''}`}
            onClick={handlePrevious}
            disabled={currentQuestionIndex === 0}
          >
            <HiArrowLeft className="button-icon" /> Previous
          </button>

          <button
            className={`nav-button primary ${currentQuestionIndex === questions.length - 1 ? 'finish' : ''}`}
            onClick={handleNext}
          >
            {currentQuestionIndex === questions.length - 1 ? 'Finish Quiz' : <>Next <HiArrowRight className="button-icon" /></>}
          </button>
        </div>
      </div>
    </div>
  );
}