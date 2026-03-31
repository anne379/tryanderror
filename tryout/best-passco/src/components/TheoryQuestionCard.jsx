import React, { useState } from 'react';
import { HiPaperAirplane, HiArrowLeft, HiArrowRight } from 'react-icons/hi';
import TheoryAnswerInput from './TheoryAnswerInput';
import '../styles/TheoryQuestionCard.css';

export default function TheoryQuestionCard({
  currentQuestion,
  selectedAnswers,
  handleAnswerSelect,
  currentQuestionIndex,
  questions,
  handlePrevious,
  handleNext,
  getQuestionImagePath,
  handleImageError,
  handleImageLoad
}) {
  const [answer, setAnswer] = useState('');

  // Initialize state from selectedAnswers when component mounts or question changes
  React.useEffect(() => {
    if (currentQuestion) {
      const existingAnswer = selectedAnswers[currentQuestion.id];
      if (existingAnswer) {
        setAnswer(typeof existingAnswer === 'object' ? existingAnswer.text || '' : existingAnswer);
      } else {
        setAnswer('');
      }
    }
  }, [currentQuestion?.id]);

  const handleAnswerChange = (e) => {
    const newAnswer = e.target.value;
    setAnswer(newAnswer);
    handleAnswerSelect(currentQuestion.id, newAnswer);
  };

  const handleSubmit = () => {
    if (answer.trim().length > 0) {
      handleAnswerSelect(currentQuestion.id, answer);
      handleNext();
    } else {
      alert('Please provide an answer before submitting.');
    }
  };

  if (!currentQuestion) {
    return <div>Loading question...</div>;
  }

  const questionImagePath = getQuestionImagePath(currentQuestion.question_number);
  const isLastQuestion = currentQuestionIndex === questions.length - 1;

  return (
    <div className="theory-question-container">
      <div className="theory-content">
        {/* Question Section */}
        <div className="question-section">
          <div className="question-header">
            <h2>Question</h2>
          </div>

          <div className="question-content">
            {/* Question Number and Text */}
            <div className="question-with-number">
              <span className="question-number">
                {currentQuestion.question_number || (currentQuestionIndex + 1)}. {currentQuestion.year ? `(${currentQuestion.year})` : ''}
              </span>
              <span
                className="question-text-inline"
                dangerouslySetInnerHTML={{
                  __html: currentQuestion.question_text || 'Question text not available'
                }}
              />
              {currentQuestion.mark && (
                <span className="question-marks">
                  [{currentQuestion.mark} mark{currentQuestion.mark !== 1 ? 's' : ''}]
                </span>
              )}
            </div>

            {/* Question Image if exists */}
            {questionImagePath && (
              <img
                src={questionImagePath}
                alt={`Question ${currentQuestion.question_number}`}
                className="question-image"
                onError={handleImageError}
                onLoad={handleImageLoad}
                style={{ display: 'none' }}
              />
            )}
          </div>
        </div>

        {/* Answer Section */}
        <div className="answer-section">
          <div className="answer-header">
            <h2>Your Answer</h2>
          </div>

          {/* Answer Input Area */}
          <div className="answer-input-container">
            <TheoryAnswerInput
              value={answer}
              onChange={(newValue) => {
                setAnswer(newValue);
                handleAnswerSelect(currentQuestion.id, newValue);
              }}
              placeholder="Type your detailed answer here..."
            />
          </div>

          {/* Submit Button */}
          <div className="submit-section">
            <button
              className="submit-button"
              onClick={handleSubmit}
              disabled={!answer.trim()}
            >
              <HiPaperAirplane className="button-icon submit-icon" />
              Submit Answer
            </button>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="navigation-section">
        <div className="nav-buttons">
          <button
            className="nav-button prev-button"
            onClick={handlePrevious}
            disabled={currentQuestionIndex === 0}
          >
            <HiArrowLeft className="button-icon" /> Previous
          </button>

          <span className="question-counter">
            Question {currentQuestionIndex + 1} of {questions.length}
          </span>

          <button
            className="nav-button next-button"
            onClick={handleNext}
          >
            {isLastQuestion ? 'Finish' : <>Next <HiArrowRight className="button-icon" /></>}
          </button>
        </div>
      </div>
    </div>
  );
}