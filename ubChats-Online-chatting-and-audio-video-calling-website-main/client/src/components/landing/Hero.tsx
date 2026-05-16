import React from 'react';
import { Link } from 'react-router-dom';

const Hero: React.FC = () => {
  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-inner">
          {/* Left Content */}
          <div className="hero-content">
            <div className="hero-badge">
              <span className="hero-badge-dot"></span>
              Premium Real-time Messaging
            </div>
            
            <h1 className="hero-title">
              Connect Instantly with{' '}
              <span className="hero-title-accent">Stream Chat</span>
            </h1>
            
            <p className="hero-description">
              Fast, secure, and real-time messaging experience. Connect with friends, family, and colleagues instantly.
            </p>
            
            <div className="hero-buttons">
              <Link to="/register" className="hero-btn-primary">
                <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ marginRight: '0.5rem' }}>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Start Chatting
              </Link>
              <button className="hero-btn-secondary">
                <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ marginRight: '0.5rem' }}>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Live Demo
              </button>
            </div>
            
            {/* Stats */}
            <div className="hero-stats">
              <div className="hero-stat">
                <div className="hero-stat-value">10M+</div>
                <div className="hero-stat-label">Active Users</div>
              </div>
              <div className="hero-stat-divider"></div>
              <div className="hero-stat">
                <div className="hero-stat-value">99.9%</div>
                <div className="hero-stat-label">Uptime</div>
              </div>
              <div className="hero-stat-divider"></div>
              <div className="hero-stat">
                <div className="hero-stat-value">24/7</div>
                <div className="hero-stat-label">Support</div>
              </div>
            </div>
          </div>
          
          {/* Right Content - Chat Preview */}
          <div className="hero-visual">
            <div className="hero-visual-wrapper">
              <div className="hero-visual-glow-1"></div>
              <div className="hero-visual-glow-2"></div>
              
              <div className="hero-chat-card">
                {/* Chat Header */}
                <div className="hero-chat-header">
                  <div className="hero-chat-user">
                    <div className="hero-chat-avatar">
                      <span className="hero-chat-avatar-text">JD</span>
                    </div>
                    <div className="hero-chat-user-info">
                      <div className="hero-chat-user-name">John Doe</div>
                      <div className="hero-chat-user-status">
                        <span className="hero-chat-status-dot"></span>
                        Online
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Chat Messages */}
                <div className="hero-chat-messages">
                  <div className="hero-message">
                    <div className="hero-message-avatar"></div>
                    <div className="hero-message-bubble-received">
                      <p className="hero-message-text">Hey! How are you doing today? 👋</p>
                      <div className="hero-message-time hero-message-time-received">10:30 AM</div>
                    </div>
                  </div>
                  
                  <div className="hero-message-sent">
                    <div className="hero-message-bubble-sent">
                      <p className="hero-message-text">I'm doing great! Working on the new project 🚀</p>
                      <div className="hero-message-time hero-message-time-sent">10:31 AM ✓✓</div>
                    </div>
                  </div>
                  
                  <div className="hero-message">
                    <div className="hero-message-avatar"></div>
                    <div className="hero-message-bubble-received">
                      <p className="hero-message-text">That sounds exciting! Need any help?</p>
                      <div className="hero-message-time hero-message-time-received">10:32 AM</div>
                    </div>
                  </div>
                  
                  <div className="hero-typing">
                    <div className="hero-message-avatar"></div>
                    <div className="hero-typing-bubble">
                      <div className="hero-typing-dots">
                        <div className="hero-typing-dot"></div>
                        <div className="hero-typing-dot"></div>
                        <div className="hero-typing-dot"></div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Chat Input */}
                <div className="hero-chat-input">
                  <div className="hero-chat-input-wrapper">
                    <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: '#64748B' }}>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                    </svg>
                    <input 
                      type="text" 
                      placeholder="Type a message..." 
                      className="hero-chat-input-field"
                    />
                    <button className="hero-chat-send-btn">
                      <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
