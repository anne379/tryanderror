import React, { useState } from 'react';
import { HiPencil, HiPlus, HiCheck } from 'react-icons/hi';
import MathInput from './MathInput';
import MathText from './MathText';
import '../styles/TheoryAnswerInput.css';

export default function TheoryAnswerInput({ value, onChange, placeholder = "Type your answer here..." }) {
    const [activeTab, setActiveTab] = useState('text');
    const [textAnswer, setTextAnswer] = useState('');
    const [mathExpressions, setMathExpressions] = useState([]);
    const [currentMath, setCurrentMath] = useState('');

    // Parse existing value if it contains both text and math
    React.useEffect(() => {
        if (value && typeof value === 'string') {
            setTextAnswer(value);
        }
    }, []);

    const handleTextChange = (e) => {
        const newText = e.target.value;
        setTextAnswer(newText);
        onChange(newText);
    };

    const insertMath = () => {
        if (currentMath.trim()) {
            // Insert math expression into text at cursor position
            const newText = textAnswer + ` $${currentMath}$ `;
            setTextAnswer(newText);
            onChange(newText);
            setCurrentMath('');
            setActiveTab('text');
        }
    };

    return (
        <div className="theory-answer-input">
            <div className="answer-tabs">
                <button
                    className={`tab-btn ${activeTab === 'text' ? 'active' : ''}`}
                    onClick={() => setActiveTab('text')}
                >
                    <HiPencil className="tab-icon" /> Text Answer
                </button>
                <button
                    className={`tab-btn ${activeTab === 'math' ? 'active' : ''}`}
                    onClick={() => setActiveTab('math')}
                >
                    <HiPlus className="tab-icon" /> Add Math
                </button>
            </div>

            <div className="answer-content">
                {activeTab === 'text' ? (
                    <div className="text-answer-section">
                        <textarea
                            className="theory-textarea"
                            placeholder={placeholder}
                            value={textAnswer}
                            onChange={handleTextChange}
                            rows={15}
                        />
                        {textAnswer && textAnswer.includes('$') && (
                            <div className="math-preview-section">
                                <h4>Preview (Math Rendered):</h4>
                                <div className="math-preview-content">
                                    <MathText text={textAnswer} />
                                </div>
                            </div>
                        )}
                    </div>
                ) : (
                    <div className="math-input-section">
                        <p className="math-hint">
                            Create your math expression below, then click "Insert into Answer" to add it to your text.
                        </p>
                        <MathInput
                            value={currentMath}
                            onChange={setCurrentMath}
                            placeholder="Enter math expression..."
                        />
                        <button
                            className="insert-math-btn"
                            onClick={insertMath}
                            disabled={!currentMath.trim()}
                        >
                            <HiCheck className="button-icon" /> Insert into Answer
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
