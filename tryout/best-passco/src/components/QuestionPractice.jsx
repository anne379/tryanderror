import React, { useState, useEffect } from 'react';
import ComprehensionLayout from './ComprehensionLayout';
import InstructionScreen from './InstructionScreen';
import QuestionHeader from './QuestionHeader';
import RegularQuestionCard from './RegularQuestionCard';
import TheoryQuestionCard from './TheoryQuestionCard';
import EnglishTheoryLayout from './EnglishTheoryLayout';
import BusinessManagementTheoryLayout from './BusinessManagementTheoryLayout';
import GenericTheoryLayout from './GenericTheoryLayout';
import ResultsScreen from './ResultsScreen';
import TheoryResultsScreen from './TheoryResultsScreen';
import '../styles/Base.css';
import '../styles/Questions.css';
import { sortQuestionNumbers } from '../utils/questionSort';
import '../styles/Layouts.css';
import { HiExclamation, HiBookOpen, HiSave, HiArrowLeft, HiFlag, HiOutlineFlag } from 'react-icons/hi';



const QuizInstructions = ({ instructionText }) => {
  return (
    <div className="quiz-instructions-container">
      <h2 className="quiz-instructions-title">Instructions</h2>
      <div className="quiz-instructions-content">
        <p className="quiz-instructions-text">
          {instructionText}
        </p>
      </div>
    </div>
  );
};

