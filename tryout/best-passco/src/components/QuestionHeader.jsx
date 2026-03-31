import React from 'react';
import { HiArrowLeft } from 'react-icons/hi';

export default function QuestionHeader({
  onBackClick,
  subject,
  year,
  currentQuestionIndex,
  totalQuestions,
  progress
}) {
  return (
    <>
      {/* Header */}
      <div className="practice-header">
        <button className="back-button" onClick={onBackClick}>
          <HiArrowLeft className="button-icon" /> Back
        </button>
        <div className="header-info">
          <h1 className="subject-title">{subject.name}</h1>
          <p className="practice-subtitle">{year} Past Questions</p>
        </div>
      </div>

      {/* Progress */}
      <div className="progress-container">
        <div className="progress-info">
          <span>Question {currentQuestionIndex + 1} of {totalQuestions}</span>
          <span>{Math.round(progress)}% Complete</span>
        </div>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>
    </>
  );
}