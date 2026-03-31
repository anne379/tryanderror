import React from 'react';
import { HiArrowLeft, HiArrowRight, HiFlag, HiOutlineFlag } from 'react-icons/hi';
import MathText from './MathText';

export default function RegularQuestionCard({
  currentQuestion,
  questionType,
  selectedAnswers,
  handleAnswerSelect,
  currentQuestionIndex,
  questions,
  handlePrevious,
  handleNext,
  getQuestionImagePath,
  getOptionImagePath,
  handleImageError,
  handleImageLoad,
  flaggedQuestions,
  onToggleFlag
}) {
  const isFlagged = flaggedQuestions && flaggedQuestions.has(currentQuestion.id);

  return (
    <div className="question-card">
      <div className="question-header">
        <h2>Question {currentQuestion.question_number || currentQuestionIndex + 1} {currentQuestion.year ? `(${currentQuestion.year})` : ''}</h2>
        {onToggleFlag && (
          <button
            className={`flag-button ${isFlagged ? 'flagged' : ''}`}
            onClick={() => onToggleFlag(currentQuestion.id)}
            title={isFlagged ? 'Remove flag' : 'Flag for review'}
          >
            {isFlagged ? <HiFlag /> : <HiOutlineFlag />}
          </button>
        )}
      </div>

      <div className="question-content">
        <p className="question-text"><MathText text={currentQuestion.question_text} /></p>

        {/* Question Image - Show if exists */}
        {currentQuestion.question_number && (
          <img
            src={getQuestionImagePath(currentQuestion.question_number)}
            alt={`Question ${currentQuestion.question_number} diagram`}
            className="question-image"
            onError={handleImageError}
            onLoad={handleImageLoad}
            style={{ display: 'none' }} // Initially hidden, shown on successful load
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
                      // Show text fallback when image fails to load
                      e.target.nextElementSibling.style.display = 'block';
                    }}
                    onLoad={(e) => {
                      e.target.style.display = 'block';
                      // Hide text when image loads successfully
                      e.target.nextElementSibling.style.display = 'none';
                    }}
                    style={{ display: 'none' }}
                  />

                  {/* Text fallback - shown when image is not available */}
                  <span className="option-text-content" style={{ display: 'block' }}>
                    <MathText text={option.value} />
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
              rows={8}
            />
          </div>
        )}
      </div>

      {/* Navigation for Regular Questions */}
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
  );
}