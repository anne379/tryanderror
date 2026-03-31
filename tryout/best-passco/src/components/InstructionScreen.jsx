import React from 'react';
import { HiClipboardList, HiArrowRight } from 'react-icons/hi';

export default function InstructionScreen({ instructionData, onStartSection }) {
  return (
    <div className="instruction-screen">
      <div className="instruction-card">
        <div className="instruction-icon"><HiClipboardList /></div>
        <h2 className="instruction-title">Instructions</h2>
        <div className="instruction-range">{instructionData.range}</div>
        <p className="instruction-content">{instructionData.text}</p>
        <button
          className="start-section-button"
          onClick={onStartSection}
        >
          Start {instructionData.range} <HiArrowRight className="button-icon" />
        </button>
      </div>
    </div>
  );
}