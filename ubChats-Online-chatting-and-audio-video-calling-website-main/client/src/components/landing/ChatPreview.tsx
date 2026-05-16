import React from 'react';

const ChatPreview: React.FC = () => {
  return (
    <section id="preview" className="chat-preview">
      <div className="chat-preview-container">
        <div className="chat-preview-header">
          <span className="chat-preview-badge">Preview</span>
          <h2 className="chat-preview-title">Beautiful Interface</h2>
          <p className="chat-preview-description">Experience modern messaging with our intuitive design</p>
        </div>
        
        <div className="chat-preview-wrapper">
          <div className="chat-preview-inner">
            <div className="chat-preview-glow-1"></div>
            <div className="chat-preview-glow-2"></div>
            
            <div className="chat-window">
              <div className="chat-window-inner">
                {/* Sidebar */}
                <div className="chat-sidebar">
                  <div className="chat-search">
                    <div className="chat-search-input-wrapper">
                      <svg className="chat-search-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                      <input 
                        type="text" 
                        placeholder="Search chats..." 
                        className="chat-search-input"
                      />
                    </div>
                  </div>
                  
                  <div className="chat-list">
                    {[1, 2, 3, 4].map((item) => (
                      <div key={item} className={`chat-list-item ${item === 1 ? 'chat-list-item-active' : ''}`}>
                        <div className="chat-list-avatar">
                          <div className="chat-list-avatar-img">
                            {item === 1 ? 'JD' : item === 2 ? 'JS' : item === 3 ? 'MW' : 'SJ'}
                          </div>
                          {item <= 2 && <div className="chat-list-avatar-status"></div>}
                        </div>
                        <div className="chat-list-info">
                          <div className="chat-list-name">
                            {item === 1 ? 'John Doe' : item === 2 ? 'Jane Smith' : item === 3 ? 'Mike Wilson' : 'Sarah Johnson'}
                          </div>
                          <div className="chat-list-message">
                            {item === 1 ? 'Hey! How are you? 👋' : item === 2 ? 'See you tomorrow!' : item === 3 ? 'Thanks for the help!' : 'File shared'}
                          </div>
                        </div>
                        <div className="chat-list-time">
                          {item === 1 ? '10:30' : item === 2 ? '9:45' : item === 3 ? 'Yesterday' : 'Mon'}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Main Chat */}
                <div className="chat-main">
                  <div className="chat-header">
                    <div className="chat-header-inner">
                      <div className="chat-header-user">
                        <div className="chat-header-avatar">JD</div>
                        <div>
                          <div className="chat-header-name">John Doe</div>
                          <div className="chat-header-status">
                            <span className="chat-header-status-dot"></span>
                            Online
                          </div>
                        </div>
                      </div>
                      <div className="chat-header-actions">
                        <button className="chat-header-btn">
                          <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                          </svg>
                        </button>
                        <button className="chat-header-btn">
                          <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                          </svg>
                        </button>
                        <button className="chat-header-btn">
                          <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                  
                  <div className="chat-messages">
                    <div className="chat-date-divider">
                      <span className="chat-date-text">Today</span>
                    </div>
                    
                    <div className="chat-message-received">
                      <div className="chat-message-avatar"></div>
                      <div className="chat-bubble-received">
                        <p className="chat-message-text">Hey! How are you doing today? 👋</p>
                        <div className="chat-message-time chat-message-time-received">10:30 AM</div>
                      </div>
                    </div>
                    
                    <div className="chat-message-sent">
                      <div className="chat-bubble-sent">
                        <p className="chat-message-text">I'm doing great! Working on the new project 🚀</p>
                        <div className="chat-message-time chat-message-time-sent">10:31 AM ✓✓</div>
                      </div>
                    </div>
                    
                    <div className="chat-message-received">
                      <div className="chat-message-avatar"></div>
                      <div className="chat-bubble-received">
                        <p className="chat-message-text">That sounds exciting! Need any help?</p>
                        <div className="chat-message-time chat-message-time-received">10:32 AM</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="chat-input">
                    <div className="chat-input-wrapper">
                      <button className="chat-input-btn">
                        <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.585a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                        </svg>
                      </button>
                      <input 
                        type="text" 
                        placeholder="Type a message..." 
                        className="chat-input-field"
                      />
                      <button className="chat-input-btn">
                        <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </button>
                      <button className="chat-send-btn">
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
      </div>
    </section>
  );
};

export default ChatPreview;
