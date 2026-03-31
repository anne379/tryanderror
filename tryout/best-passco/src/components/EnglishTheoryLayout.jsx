import React, { useState } from 'react';
import { HiChevronDown, HiChevronRight, HiArrowLeft } from 'react-icons/hi';
import MathText from './MathText';
import TheoryAnswerInput from './TheoryAnswerInput';
import '../styles/EnglishTheoryLayout.css';

export default function EnglishTheoryLayout({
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
  const [selectedSection, setSelectedSection] = useState('A');
  const [isPassageVisible, setIsPassageVisible] = useState(true);


  const sectionAQuestions = questions.filter(q =>
    q.section === 'Section A' && q.question_number !== null
  );
  const sectionBQuestions = questions.filter(q =>
    q.section === 'Section B' && q.question_number !== null
  );
  const sectionCQuestions = questions.filter(q =>
    q.section === 'Section C' && q.question_number !== null
  );

  // Get current section based on current question
  const getCurrentSection = () => {
    if (sectionAQuestions.some(q => q.id === currentQuestion?.id)) return 'A';
    if (sectionBQuestions.some(q => q.id === currentQuestion?.id)) return 'B';
    if (sectionCQuestions.some(q => q.id === currentQuestion?.id)) return 'C';
    return 'A';
  };

  const currentSection = getCurrentSection();

  // Get instructions for each section
  const getSectionInstructions = (section) => {
    switch (section) {
      case 'A':
        return {
          title: "SECTION A - ESSAY",
          instructions: [
            "Answer one question only from this section.",
            "All questions carry equal marks. Your answer should not be less than 450 words.",
            "You are advised to spend about 50 minutes on this section."
          ]
        };
      case 'B':
        return {
          title: "SECTION B - COMPREHENSION",
          instructions: [
            "Read the passage carefully and answer all the questions that follow.",
            "You are advised to spend about 30 minutes on this section."
          ]
        };
      case 'C':
        return {
          title: "SECTION C - SUMMARY",
          instructions: [
            "Read the passage carefully and answer the questions that follow.",
            "You are advised to spend about 40 minutes on this section."
          ]
        };
      default:
        return { title: "", instructions: [] };
    }
  };

  // Find passage for comprehension/summary sections
  const findPassage = (section) => {
    if (section === 'B') {
      // Look for Comprehension-Passage
      return questions.find(q => q.section === 'Comprehension-Passage');
    }
    if (section === 'C') {
      // Look for Summary-Passage
      return questions.find(q => q.section === 'Summary-Passage');
    }
    return null;
  };

  const passage = findPassage(currentSection);
  const currentSectionQuestions = sectionAQuestions.concat(sectionBQuestions).concat(sectionCQuestions);

  const handleSectionSelect = (section) => {
    setSelectedSection(section);
    // Find first question in the selected section
    const sectionQuestions = section === 'A' ? sectionAQuestions :
      section === 'B' ? sectionBQuestions : sectionCQuestions;
    if (sectionQuestions.length > 0 && setCurrentQuestionIndex) {
      const firstQuestionIndex = questions.findIndex(q => q.id === sectionQuestions[0].id);
      if (firstQuestionIndex !== -1) {
        setCurrentQuestionIndex(firstQuestionIndex);
      }
    }
  };

  const handleQuestionSelect = (questionId) => {
    const questionIndex = questions.findIndex(q => q.id === questionId);
    if (questionIndex !== -1 && setCurrentQuestionIndex) {
      setCurrentQuestionIndex(questionIndex);
    }
  };

  return (
    <div className="english-theory-container">
      {/* Section Navigation */}
      <div className="section-navigation">
        <div className="section-tabs">
          <button
            className={`section-tab ${currentSection === 'A' ? 'active' : ''}`}
            onClick={() => handleSectionSelect('A')}
          >
            Section A - Essay
          </button>
          <button
            className={`section-tab ${currentSection === 'B' ? 'active' : ''}`}
            onClick={() => handleSectionSelect('B')}
          >
            Section B - Comprehension
          </button>
          <button
            className={`section-tab ${currentSection === 'C' ? 'active' : ''}`}
            onClick={() => handleSectionSelect('C')}
          >
            Section C - Summary
          </button>
        </div>
      </div>

      <div className="english-theory-layout">
        {/* Left Side - Questions/Passage */}
        <div className="left-panel">
          {/* Section Instructions */}
          <div className="section-instructions">
            <h3>{getSectionInstructions(currentSection).title}</h3>
            <ul>
              {getSectionInstructions(currentSection).instructions.map((instruction, index) => (
                <li key={index}>{instruction}</li>
              ))}
            </ul>
          </div>

          {/* Passage (for Section B and C) */}
          {passage && (
            <div className={`passage-section ${isPassageVisible ? 'expanded' : 'collapsed'}`}>
              <div className="passage-header">
                <h4>Reading Passage</h4>
                <button
                  className="toggle-passage-btn"
                  onClick={() => setIsPassageVisible(!isPassageVisible)}
                  title={isPassageVisible ? "Hide passage" : "Show passage"}
                >
                  {isPassageVisible ? <HiChevronDown /> : <HiChevronRight />}
                </button>
              </div>
              {isPassageVisible && (
                <div className="passage-text">
                  <MathText text={passage.question_text} />
                </div>
              )}
            </div>
          )}

          {/* Questions List - Show only current section questions */}
          <div className="questions-list">
            <h4>Questions</h4>
            <div className="questions-grid">
              {(currentSection === 'A' ? sectionAQuestions :
                currentSection === 'B' ? sectionBQuestions : sectionCQuestions).map((question, index) => (
                  <button
                    key={question.id}
                    className={`question-item ${question.id === currentQuestion?.id ? 'active' : ''} ${selectedAnswers[question.id] ? 'answered' : 'unanswered'
                      }`}
                    onClick={() => handleQuestionSelect(question.id)}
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

        {/* Right Side - Answer Area */}
        <div className="right-panel">
          <div className="answer-section">
            <div className="answer-header">
              <h3>Question {currentQuestion?.question_number} {currentQuestion?.year ? `(${currentQuestion.year})` : ''}</h3>
              <div className="question-details">
                <span className="section-badge">Section {currentSection}</span>
              </div>
            </div>

            <div className="question-text">
              <MathText text={currentQuestion?.question_text} />
            </div>

            <div className="answer-area">
              <TheoryAnswerInput
                value={selectedAnswers[currentQuestion?.id] || ''}
                onChange={(newValue) => handleAnswerSelect(currentQuestion?.id, newValue)}
                placeholder={`Write your answer here... ${currentSection === 'A' ? '(Minimum 450 words)' : ''}`}
              />
              {currentSection === 'A' && (
                <div className="answer-footer">
                  <span className={`word-requirement ${(selectedAnswers[currentQuestion?.id]?.length || 0) >= 450 ? 'met' : 'not-met'}`}>
                    {selectedAnswers[currentQuestion?.id]?.length || 0} / 450 words minimum
                  </span>
                </div>
              )}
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
