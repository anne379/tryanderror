import React, { useState } from 'react';
import { HiArrowLeft, HiArrowRight, HiCheck, HiFlag, HiOutlineFlag } from 'react-icons/hi';
import MathText from './MathText';
import TheoryAnswerInput from './TheoryAnswerInput';
import '../styles/BusinessManagementTheoryLayout.css';

export default function GenericTheoryLayout({
    currentQuestion,
    selectedAnswers,
    handleAnswerSelect,
    currentQuestionIndex,
    questions,
    handlePrevious,
    handleNext,
    setCurrentQuestionIndex,
    getQuestionImagePath,
    handleImageError,
    handleImageLoad,
    year,
    subject,
    flaggedQuestions,
    onToggleFlag
}) {
    // Get all actual questions (filter out any special items like case studies)
    const allQuestions = questions.filter(q =>
        q.question_number && q.question_number !== 'CASE STUDY'
    );

    const isLastQuestion = currentQuestionIndex === questions.length - 1;

    return (
        <div className="bm-theory-container">
            <div className="bm-theory-layout">
                {/* Left Panel - Questions List */}
                <div className="left-panel">
                    {/* Questions List */}
                    <div className="questions-list">
                        <h4>Questions</h4>
                        <div className="questions-grid">
                            {allQuestions.map((question, index) => (
                                <button
                                    key={question.id}
                                    className={`question-item ${question.id === currentQuestion?.id ? 'active' : ''} ${selectedAnswers[question.id] ? 'answered' : 'unanswered'}${flaggedQuestions && flaggedQuestions.has(question.id) ? ' flagged' : ''}`}
                                    onClick={() => {
                                        const questionIndex = questions.findIndex(q => q.id === question.id);
                                        if (questionIndex !== -1) setCurrentQuestionIndex(questionIndex);
                                    }}
                                >
                                    <span className="question-number">{question.question_number}</span>
                                    {flaggedQuestions && flaggedQuestions.has(question.id) && (
                                        <HiFlag className="question-flag-indicator" />
                                    )}
                                    <span className="question-preview">
                                        {question.question_text.substring(0, 60)}...
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right Panel - Answer Area */}
                <div className="right-panel">
                    <div className="answer-section">
                        <div className="answer-header">
                            <h3>Question {currentQuestion?.question_number} {currentQuestion?.year ? `(${currentQuestion.year})` : ''}</h3>
                            {onToggleFlag && (
                                <button
                                    className={`flag-button ${flaggedQuestions && flaggedQuestions.has(currentQuestion?.id) ? 'flagged' : ''}`}
                                    onClick={() => onToggleFlag(currentQuestion?.id)}
                                    title={flaggedQuestions && flaggedQuestions.has(currentQuestion?.id) ? 'Remove flag' : 'Flag for review'}
                                >
                                    {flaggedQuestions && flaggedQuestions.has(currentQuestion?.id) ? <HiFlag /> : <HiOutlineFlag />}
                                </button>
                            )}
                            <div className="question-details">
                                {currentQuestion?.mark && (
                                    <span className="marks-badge">{currentQuestion.mark} mark{currentQuestion.mark !== 1 ? 's' : ''}</span>
                                )}
                            </div>
                        </div>

                        <div className="question-text">
                            <MathText text={currentQuestion?.question_text} />
                        </div>

                        <div className="answer-area">
                            <TheoryAnswerInput
                                key={currentQuestion?.id}
                                value={selectedAnswers[currentQuestion?.id] || ''}
                                onChange={(newValue) => handleAnswerSelect(currentQuestion?.id, newValue)}
                                placeholder="Write your answer here..."
                            />
                        </div>
                    </div>

                    {/* Navigation */}
                    <div className="navigation-container">
                        <button
                            className={`nav-button ${currentQuestionIndex === 0 ? 'disabled' : ''}`}
                            onClick={handlePrevious}
                            disabled={currentQuestionIndex === 0}
                        >
                            <HiArrowLeft className="button-icon" /> Previous
                        </button>

                        <button
                            className="nav-button"
                            onClick={handleNext}
                        >
                            {isLastQuestion ? (
                                <>Finish <HiCheck className="button-icon" /></>
                            ) : (
                                <>Next <HiArrowRight className="button-icon" /></>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
