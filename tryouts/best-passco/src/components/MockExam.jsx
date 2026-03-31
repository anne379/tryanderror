import { useState, useEffect } from 'react';
import {
  HiCalculator, HiBookOpen, HiBeaker, HiGlobeAlt, HiBriefcase,
  HiClock, HiOfficeBuilding, HiLightningBolt, HiUserCircle,
  HiArrowLeft, HiArrowRight, HiSparkles, HiExclamationCircle
} from 'react-icons/hi';
import { GiDna2, GiChemicalDrop } from 'react-icons/gi';
import { getSubjectIcon } from '../utils/subjectIcons';
import MathText from './MathText';
import '../styles/MockExam.css';

// Mock Exam Subject Selection Component
export const MockExamSubjects = ({ onSubjectSelect, onBackToDashboard }) => {
  const subjects = [
    { id: 1, name: 'Mathematics', icon: HiCalculator, color: 'mathematics' },
    { id: 2, name: 'English Language', icon: HiBookOpen, color: 'english' },
    { id: 3, name: 'Integrated Science', icon: HiBeaker, color: 'science' },
    { id: 4, name: 'Social Studies', icon: HiGlobeAlt, color: 'social' },
    { id: 5, name: 'Business Management', icon: HiBriefcase, color: 'business' },
    { id: 6, name: 'History', icon: HiClock, color: 'history' },
    { id: 7, name: 'Biology', icon: GiDna2, color: 'biology' },
    { id: 8, name: 'Physics', icon: HiLightningBolt, color: 'physics' },
    { id: 9, name: 'Chemistry', icon: GiChemicalDrop, color: 'chemistry' },
    { id: 10, name: 'Government', icon: HiOfficeBuilding, color: 'government' },
  ];

  const handleSubjectClick = (subject) => {
    console.log('Mock exam subject clicked:', subject.name);
    onSubjectSelect(subject);
  };

  return (
    <div className="mock-exam-subjects-container">
      <header className="header">
        <div className="header-content">
          <h1 className="app-title">
            <img src="/lumi-logo.png" alt="Lumi" style={{ width: '28px', height: '28px', marginRight: '8px', verticalAlign: 'middle' }} />
            Lumi
          </h1>
          <div className="profile-icon"><HiUserCircle /></div>
        </div>
      </header>

      <div className="main-content">
        <button
          onClick={onBackToDashboard}
          className="back-button"
        >
          <HiArrowLeft className="button-icon" /> Back to Dashboard
        </button>

        <div className="title-section">
          <h2 className="title">Mock Exam - Select Subjects</h2>
          <p className="subtitle">
            Choose the subjects you want to practice in your mock exam. Each exam includes both multiple choice and theory questions.
          </p>
        </div>

        <div className="subjects-grid">
          {subjects.map((subject) => (
            <div
              key={subject.id}
              onClick={() => handleSubjectClick(subject)}
              className="subject-card"
            >
              <div className="subject-icon-bg">
                <subject.icon />
              </div>
              <h3 className="subject-name">
                {subject.name}
              </h3>
              <p className="subject-description">
                Practice mock exam questions with timed sections
              </p>
              <div className="subject-arrow">
                <HiArrowRight />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};


export const MockExamYear = ({ subject, onYearSelect, onBack }) => {
  const currentYear = new Date().getFullYear();
  const years = [];
  for (let year = currentYear; year >= 2015; year--) {
    years.push(year);
  }
  const [selectedYear, setSelectedYear] = useState('');

  const handleYearSelect = (year) => {
    setSelectedYear(year);
  };

  const handleContinue = () => {
    if (selectedYear) {
      console.log('Starting mock exam for:', subject.name, selectedYear);
      onYearSelect(selectedYear);
    }
  };

  return (
    <div className="mock-exam-year-container">
      <header className="header">
        <div className="header-content">
          <h1 className="app-title">
            <img src="/lumi-logo.png" alt="Lumi" style={{ width: '28px', height: '28px', marginRight: '8px', verticalAlign: 'middle' }} />
            Lumi
          </h1>
          <div className="profile-icon"><HiUserCircle /></div>
        </div>
      </header>

      <div className="main-content-narrow">
        <button
          onClick={onBack}
          className="back-button"
        >
          <HiArrowLeft className="button-icon" /> Back to Subject Selection
        </button>

        <div className="year-selection-wrapper">
          <div className="year-selection-card">
            <div className="year-selection-icon-bg">
              {(() => {
                const Icon = getSubjectIcon(subject.name);
                return <Icon />;
              })()}
            </div>

            <h2 className="year-selection-title">
              {subject.name} Mock Exam
            </h2>
            <p className="year-selection-subtitle">
              Select a year to practice {subject.name} past questions from that year.
              The exam will include both MCQ and theory sections.
            </p>

            <div className="year-selection-form-group">
              <label className="year-selection-label">
                Select Exam Year
              </label>
              <select
                value={selectedYear}
                onChange={(e) => handleYearSelect(e.target.value)}
                className="year-selection-select"
              >
                <option value="">Choose a year...</option>
                {years.map(year => (
                  <option key={year} value={year}>{year} WASSCE</option>
                ))}
              </select>
            </div>

            <button
              onClick={handleContinue}
              disabled={!selectedYear}
              className={`continue-button ${selectedYear ? '' : 'disabled'}`}
            >
              {selectedYear ? `Start ${subject.name} Mock Exam` : 'Select a year first'}
            </button>

            {selectedYear && (
              <div className="info-box">
                <p className="info-text">
                  <HiBookOpen className="inline-icon" /> This exam will include MCQ (50 minutes) and Theory (2 hours) sections
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Quiz Instructions Component
const QuizInstructions = ({ instructionText }) => {
  return (
    <div className="quiz-instructions-container">
      <h2 className="quiz-instructions-title">Quiz Instructions</h2>
      <div className="quiz-instructions-content">
        <p className="quiz-instructions-text">
          {instructionText}
        </p>
      </div>
    </div>
  );
};

// Mock Exam Question Component
export const MockExamQuestion = ({ subject, year, onBack, onComplete }) => {
  const [currentSection, setCurrentSection] = useState('mcq');
  const [questions, setQuestions] = useState([]);
  const [passage, setPassage] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(50 * 60);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchQuestions();
  }, [currentSection, subject.name, year]);

  useEffect(() => {
    if (timeLeft > 0 && questions.length > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0) {
      handleTimeUp();
    }
  }, [timeLeft, questions.length, currentSection]);

  const fetchQuestions = async () => {
    setLoading(true);
    setError(null);

    try {
      const questionType = currentSection === 'mcq' ? 'mcq' : 'theory';
      const apiUrl = `${'http://localhost:5001'}/api/questions?year=${year}&examType=WASSCE&subject=${encodeURIComponent(subject.name)}&type=${questionType}`;

      console.log('Fetching questions from:', apiUrl);

      const response = await fetch(apiUrl);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log('API Response:', data);

      if (Array.isArray(data) && data.length > 0) {
        // For English Language, separate passage from questions
        if (subject.name === 'English Language' && currentSection === 'mcq') {
          const passage = data.find(item => item.question_number === null);
          const actualQuestions = data.filter(item => item.question_number !== null);

          if (passage) {
            setPassage(passage);
          }
          setQuestions(actualQuestions);
        } else {
          setQuestions(data);
        }
        setCurrentQuestionIndex(0);
      } else {
        console.log('No questions found for:', { subject: subject.name, year, type: questionType });
        setQuestions([]);
      }

      // Set timer based on section
      if (currentSection === 'mcq') {
        setTimeLeft(50 * 60); // 50 minutes
      } else {
        setTimeLeft(2 * 60 * 60); // 2 hours
      }
    } catch (error) {
      console.error('Error fetching questions:', error);
      setError(`Failed to load questions: ${error.message}`);
      setQuestions([]);
    }
    setLoading(false);
  };

  const handleTimeUp = () => {
    if (currentSection === 'mcq') {
      setCurrentSection('theory');
    } else {
      onComplete(answers);
    }
  };

  const handleAnswerSelect = (questionId, answer) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      if (currentSection === 'mcq') {
        setCurrentSection('theory');
      } else {
        onComplete(answers);
      }
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hours > 0) {
      return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Helper function to check if current question is in the reading comprehension range (41-50)
  const isReadingComprehensionQuestion = () => {
    if (subject.name !== 'English Language' || currentSection !== 'mcq' || !questions.length) {
      return false;
    }

    const currentQuestion = questions[currentQuestionIndex];
    return currentQuestion && currentQuestion.question_number >= 41 && currentQuestion.question_number <= 50;
  };

  // Helper function to get instruction text for English Language questions
  const getInstructionText = () => {
    if (subject.name !== 'English Language' || currentSection !== 'mcq' || !questions.length) {
      return null;
    }

    const currentQuestion = questions[currentQuestionIndex];
    const questionNumber = currentQuestion?.question_number;

    if (!questionNumber) return null;

    if (questionNumber >= 1 && questionNumber <= 10) {
      return "In each of the following sentences, there is a word underlined and one gap. From the list of words lettered A to D, choose the word that is most nearly opposite in meaning to the underlined word and that will, at the same time, correctly fill the gap in the sentence.";
    } else if (questionNumber >= 11 && questionNumber <= 20) {
      return "From the words lettered A to D, choose the one that best completes each of the following sentences.";
    } else if (questionNumber >= 21 && questionNumber <= 30) {
      return "Choose from the alternatives lettered A to D one which is nearest in meaning to the underlined word or expression in each sentence.";
    } else if (questionNumber >= 31 && questionNumber <= 40) {
      return "After each of the following sentences, a list of possible interpretations of all or part of the sentence is given. Choose the interpretation you consider most appropriate for each sentence.";
    } else if (questionNumber >= 41 && questionNumber <= 50) {
      return "In the following passage the numbered gaps indicate missing words. Against each number in the list below the passage, four choices are offered in columns lettered A to D. For each numbered gap, choose from the options provided for that number, the word that is most suitable to fill the gap.";
    }

    return null;
  };

  // Helper function to check if we should show instruction
  const shouldShowInstruction = () => {
    if (subject.name !== 'English Language' || currentSection !== 'mcq' || !questions.length) {
      return false;
    }

    const currentQuestion = questions[currentQuestionIndex];
    const questionNumber = currentQuestion?.question_number;

    if (!questionNumber) return false;

    // Find the first question in the current range and check if we're at it
    let rangeStart = null;
    if (questionNumber >= 1 && questionNumber <= 10) {
      rangeStart = 1;
    } else if (questionNumber >= 11 && questionNumber <= 20) {
      rangeStart = 11;
    } else if (questionNumber >= 21 && questionNumber <= 30) {
      rangeStart = 21;
    } else if (questionNumber >= 31 && questionNumber <= 40) {
      rangeStart = 31;
    } else if (questionNumber >= 41 && questionNumber <= 50) {
      rangeStart = 41;
    }

    if (!rangeStart) return false;

    // Check if this is the first question we encounter in this range
    const questionsInRange = questions.filter(q =>
      q.question_number >= rangeStart && q.question_number < rangeStart + 10
    );

    if (questionsInRange.length === 0) return false;

    // Sort questions in range by question number
    questionsInRange.sort((a, b) => a.question_number - b.question_number);

    // Show instruction if this is the first question in the range
    return currentQuestion.id === questionsInRange[0].id;
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p className="loading-text">
          Loading {currentSection.toUpperCase()} questions for {subject.name}...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <div className="error-card">
          <div className="error-icon"><HiExclamationCircle /></div>
          <h3 className="error-title">Error Loading Questions</h3>
          <p className="error-message">{error}</p>
          <button
            onClick={onBack}
            className="error-button"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  if (!questions.length) {
    return (
      <div className="no-questions-container">
        <div className="no-questions-card">
          <div className="no-questions-icon"><HiBookOpen /></div>
          <h3 className="no-questions-title">No Questions Available</h3>
          <p className="no-questions-message">
            No {currentSection.toUpperCase()} questions found for {subject.name} {year}.
            {currentSection === 'mcq' && ' Moving to theory section...'}
          </p>
          {currentSection === 'mcq' ? (
            <button
              onClick={() => setCurrentSection('theory')}
              className="no-questions-button primary-button"
            >
              Go to Theory Section
            </button>
          ) : null}
          <button
            onClick={onBack}
            className="no-questions-button secondary-button"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <div className="mock-exam-question-container">
      {/* Header */}
      <div className="question-header">
        <button onClick={onBack} className="question-back-button">
          <HiArrowLeft className="button-icon" /> Back
        </button>

        <div className="question-title-section">
          <h2 className="question-exam-title">
            {subject.name} Mock Exam
          </h2>
          <p className="question-subtitle">
            {year} Past Questions - {currentSection.toUpperCase()} Section
          </p>
        </div>

        <div className={`timer-badge ${timeLeft < 300 ? 'warning' : 'normal'}`}>
          <HiClock className="inline-icon" /> {formatTime(timeLeft)}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="progress-bar-container">
        <div className="progress-text">
          <span>
            Question {currentQuestionIndex + 1} of {questions.length}
          </span>
          <span>
            {Math.round(((currentQuestionIndex + 1) / questions.length) * 100)}% Complete
          </span>
        </div>
        <div className="progress-bar-bg">
          <div
            className="progress-bar-fill"
            style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Quiz Instructions - Show when needed */}
      {shouldShowInstruction() && (
        <QuizInstructions instructionText={getInstructionText()} />
      )}

      {/* Question Content */}
      <div className="question-content-wrapper">
        {isReadingComprehensionQuestion() && passage ? (
          /* English Language Reading Comprehension Layout - Only for questions 41-50 */
          <div className="reading-comprehension-layout">
            <div className="passage-section">
              <div className="passage-card">
                <h3 className="passage-title">Reading Passage</h3>
                <div className="passage-text">
                  <MathText text={passage.question_text} />
                </div>
              </div>
            </div>

            <div className="question-section">
              <div className="question-card">
                <div className="question-header-details">
                  <div className="question-number-badge">
                    {currentQuestion.question_number}
                  </div>
                  <h3 className="question-type-title">
                    Question {currentQuestion.question_number}
                  </h3>
                </div>

                <div className="question-text-box">
                  <span className="question-text-content">
                    <MathText text={currentQuestion.question_text} />
                  </span>
                  {currentSection === 'theory' && currentQuestion.mark && (
                    <span className="question-marks">
                      [{currentQuestion.mark} mark{currentQuestion.mark !== 1 ? 's' : ''}]
                    </span>
                  )}
                </div>

                <div className="mcq-options-container">
                  {(() => {
                    let optionsObj;
                    try {
                      optionsObj = typeof currentQuestion.options === 'string'
                        ? JSON.parse(currentQuestion.options)
                        : currentQuestion.options;
                    } catch (e) {
                      console.error('Error parsing options:', e);
                      return <div className="error-message-inline">Error loading answer options</div>;
                    }

                    if (Array.isArray(optionsObj)) {
                      return optionsObj.map((option, index) => {
                        const key = option.key || String.fromCharCode(65 + index);
                        const value = option.value || option.text || option;
                        return (
                          <label
                            key={key}
                            className={`mcq-option-label ${answers[currentQuestion.id] === key ? 'selected' : ''}`}
                          >
                            <input
                              type="radio"
                              name={`question-${currentQuestion.id}`}
                              value={key}
                              checked={answers[currentQuestion.id] === key}
                              onChange={() => handleAnswerSelect(currentQuestion.id, key)}
                              className="mcq-radio-input"
                            />
                            <span className="mcq-option-text">
                              <strong>{key}.</strong> <MathText text={typeof value === 'object' ? JSON.stringify(value) : value} />
                            </span>
                          </label>
                        );
                      });
                    } else if (optionsObj && typeof optionsObj === 'object') {
                      return Object.entries(optionsObj).map(([key, value]) => (
                        <label
                          key={key}
                          className={`mcq-option-label ${answers[currentQuestion.id] === key ? 'selected' : ''}`}
                        >
                          <input
                            type="radio"
                            name={`question-${currentQuestion.id}`}
                            value={key}
                            checked={answers[currentQuestion.id] === key}
                            onChange={() => handleAnswerSelect(currentQuestion.id, key)}
                            className="mcq-radio-input"
                          />
                          <span className="mcq-option-text">
                            <strong>{key}.</strong> <MathText text={value} />
                          </span>
                        </label>
                      ));
                    } else {
                      return <div className="error-message-inline">No options available</div>;
                    }
                  })()}
                </div>

                {/* Navigation Buttons */}
                <div className="navigation-buttons">
                  <button
                    onClick={handlePrevious}
                    disabled={currentQuestionIndex === 0}
                    className={`nav-button previous ${currentQuestionIndex === 0 ? 'disabled' : ''}`}
                  >
                    <HiArrowLeft className="button-icon" /> Previous
                  </button>

                  <div className="answer-status">
                    {answers[currentQuestion.id] && (
                      <span className="answered-status"><HiCheckCircle className="inline-icon" /> Answered</span>
                    )}
                  </div>

                  <button
                    onClick={handleNext}
                    className="nav-button next"
                  >
                    {currentQuestionIndex === questions.length - 1
                      ? (currentSection === 'mcq' ? <>Start Theory Section <HiArrowRight className="button-icon" /></> : <>Finish Exam <HiCheckCircle className="button-icon" /></>)
                      : <>Next Question <HiArrowRight className="button-icon" /></>
                    }
                  </button>
                </div>
              </div>

              {/* Question Navigator for Reading Comprehension */}
              <div className="question-navigator-card">
                <h4 className="navigator-title">Questions 41-50</h4>
                <div className="navigator-grid">
                  {questions
                    .filter(q => q.question_number >= 41 && q.question_number <= 50)
                    .map((question, index) => {
                      const actualIndex = questions.findIndex(q => q.id === question.id);
                      return (
                        <button
                          key={question.id}
                          onClick={() => setCurrentQuestionIndex(actualIndex)}
                          className={`navigator-button 
                            ${actualIndex === currentQuestionIndex ? 'current' : ''}
                            ${answers[question.id] ? 'answered' : 'unanswered'}`
                          }
                        >
                          {question.question_number}
                        </button>
                      );
                    })}
                </div>
                <div className="navigator-legend">
                  <div className="legend-item">
                    <div className="legend-color current"></div>
                    Current
                  </div>
                  <div className="legend-item">
                    <div className="legend-color answered"></div>
                    Answered
                  </div>
                  <div className="legend-item">
                    <div className="legend-color unanswered"></div>
                    Unanswered
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Regular Question Layout - For all other questions including English Language 1-40 */
          <div className="regular-question-layout">
            <div className="question-card">
              <div className="question-header-details">
                <div className="question-number-badge">
                  {currentQuestion.question_number || currentQuestionIndex + 1}
                </div>
                <h3 className="question-type-title">
                  {currentSection === 'mcq' ? 'Multiple Choice Question' : 'Theory Question'}
                </h3>
              </div>

              <div className="question-text-box">
                <span
                  className="question-text-content"
                  dangerouslySetInnerHTML={{ __html: currentQuestion.question_text }}
                />
                {currentSection === 'theory' && currentQuestion.mark && (
                  <span className="question-marks">
                    [{currentQuestion.mark} mark{currentQuestion.mark !== 1 ? 's' : ''}]
                  </span>
                )}
              </div>

              {currentSection === 'mcq' && currentQuestion.options ? (
                <div className="mcq-options-container">
                  {(() => {
                    let optionsObj;
                    try {
                      optionsObj = typeof currentQuestion.options === 'string'
                        ? JSON.parse(currentQuestion.options)
                        : currentQuestion.options;
                    } catch (e) {
                      console.error('Error parsing options:', e);
                      return <div className="error-message-inline">Error loading answer options</div>;
                    }

                    if (Array.isArray(optionsObj)) {
                      return optionsObj.map((option, index) => {
                        const key = option.key || String.fromCharCode(65 + index);
                        const value = option.value || option.text || option;
                        return (
                          <label
                            key={key}
                            className={`mcq-option-label ${answers[currentQuestion.id] === key ? 'selected' : ''}`}
                          >
                            <input
                              type="radio"
                              name={`question-${currentQuestion.id}`}
                              value={key}
                              checked={answers[currentQuestion.id] === key}
                              onChange={() => handleAnswerSelect(currentQuestion.id, key)}
                              className="mcq-radio-input"
                            />
                            <span className="mcq-option-text">
                              <strong>{key}.</strong> {typeof value === 'object' ? JSON.stringify(value) : value}
                            </span>
                          </label>
                        );
                      });
                    } else if (optionsObj && typeof optionsObj === 'object') {
                      return Object.entries(optionsObj).map(([key, value]) => (
                        <label
                          key={key}
                          className={`mcq-option-label ${answers[currentQuestion.id] === key ? 'selected' : ''}`}
                        >
                          <input
                            type="radio"
                            name={`question-${currentQuestion.id}`}
                            value={key}
                            checked={answers[currentQuestion.id] === key}
                            onChange={() => handleAnswerSelect(currentQuestion.id, key)}
                            className="mcq-radio-input"
                          />
                          <span className="mcq-option-text">
                            <strong>{key}.</strong> {value}
                          </span>
                        </label>
                      ));
                    } else {
                      return <div className="error-message-inline">No options available</div>;
                    }
                  })()}
                </div>
              ) : (
                <div className="theory-answer-container">
                  <textarea
                    value={answers[currentQuestion.id] || ''}
                    onChange={(e) => handleAnswerSelect(currentQuestion.id, e.target.value)}
                    placeholder="Write your detailed answer here..."
                    className="theory-textarea"
                  />
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="navigation-buttons">
                <button
                  onClick={handlePrevious}
                  disabled={currentQuestionIndex === 0}
                  className={`nav-button previous ${currentQuestionIndex === 0 ? 'disabled' : ''}`}
                >
                  <HiArrowLeft className="button-icon" /> Previous
                </button>

                <div className="answer-status">
                  {currentSection === 'mcq' && answers[currentQuestion.id] && (
                    <span className="answered-status"><HiCheckCircle className="inline-icon" /> Answered</span>
                  )}
                  {currentSection === 'theory' && answers[currentQuestion.id] && answers[currentQuestion.id].trim() && (
                    <span className="answered-status"><HiCheckCircle className="inline-icon" /> Answer provided</span>
                  )}
                </div>

                <button
                  onClick={handleNext}
                  className="nav-button next"
                >
                  {currentQuestionIndex === questions.length - 1
                    ? (currentSection === 'mcq' ? <>Start Theory Section <HiArrowRight className="button-icon" /></> : <>Finish Exam <HiCheckCircle className="button-icon" /></>)
                    : <>Next Question <HiArrowRight className="button-icon" /></>
                  }
                </button>
              </div>
            </div>

            {/* Question Navigator - Only show for regular layout */}
            <div className="question-navigator-card">
              <h4 className="navigator-title">Question Navigator</h4>
              <div className="navigator-grid">
                {questions.map((question, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentQuestionIndex(index)}
                    className={`navigator-button 
                      ${index === currentQuestionIndex ? 'current' : ''}
                      ${answers[question.id] ? 'answered' : 'unanswered'}`}
                  >
                    {question.question_number || index + 1}
                  </button>
                ))}
              </div>
              <div className="navigator-legend">
                <div className="legend-item">
                  <div className="legend-color current"></div>
                  Current
                </div>
                <div className="legend-item">
                  <div className="legend-color answered"></div>
                  Answered
                </div>
                <div className="legend-item">
                  <div className="legend-color unanswered"></div>
                  Unanswered
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};