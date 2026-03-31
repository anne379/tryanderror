import React, { useState, useEffect } from 'react';
import { HiArrowLeft, HiBookOpen, HiChevronDown } from 'react-icons/hi';
import { useNavigate } from 'react-router-dom';
import QuestionTypeSelector from './QuestionTypeSelector';
import { getSubjectIcon } from '../utils/subjectIcons';
import '../styles/YearDropDown.css';

export default function PracticeByYear({ subject, onBackToDashboard }) {
  const [selectedMode, setSelectedMode] = useState('year');
  const [selectedYear, setSelectedYear] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('');
  const [topics, setTopics] = useState([]);
  const [selectedType, setSelectedType] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [currentView, setCurrentView] = useState('mode');
  const navigate = useNavigate();

  useEffect(() => {
    if (selectedMode === 'topic' && topics.length === 0 && subject?.name) {
      fetch(`${import.meta.env.VITE_API_BASE_URL || 'http://localhost:5001'}/api/topics/${encodeURIComponent(subject.name)}`)
        .then(res => res.json())
        .then(data => {
          if (Array.isArray(data)) setTopics(data);
        })
        .catch(err => console.error('Failed to fetch topics:', err));
    }
  }, [selectedMode, subject]);


  const currentYear = new Date().getFullYear();
  const years = [];
  for (let year = currentYear; year >= 2015; year--) {
    years.push(year);
  }

  const handleYearSelect = (year) => {
    setSelectedYear(year);
    setIsDropdownOpen(false);
  };

  const handleTopicSelect = (topic) => {
    setSelectedTopic(topic);
    setIsDropdownOpen(false);
  };

  const handleStartPractice = () => {
    if (selectedMode === 'year' && !selectedYear) {
      alert('Please select a year first');
      return;
    }
    if (selectedMode === 'topic' && !selectedTopic) {
      alert('Please select a topic first');
      return;
    }
    console.log(`Moving to question type selection for ${subject?.name} - ${selectedMode === 'year' ? selectedYear : selectedTopic}`);
    setCurrentView('type');
  };

  const handleTypeSelect = (type) => {
    setSelectedType(type);
    const value = selectedMode === 'year' ? selectedYear : selectedTopic;
    console.log(`Starting ${subject?.name} ${type} practice for ${selectedMode}:`, value);

    const encodedSubjectName = encodeURIComponent(subject?.name || '');

    const { icon, ...serializableSubject } = subject;
    navigate(`/practice/${encodedSubjectName}/${selectedMode}/${encodeURIComponent(value)}/${type}`, {
      state: { subject: serializableSubject }
    });
  };

  const handleBackToYear = () => {
    setCurrentView('mode');
    setSelectedType('');
  };

  const handleBackClick = () => {
    if (currentView === 'mode') {
      if (onBackToDashboard) {
        onBackToDashboard();
      }
    } else if (currentView === 'type') {
      handleBackToYear();
    }
  };

  // Render different views based on current state
  if (currentView === 'type') {
    return (
      <QuestionTypeSelector
        subject={subject}
        mode={selectedMode}
        value={selectedMode === 'year' ? selectedYear : selectedTopic}
        onBackToYear={handleBackToYear}
        onTypeSelect={handleTypeSelect}
      />
    );
  }

  const selectedValue = selectedMode === 'year' ? selectedYear : selectedTopic;
  const listItems = selectedMode === 'year' ? years : topics;

  // Default year selection view
  return (
    <div className="practice-container">
      {/* Breadcrumb */}
      <div className="breadcrumb">
        <button className="back-button" onClick={handleBackClick}>
          <HiArrowLeft className="button-icon" /> Back to Dashboard
        </button>
      </div>

      {/* Main Card */}
      <div className="practice-card">
        <div className="practice-header">
          <div className={`icon-container ${subject?.color || 'default'}`}>
            <span className="practice-icon">
              {(() => {
                const Icon = getSubjectIcon(subject?.name);
                return <Icon />;
              })()}
            </span>
          </div>
          <h2 className="practice-title">
            {subject?.name || 'Subject'} Practice
          </h2>
        </div>

        <p className="practice-description">
          Select whether you want to practice by Year or by Topic.
        </p>

        {/* Mode Toggle */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginBottom: '20px' }}>
          <button
            className={`nav-tab ${selectedMode === 'year' ? 'active' : 'inactive'}`}
            onClick={() => { setSelectedMode('year'); setIsDropdownOpen(false); }}
            style={{ padding: '8px 16px', borderRadius: '8px', border: 'none', cursor: 'pointer', background: selectedMode === 'year' ? '#7C3AED' : '#e5e7eb', color: selectedMode === 'year' ? 'white' : '#4b5563', fontWeight: 'bold' }}
          >
            Study by Year
          </button>
          <button
            className={`nav-tab ${selectedMode === 'topic' ? 'active' : 'inactive'}`}
            onClick={() => { setSelectedMode('topic'); setIsDropdownOpen(false); }}
            style={{ padding: '8px 16px', borderRadius: '8px', border: 'none', cursor: 'pointer', background: selectedMode === 'topic' ? '#7C3AED' : '#e5e7eb', color: selectedMode === 'topic' ? 'white' : '#4b5563', fontWeight: 'bold' }}
          >
            Study by Topic
          </button>
        </div>

        {/* Dropdown */}
        <div className="dropdown-container">
          <div
            className={`dropdown ${isDropdownOpen ? 'dropdown-open' : ''}`}
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          >
            <span className="dropdown-text">
              {selectedValue || (selectedMode === 'year' ? 'Select Year' : 'Select Topic')}
            </span>
            <span className="dropdown-arrow" style={{ transform: isDropdownOpen ? 'rotate(180deg)' : 'rotate(0)' }}>
              <HiChevronDown />
            </span>
          </div>

          {isDropdownOpen && (
            <div className="dropdown-menu">
              {listItems.length > 0 ? listItems.map((item) => (
                <div
                  key={item}
                  className={`dropdown-item ${selectedValue === item ? 'dropdown-item-selected' : ''}`}
                  onClick={() => selectedMode === 'year' ? handleYearSelect(item) : handleTopicSelect(item)}
                  onMouseEnter={(e) => {
                    if (selectedValue !== item) e.target.style.backgroundColor = '#F3F4F6';
                  }}
                  onMouseLeave={(e) => {
                    if (selectedValue !== item) e.target.style.backgroundColor = 'white';
                  }}
                >
                  {item}
                </div>
              )) : (
                <div className="dropdown-item" style={{ color: '#6b7280' }}>
                  No {selectedMode}s available
                </div>
              )}
            </div>
          )}
        </div>

        {/* Start Button */}
        <button
          className={`start-button ${selectedValue ? 'enabled' : 'disabled'}`}
          onClick={handleStartPractice}
          onMouseEnter={(e) => {
            if (selectedValue) e.target.style.backgroundColor = '#7C3AED';
          }}
          onMouseLeave={(e) => {
            if (selectedValue) e.target.style.backgroundColor = '#8B5CF6';
          }}
        >
          Continue to Question Type
        </button>
      </div>
    </div>
  );
}