import React from 'react';
import './AIAssistant.css';

interface AIAssistantButtonProps {
  onClick: () => void;
  isActive: boolean;
}

export const AIAssistantButton: React.FC<AIAssistantButtonProps> = ({
  onClick,
  isActive,
}) => {
  return (
    <button
      className={`ai-assistant-button ${isActive ? 'ai-assistant-active' : ''}`}
      onClick={onClick}
      title="Chat with AI Assistant"
    >
      <div className="ai-assistant-icon">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 2L2 7l10 5 10-5-10-5z" />
          <path d="M2 17l10 5 10-5" />
          <path d="M2 12l10 5 10-5" />
        </svg>
      </div>
      <span className="ai-assistant-label">AI Assistant</span>
    </button>
  );
};
