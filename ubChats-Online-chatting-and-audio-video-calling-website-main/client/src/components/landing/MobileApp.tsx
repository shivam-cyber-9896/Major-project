import React from 'react';

const MobileApp: React.FC = () => {
  return (
    <section className="mobile-app">
      <div className="mobile-app-container">
        <div className="mobile-app-inner">
          {/* Left Content */}
          <div className="mobile-app-content">
            <div className="mobile-app-badge">
              Available on All Platforms
            </div>
            
            <h2 className="mobile-app-title">
              Chat Anywhere, Anytime
            </h2>
            
            <p className="mobile-app-description">
              Download the Stream Chat app on your mobile device and stay connected with your friends, family, and team wherever you go.
            </p>
            
            {/* Features List */}
            <ul className="mobile-app-features">
              <li className="mobile-app-feature">
                <div className="mobile-app-feature-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="mobile-app-feature-text">Real-time sync across all devices</span>
              </li>
              <li className="mobile-app-feature">
                <div className="mobile-app-feature-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="mobile-app-feature-text">End-to-end encryption</span>
              </li>
              <li className="mobile-app-feature">
                <div className="mobile-app-feature-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="mobile-app-feature-text">Push notifications</span>
              </li>
              <li className="mobile-app-feature">
                <div className="mobile-app-feature-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="mobile-app-feature-text">Offline mode support</span>
              </li>
            </ul>
            
            {/* Download Buttons */}
            <div className="mobile-app-buttons">
              <a href="#" className="mobile-app-btn">
                <svg className="mobile-app-btn-icon" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.74 1.18 0 2.21-1.12 3.69-1.12 1.62.01 2.68.82 3.37 1.52-2.67 1.57-2.08 5.56.5 6.61-.58 1.73-1.51 3.45-2.64 5.22zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                </svg>
                <div className="mobile-app-btn-text">
                  <div className="mobile-app-btn-label">Download on the</div>
                  <div className="mobile-app-btn-store">App Store</div>
                </div>
              </a>
              <a href="#" className="mobile-app-btn">
                <svg className="mobile-app-btn-icon" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 010 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z"/>
                </svg>
                <div className="mobile-app-btn-text">
                  <div className="mobile-app-btn-label">Get it on</div>
                  <div className="mobile-app-btn-store">Google Play</div>
                </div>
              </a>
            </div>
          </div>
          
          {/* Right Content - Phone Mockup */}
          <div className="mobile-app-visual">
            <div className="mobile-app-phone-wrapper">
              {/* Phone Frame */}
              <div className="mobile-app-phone">
                <div className="mobile-app-screen">
                  {/* Phone Screen - Chat Interface */}
                  <div className="phone-chat">
                    {/* Status Bar */}
                    <div className="phone-status-bar">
                      <div className="phone-status-notch"></div>
                      <div className="phone-status-icon"></div>
                    </div>
                    
                    {/* Header */}
                    <div className="phone-chat-header">
                      <div className="phone-chat-header-inner">
                        <div className="phone-chat-avatar"></div>
                        <div className="phone-chat-header-info">
                          <div className="phone-chat-header-name"></div>
                          <div className="phone-chat-header-status"></div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Messages */}
                    <div className="phone-chat-messages">
                      <div className="phone-chat-message phone-chat-message-received">
                        <div className="phone-chat-bubble phone-chat-bubble-received">
                          <div className="phone-chat-bubble-line"></div>
                          <div className="phone-chat-bubble-line phone-chat-bubble-line-short"></div>
                        </div>
                      </div>
                      <div className="phone-chat-message phone-chat-message-sent">
                        <div className="phone-chat-bubble phone-chat-bubble-sent">
                          <div className="phone-chat-bubble-line phone-chat-bubble-line-light"></div>
                          <div className="phone-chat-bubble-line phone-chat-bubble-line-light phone-chat-bubble-line-short"></div>
                        </div>
                      </div>
                      <div className="phone-chat-message phone-chat-message-received">
                        <div className="phone-chat-bubble phone-chat-bubble-received">
                          <div className="phone-chat-bubble-line"></div>
                          <div className="phone-chat-bubble-line phone-chat-bubble-line-short"></div>
                        </div>
                      </div>
                      <div className="phone-chat-message phone-chat-message-sent">
                        <div className="phone-chat-bubble phone-chat-bubble-sent">
                          <div className="phone-chat-bubble-line phone-chat-bubble-line-light"></div>
                          <div className="phone-chat-bubble-line phone-chat-bubble-line-light phone-chat-bubble-line-short"></div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Input */}
                    <div className="phone-chat-input">
                      <div className="phone-chat-input-inner">
                        <div className="phone-chat-input-btn"></div>
                        <div className="phone-chat-input-field"></div>
                        <div className="phone-chat-input-send"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Decorative Elements */}
              <div className="mobile-app-glow-1"></div>
              <div className="mobile-app-glow-2"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MobileApp;
