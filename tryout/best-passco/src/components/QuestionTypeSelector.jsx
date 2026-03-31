import React, { useState } from 'react';
import { HiCheck, HiPencilAlt, HiArrowLeft, HiBookOpen } from 'react-icons/hi';
import { getSubjectIcon } from '../utils/subjectIcons';
import '../styles/QuestionTypeSelector.css';

export default function QuestionTypeSelector({ subject, year, onBackToYear, onTypeSelect }) {
  const [selectedType, setSelectedType] = useState('');

  const questionTypes = [
    {
      type: 'mcq',
      title: 'Multiple Choice Questions',
      icon: <HiCheck />,
      description: 'Practice with MCQ format questions',
      color: 'mcq-type'
    },
    {
      type: 'theory',
      title: 'Theory Questions',
      icon: <HiPencilAlt />,
      description: 'Practice with essay format questions (Lumi Pro Only)',
      color: 'theory-type'
    }
  ];

  const handleTypeSelect = (type) => {
    setSelectedType(type);
  };

  const handleStartPractice = () => {
    if (selectedType) {
      if (selectedType === 'theory') {
        const userData = JSON.parse(sessionStorage.getItem('examPrepUserData') || '{}');
        const isPro = ['Lumi Pro', 'Lumi for Schools', 'pro'].includes(userData.subscription || '');
        if (!isPro) {
          if (window.confirm('Theory practice and AI grading are only available on Lumi Pro. Would you like to upgrade to unlock this feature?')) {
            window.location.href = '/pricing';
          }
          return;
        }
      }
      if (onTypeSelect) onTypeSelect(selectedType);
    } else {
      alert('Please select a question type first');
    }
  };

  const handleBackClick = () => {
    if (onBackToYear) {
      onBackToYear();
    }
  };

  return (
    <div className="question-type-container">
      {/* Breadcrumb */}
      <div className="breadcrumb">
        <button className="back-button" onClick={handleBackClick}>
          <HiArrowLeft className="button-icon" /> Back to Year Selection
        </button>
      </div>

      {/* Main Card */}
      <div className="question-type-card">
        <div className="question-type-header">
          <div className={`icon-container ${subject?.color || 'default'}`}>
            <span className="practice-icon">
              {(() => {
                const Icon = getSubjectIcon(subject?.name);
                return <Icon />;
              })()}
            </span>
          </div>
          <h2 className="question-type-title">
            {subject?.name || 'Subject'} - {year}
          </h2>
          <p className="question-type-subtitle">Choose Question Type</p>
        </div>

        <div className="type-options-container">
          {questionTypes.map((typeOption) => (
            <div
              key={typeOption.type}
              className={`type-option ${selectedType === typeOption.type ? 'selected' : ''}`}
              onClick={() => handleTypeSelect(typeOption.type)}
            >
              <div className={`type-icon-container ${typeOption.color}`}>
                <span className="type-icon">{typeOption.icon}</span>
              </div>
              <div className="type-content">
                <h3 className="type-title">{typeOption.title}</h3>
                <p className="type-description">{typeOption.description}</p>
              </div>
              <div className="type-selector">
                <div className={`radio-button ${selectedType === typeOption.type ? 'selected' : ''}`}>
                  {selectedType === typeOption.type && <div className="radio-inner"></div>}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Start Button */}
        <button
          className={`start-button ${selectedType ? 'enabled' : 'disabled'}`}
          onClick={handleStartPractice}
        >
          Start {selectedType === 'mcq' ? 'MCQ' : selectedType === 'theory' ? 'Theory' : ''} Practice
        </button>
      </div>
    </div>
  );
}