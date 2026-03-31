import React, { useState } from 'react';
import { HiClipboardList, HiChevronDown, HiChevronRight, HiArrowLeft } from 'react-icons/hi';
import MathText from './MathText';
import TheoryAnswerInput from './TheoryAnswerInput';
import '../styles/BusinessManagementTheoryLayout.css';






export default function BusinessManagementTheoryLayout({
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
    year
}) {
    const [isCaseStudyVisible, setIsCaseStudyVisible] = useState(true);

    // Find the case study passage
    const caseStudy = questions.find(q => q.section === 'Case Study' && q.question_number === 'CASE STUDY');

    // Get all actual questions (exclude the case study itself)
    const allQuestions = questions.filter(q =>
        q.question_number && q.question_number !== 'CASE STUDY'
    );

    return (
        <div className="bm-theory-container">
            <div className="bm-theory-layout">
                {/* Left Panel - Case Study */}
                <div className="left-panel">
                    {/* Case Study Section - Always visible for reference */}
                    {caseStudy && (
                        <div className={`case-study-section ${isCaseStudyVisible ? 'expanded' : 'collapsed'}`}>
                            <div className="case-study-header">
                                <h4><HiClipboardList className="inline-icon" /> Case Study (For Question 1)</h4>
                                <button
                                    className="toggle-case-study-btn"
                                    onClick={() => setIsCaseStudyVisible(!isCaseStudyVisible)}
                                    title={isCaseStudyVisible ? "Hide case study" : "Show case study"}
                                >
                                    {isCaseStudyVisible ? <HiChevronDown /> : <HiChevronRight />}
                                </button>
                            </div>
                            {isCaseStudyVisible && (
                                <div className="case-study-text">
                                    <MathText text={caseStudy.question_text} />
                                </div>
                            )}
                        </div>
                    )}

                    {/* Questions List */}
                    <div className="questions-list">
                        <h4>Questions</h4>
                        <div className="questions-grid">
                            {allQuestions.map((question, index) => (
                                <button
                                    key={question.id}
                                    className={`question-item ${question.id === currentQuestion?.id ? 'active' : ''} ${selectedAnswers[question.id] ? 'answered' : 'unanswered'}`}
                                    onClick={() => {
                                        const questionIndex = questions.findIndex(q => q.id === question.id);
                                        if (questionIndex !== -1) setCurrentQuestionIndex(questionIndex);
                                    }}
                                >
                                    <span className="question-number">{question.question_number}</span>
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
                            <h3>Question {currentQuestion?.question_number}</h3>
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
                    </div>
                </div>
            </div>
        </div>
    );
}