// Updated Question Navigation Component matching Mock Exam style
const QuestionNavigation = ({ questions, currentQuestionIndex, selectedAnswers, flaggedQuestions, onQuestionSelect, questionType }) => {
  // Only show for MCQ questions, not theory
  if (questionType === 'theory') return null;

  return (
    <div className="question-content-wrapper">
      <div className="question-navigator-card">
        <h4 className="navigator-title">Question Navigator</h4>
        <div className="navigator-grid">
          {questions.map((question, index) => {
            const isAnswered = selectedAnswers[question.id];
            const isCurrent = index === currentQuestionIndex;
            const isFlagged = flaggedQuestions.has(question.id);

            return (
              <button
                key={question.id}
                className={`navigator-button ${isCurrent ? 'current' : isAnswered ? 'answered' : 'unanswered'}${isFlagged ? ' flagged' : ''
                  }`}
                onClick={() => onQuestionSelect(index)}
                title={`Question ${question.question_number || index + 1}${isAnswered ? ' (Answered)' : ' (Not answered)'}${isFlagged ? ' - Flagged' : ''}`}
              >
                {question.question_number || index + 1}
                {isFlagged && <HiFlag className="flag-indicator" />}
              </button>
            );
          })}
        </div>
        <div className="navigator-legend">
          <div className="legend-item">
            <div className="legend-color current"></div>
            <span>Current</span>
          </div>
          <div className="legend-item">
            <div className="legend-color answered"></div>
            <span>Answered</span>
          </div>
          <div className="legend-item">
            <div className="legend-color unanswered"></div>
            <span>Unanswered</span>
          </div>
          <div className="legend-item">
            <HiFlag className="legend-flag-icon" />
            <span>Flagged</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function QuestionPractice({ subject, mode, value, questionType, onBackToTypeSelect }) {
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showInstructionForCurrentQuestion, setShowInstructionForCurrentQuestion] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);
  const [progressSaved, setProgressSaved] = useState(false);
  const [flaggedQuestions, setFlaggedQuestions] = useState(new Set());

  // Generate a unique key for this practice session
  const sessionKey = `practice_${subject.name}_${mode}_${value}_${questionType}`;

  // Save state to localStorage
  const saveStateToStorage = (answers, questionIndex, finished, flagged = flaggedQuestions) => {
    const stateData = {
      selectedAnswers: answers,
      currentQuestionIndex: questionIndex,
      quizFinished: finished,
      flaggedQuestions: Array.from(flagged),
      timestamp: Date.now()
    };
    localStorage.setItem(sessionKey, JSON.stringify(stateData));
    setProgressSaved(true);
    // Hide the saved indicator after 2 seconds
    setTimeout(() => setProgressSaved(false), 2000);
  };

  // Load state from localStorage
  const loadStateFromStorage = () => {
    try {
      const savedState = localStorage.getItem(sessionKey);
      if (savedState) {
        const stateData = JSON.parse(savedState);
        // Check if the saved state is recent (within 24 hours)
        const isRecent = Date.now() - stateData.timestamp < 24 * 60 * 60 * 1000;
        if (isRecent) {
          return stateData;
        } else {
          // Clear old data
          localStorage.removeItem(sessionKey);
        }
      }
    } catch (error) {
      console.error('Error loading state from localStorage:', error);
    }
    return null;
  };

  // Toggle flag for a question
  const handleToggleFlag = (questionId) => {
    setFlaggedQuestions(prev => {
      const newFlagged = new Set(prev);
      if (newFlagged.has(questionId)) {
        newFlagged.delete(questionId);
      } else {
        newFlagged.add(questionId);
      }
      // Save to localStorage immediately
      saveStateToStorage(selectedAnswers, currentQuestionIndex, quizFinished, newFlagged);
      return newFlagged;
    });
  };

  // Fetch questions when component mounts
  useEffect(() => {
    fetchQuestions();
  }, [subject, mode, value, questionType]);

  // Check if we should show instruction when currentQuestionIndex changes
  useEffect(() => {
    if (questions.length > 0 && !quizFinished) {
      const currentQuestion = questions[currentQuestionIndex];
      const shouldShow = shouldShowInstructionScreen(currentQuestion?.question_number);
      setShowInstructionForCurrentQuestion(shouldShow);
    }
  }, [currentQuestionIndex, questions, subject.name, quizFinished]);

  // Save state whenever answers change (with debounce to avoid excessive saves)
  useEffect(() => {
    if (questions.length > 0) {
      // Debounce the save to avoid showing notification on every keystroke
      const timeoutId = setTimeout(() => {
        saveStateToStorage(selectedAnswers, currentQuestionIndex, quizFinished);
      }, 1000); // Wait 1 second after user stops typing

      // Cleanup function to cancel the timeout if user keeps typing
      return () => clearTimeout(timeoutId);
    }
  }, [selectedAnswers, currentQuestionIndex, quizFinished, questions.length, sessionKey]);

  const fetchQuestions = async () => {
    try {
      setLoading(true);
      setError(null);

      const examType = 'WASSCE';
      const queryString = mode === 'year'
        ? `year=${value}&examType=${examType}&subject=${subject.name}&type=${questionType}`
        : `topic=${encodeURIComponent(value)}&examType=${examType}&subject=${subject.name}&type=${questionType}`;

      const response = await fetch(
        `${import.meta.env.VITE_API_BASE_URL || 'http://localhost:5001'}/api/questions?${queryString}`
      );

      if (!response.ok) {
        throw new Error('Failed to fetch questions');
      }

      const data = await response.json();
      console.log('Fetched questions:', data); // Debug log

      // For English theory questions, keep all data including passages
      // For other subjects/types, filter out passages (items with null question_number)
      if (subject.name.toLowerCase() === 'english language' && questionType === 'theory') {
        // Keep all data including Comprehension-Passage and Summary-Passage
        setQuestions(data);
      } else if (subject.name.toLowerCase() === 'business management' && questionType === 'theory') {
        // Keep case study but sort the actual questions
        const caseStudy = data.filter(q => q.question_number === 'CASE STUDY');
        const actualQuestions = data.filter(q => q.question_number && q.question_number !== 'CASE STUDY');
        const sortedQuestions = sortQuestionNumbers(actualQuestions);
        setQuestions([...caseStudy, ...sortedQuestions]);
      } else {
        // Filter out passage items for other subjects and sort
        const actualQuestions = data.filter(q => q.question_number !== null);
        const sortedQuestions = sortQuestionNumbers(actualQuestions);
        setQuestions(sortedQuestions);
      }

      // Check if we have any actual questions (not just passages)
      const questionCount = data.filter(q => q.question_number !== null).length;

      if (questionCount === 0) {
        setError(`No ${questionType} questions found for ${subject.name} - ${value}`);
      } else {
        // Restore state after questions are loaded
        const savedState = loadStateFromStorage();
        if (savedState) {
          setSelectedAnswers(savedState.selectedAnswers || {});
          setCurrentQuestionIndex(savedState.currentQuestionIndex || 0);
          setQuizFinished(savedState.quizFinished || false);
          setFlaggedQuestions(new Set(savedState.flaggedQuestions || []));
          console.log('Restored state:', savedState);
        }
      }
    } catch (err) {
      setError(err.message);
      console.error('Error fetching questions:', err);
    } finally {
      setLoading(false);
    }
  };

  // Function to get image path for a question
  const getQuestionImagePath = (questionNumber) => {
    if (!questionNumber) return null;
    let qYear = value;
    if (questions.length > 0) {
      const q = questions.find(q => q.question_number === questionNumber);
      if (q && q.year) qYear = q.year;
    }
    return `https://pub-86c21fc770d340cc9a7eaab21ff875fc.r2.dev/images/${qYear}/${subject.name}/${questionType}/question_${questionNumber}.png`;
  };

  // Function to get image path for an option
  const getOptionImagePath = (questionNumber, optionKey) => {
    if (!questionNumber || !optionKey) return null;
    let qYear = value;
    if (questions.length > 0) {
      const q = questions.find(q => q.question_number === questionNumber);
      if (q && q.year) qYear = q.year;
    }
    return `https://pub-86c21fc770d340cc9a7eaab21ff875fc.r2.dev/images/${qYear}/${subject.name}/${questionType}/question_${questionNumber}_${optionKey.toUpperCase()}.png`;
  };

  // Function to check if image exists (we'll use onError to handle missing images)
  const handleImageError = (e) => {
    e.target.style.display = 'none';
  };

  const handleImageLoad = (e) => {
    e.target.style.display = 'block';
  };

  // Check if an option value looks like it should be an image (simple heuristic)
  const isOptionImageBased = (optionValue) => {
    return optionValue && (
      optionValue.length < 3 ||
      optionValue.toLowerCase().includes('image') ||
      optionValue.toLowerCase().includes('diagram') ||
      /^[A-D]$/.test(optionValue.trim()) // Just a single letter
    );
  };

  const handleAnswerSelect = (questionId, selectedOption) => {
    setSelectedAnswers(prev => ({
      ...prev,
      [questionId]: selectedOption
    }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      // This is the last question, finish the quiz
      handleFinishQuiz();
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  // New handler for question navigation
  const handleQuestionSelect = (index) => {
    if (index >= 0 && index < questions.length) {
      setCurrentQuestionIndex(index);
    }
  };

  // New handler for when quiz is finished
  const handleFinishQuiz = () => {
    setQuizFinished(true);
  };

  // Handler to retake the quiz
  const handleRetakeQuiz = () => {
    setQuizFinished(false);
    setCurrentQuestionIndex(0);
    setSelectedAnswers({});
    setFlaggedQuestions(new Set());
    setShowInstructionForCurrentQuestion(false);
    // Clear saved state from localStorage
    localStorage.removeItem(sessionKey);
    // Optionally refetch questions for a fresh start
    // fetchQuestions();
  };

  // New handler for instruction screen - just hides the instruction without changing index
  const handleStartSection = () => {
    setShowInstructionForCurrentQuestion(false);
  };

  const handleBackClick = () => {
    if (onBackToTypeSelect) {
      onBackToTypeSelect();
    }
  };

  // Get instruction data based on question number for English Language
  const getInstructionForQuestion = (questionNumber) => {
    if (!questionNumber || subject.name.toLowerCase() !== 'english language') {
      return null;
    }

    if (questionNumber >= 1 && questionNumber <= 10) {
      return {
        text: "In each of the following sentences there is a word underlined and one gap. From the list of the words lettered A to D choose the word that is most nearly opposite in meaning to the underlined word and that will at the same time correctly fill the gap in the sentence.",
        range: "Questions 1 - 10"
      };
    } else if (questionNumber >= 11 && questionNumber <= 20) {
      return {
        text: "From the words lettered A to D, choose the one that best completes each of the following sentences.",
        range: "Questions 11 - 20"
      };
    } else if (questionNumber >= 21 && questionNumber <= 30) {
      return {
        text: "Choose from the alternatives lettered A to D the one which is nearest in meaning to the underlined word or expression in each sentence.",
        range: "Questions 21 - 30"
      };
    } else if (questionNumber >= 31 && questionNumber <= 40) {
      return {
        text: "After each of the following sentences a list of possible interpretations of all the parts of the sentence is given. Choose the interpretation you consider most appropriate.",
        range: "Questions 31 - 40"
      };
    } else if (questionNumber >= 41 && questionNumber <= 50) {
      return {
        text: "In the following passage the numbered gaps indicate missing words. Against each number in the list below the passage, four choices are offered in columns lettered A to D. For each numbered gap, choose from the options provided for that number the word that most suitable to fill the gap.",
        range: "Questions 41 - 50"
      };
    }
    return null;
  };

  // Check if we should show instruction screen (first question of each section)
  const shouldShowInstructionScreen = (questionNumber) => {
    if (!questionNumber || subject.name.toLowerCase() !== 'english language') {
      return false;
    }
    return questionNumber === 1 || questionNumber === 11 || questionNumber === 21 ||
      questionNumber === 31 || questionNumber === 41;
  };

  // Helper function to get instruction text for English Language questions
  const getInstructionText = () => {
    if (subject.name.toLowerCase() !== 'english language' || questionType !== 'mcq' || !questions.length) {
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
    if (subject.name.toLowerCase() !== 'english language' || questionType !== 'mcq' || !questions.length) {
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

  // Show results screen when quiz is finished
  if (quizFinished) {
    // Use different results screen based on question type
    if (questionType === 'theory') {
      return (
        <TheoryResultsScreen
          questions={questions}
          selectedAnswers={selectedAnswers}
          subject={subject}
          year={mode === 'year' ? value : undefined}
          questionType={questionType}
          onRetakeQuiz={handleRetakeQuiz}
          onBackToTypeSelect={onBackToTypeSelect}
          getQuestionImagePath={getQuestionImagePath}
          handleImageError={handleImageError}
          handleImageLoad={handleImageLoad}
        />
      );
    } else {
      return (
        <ResultsScreen
          questions={questions}
          selectedAnswers={selectedAnswers}
          subject={subject}
          year={mode === 'year' ? value : undefined}
          questionType={questionType}
          onRetakeQuiz={handleRetakeQuiz}
          onBackToTypeSelect={onBackToTypeSelect}
          getQuestionImagePath={getQuestionImagePath}
          getOptionImagePath={getOptionImagePath}
          handleImageError={handleImageError}
          handleImageLoad={handleImageLoad}
        />
      );
    }
  }

  if (loading) {
    return (
      <div className="question-practice-container">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading questions...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="question-practice-container">
        <div className="breadcrumb">
          <button className="back-button" onClick={handleBackClick}>
            <HiArrowLeft className="button-icon" /> Back
          </button>
        </div>
        <div className="error-container">
          <div className="error-icon"><HiExclamation /></div>
          <h3>Error Loading Questions</h3>
          <p>{error}</p>
          <button className="retry-button" onClick={fetchQuestions}>
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="question-practice-container">
        <div className="breadcrumb">
          <button className="back-button" onClick={handleBackClick}>
            <HiArrowLeft className="button-icon" /> Back
          </button>
        </div>
        <div className="no-questions-container">
          <div className="no-questions-icon"><HiBookOpen /></div>
          <h3>No Questions Available</h3>
          <p>No {questionType} questions found for {subject.name} - {value}</p>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];

  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  // Check if current question is in comprehension section (questions 41-50) AND it's English Language
  const isComprehensionSection = currentQuestion &&
    currentQuestion.question_number >= 41 &&
    currentQuestion.question_number <= 50 &&
    subject.name.toLowerCase() === 'english language';

  const currentInstructionData = getInstructionForQuestion(currentQuestion?.question_number);

  // Check if this is English Language MCQ to show instructions
  const shouldShowInstructions =
    questionType === 'mcq' &&
    subject.name.toLowerCase() === 'english language';

  // For Business Management theory, exclude case study from total count
  const totalQuestionsCount = (subject.name.toLowerCase() === 'business management' && questionType === 'theory')
    ? questions.filter(q => q.question_number && q.question_number !== 'CASE STUDY').length
    : questions.length;

  return (
    <div className="question-practice-container">
      {/* Header */}
      <QuestionHeader
        onBackClick={handleBackClick}
        subject={subject}
        year={mode === 'year' ? value : value}
        currentQuestionIndex={currentQuestionIndex}
        totalQuestions={totalQuestionsCount}
        progress={progress}
      />

      {/* Progress Saved Indicator */}
      {progressSaved && (
        <div className="progress-saved-indicator">
          <span><HiSave className="inline-icon" /> Progress saved automatically</span>
        </div>
      )}

      {/* Question Navigation - Show for MCQ only and not during instruction screens */}
      {!showInstructionForCurrentQuestion && (
        <QuestionNavigation
          questions={questions}
          currentQuestionIndex={currentQuestionIndex}
          selectedAnswers={selectedAnswers}
          flaggedQuestions={flaggedQuestions}
          onQuestionSelect={handleQuestionSelect}
          questionType={questionType}
        />
      )}

      {/* Show Instruction Screen for first question of each section */}
      {showInstructionForCurrentQuestion && currentInstructionData ? (
        <InstructionScreen
          instructionData={currentInstructionData}
          onStartSection={handleStartSection}
        />
      ) : (
        <>
          {/* Quiz Instructions - Show when needed for individual questions */}
          {shouldShowInstruction() && (
            <QuizInstructions instructionText={getInstructionText()} />
          )}

          {/* Theory Question Card */}
          {questionType === 'theory' ? (
            // Check if this is English Language theory - use special layout
            subject.name.toLowerCase() === 'english language' ? (
              <EnglishTheoryLayout
                currentQuestion={currentQuestion}
                selectedAnswers={selectedAnswers}
                handleAnswerSelect={handleAnswerSelect}
                currentQuestionIndex={currentQuestionIndex}
                questions={questions}
                handlePrevious={handlePrevious}
                handleNext={handleNext}
                setCurrentQuestionIndex={setCurrentQuestionIndex}
                getQuestionImagePath={getQuestionImagePath}
                handleImageError={handleImageError}
                handleImageLoad={handleImageLoad}
                year={mode === 'year' ? value : undefined}
                flaggedQuestions={flaggedQuestions}
                onToggleFlag={handleToggleFlag}
              />
            ) : (
              // Use GenericTheoryLayout for all other subjects (including Business Management)
              <GenericTheoryLayout
                currentQuestion={currentQuestion}
                selectedAnswers={selectedAnswers}
                handleAnswerSelect={handleAnswerSelect}
                currentQuestionIndex={currentQuestionIndex}
                questions={questions}
                handlePrevious={handlePrevious}
                handleNext={handleNext}
                setCurrentQuestionIndex={setCurrentQuestionIndex}
                getQuestionImagePath={getQuestionImagePath}
                handleImageError={handleImageError}
                handleImageLoad={handleImageLoad}
                year={mode === 'year' ? value : undefined}
                subject={subject}
                flaggedQuestions={flaggedQuestions}
                onToggleFlag={handleToggleFlag}
              />
            )
          ) : (
            <>
              {/* Question Card - Comprehension Layout (Only for English Language questions 41-50) */}
              {isComprehensionSection ? (
                <ComprehensionLayout
                  currentQuestion={currentQuestion}
                  questionType={questionType}
                  selectedAnswers={selectedAnswers}
                  handleAnswerSelect={handleAnswerSelect}
                  currentQuestionIndex={currentQuestionIndex}
                  questions={questions}
                  handlePrevious={handlePrevious}
                  handleNext={handleNext}
                  year={mode === 'year' ? value : undefined}
                  subject={subject}
                  getQuestionImagePath={getQuestionImagePath}
                  getOptionImagePath={getOptionImagePath}
                  handleImageError={handleImageError}
                  handleImageLoad={handleImageLoad}
                  isOptionImageBased={isOptionImageBased}
                  flaggedQuestions={flaggedQuestions}
                  onToggleFlag={handleToggleFlag}
                />
              ) : (
                /* Regular Question Card - Single Layout (All other questions and subjects) */
                <RegularQuestionCard
                  currentQuestion={currentQuestion}
                  questionType={questionType}
                  selectedAnswers={selectedAnswers}
                  handleAnswerSelect={handleAnswerSelect}
                  currentQuestionIndex={currentQuestionIndex}
                  questions={questions}
                  handlePrevious={handlePrevious}
                  handleNext={handleNext}
                  getQuestionImagePath={getQuestionImagePath}
                  getOptionImagePath={getOptionImagePath}
                  handleImageError={handleImageError}
                  handleImageLoad={handleImageLoad}
                  flaggedQuestions={flaggedQuestions}
                  onToggleFlag={handleToggleFlag}
                />
              )}
            </>
          )}
        </>
      )}
    </div>
  );
}