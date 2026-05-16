import React, { useState, useEffect } from 'react';
import CallingComponent from './CallingComponent';
import './ChatWithCalling.css';

interface ChatWithCallingProps {
  currentUserEmail: string;
  targetUserEmail: string;
  socket: any;
  messages: any[];
  onSendMessage: (message: string) => void;
}

const ChatWithCalling: React.FC<ChatWithCallingProps> = ({
  currentUserEmail,
  targetUserEmail,
  socket,
  messages,
  onSendMessage
}) => {
  const [showCalling, setShowCalling] = useState(false);
  const [isIncomingCall, setIsIncomingCall] = useState(false);
  const [incomingCallData, setIncomingCallData] = useState<any>(null);
  const [messageInput, setMessageInput] = useState('');

  useEffect(() => {
    if (!socket) return;

    // Listen for incoming calls
    socket.on('incoming-call', (data: any) => {
      console.log('Incoming call received:', data);
      setIncomingCallData(data);
      setIsIncomingCall(true);
    });

    // Listen for call acceptance
    socket.on('call-accepted', (data: any) => {
      console.log('Call accepted:', data);
      setShowCalling(true);
      setIsIncomingCall(false);
    });

    // Listen for call rejection
    socket.on('call-rejected', (data: any) => {
      console.log('Call rejected:', data);
      setIsIncomingCall(false);
      setIncomingCallData(null);
    });

    // Listen for call end
    socket.on('call-ended', (data: any) => {
      console.log('Call ended:', data);
      setShowCalling(false);
      setIsIncomingCall(false);
      setIncomingCallData(null);
    });

    // Listen for call errors
    socket.on('call-error', (data: any) => {
      console.error('Call error:', data);
      alert(`Call error: ${data.message}`);
    });

    // Listen for user offline
    socket.on('call-user-offline', (data: any) => {
      console.log('User offline:', data);
      alert(`${data.receiver} is not available for calling`);
    });

    return () => {
      socket.off('incoming-call');
      socket.off('call-accepted');
      socket.off('call-rejected');
      socket.off('call-ended');
      socket.off('call-error');
      socket.off('call-user-offline');
    };
  }, [socket]);

  const initiateCall = () => {
    if (!targetUserEmail) {
      alert('Please select a user to call');
      return;
    }
    
    setShowCalling(true);
    socket.emit('call-user', { receiverEmail: targetUserEmail });
  };

  const handleCallEnd = () => {
    setShowCalling(false);
    setIsIncomingCall(false);
    setIncomingCallData(null);
  };

  const handleCallAccept = () => {
    socket.emit('call-accepted', { callerEmail: incomingCallData?.caller });
  };

  const handleCallReject = () => {
    socket.emit('call-rejected', { callerEmail: incomingCallData?.caller });
    handleCallEnd();
  };

  const sendMessage = () => {
    if (messageInput.trim()) {
      onSendMessage(messageInput.trim());
      setMessageInput('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="chat-with-calling">
      {/* Calling Interface */}
      {showCalling && (
        <CallingComponent
          currentUserEmail={currentUserEmail}
          targetUserEmail={targetUserEmail}
          socket={socket}
          isIncomingCall={false}
          onCallEnd={handleCallEnd}
          onCallAccept={() => {}}
          onCallReject={() => {}}
        />
      )}

      {/* Incoming Call Modal */}
      {isIncomingCall && !showCalling && (
        <div className="incoming-call-overlay">
          <div className="incoming-call-card">
            <div className="caller-info">
              <div className="caller-avatar">
                {incomingCallData?.callerName?.[0]?.toUpperCase() || 'U'}
              </div>
              <div className="caller-details">
                <h3>{incomingCallData?.callerName || 'Unknown'}</h3>
                <p>{incomingCallData?.caller || 'Unknown User'}</p>
                <p className="call-status">is calling you...</p>
              </div>
            </div>
            <div className="incoming-call-actions">
              <button 
                onClick={handleCallAccept}
                className="accept-call-btn-large"
              >
                📞 Accept
              </button>
              <button 
                onClick={handleCallReject}
                className="reject-call-btn-large"
              >
                ❌ Decline
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Chat Interface */}
      <div className="chat-interface">
        <div className="chat-header">
          <div className="user-info">
            <h3>{targetUserEmail}</h3>
            <span className="online-status">🟢 Online</span>
          </div>
          <button 
            onClick={initiateCall}
            className="video-call-btn"
            title="Start video call"
          >
            📞 Video Call
          </button>
        </div>

        <div className="messages-container">
          {messages.map((message, index) => (
            <div 
              key={index} 
              className={`message ${message.sender === currentUserEmail ? 'sent' : 'received'}`}
            >
              <div className="message-content">
                <p>{message.message}</p>
                <span className="message-time">
                  {new Date(message.data).toLocaleTimeString()}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="message-input-container">
          <input
            type="text"
            value={messageInput}
            onChange={(e) => setMessageInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type a message..."
            className="message-input"
          />
          <button 
            onClick={sendMessage}
            className="send-btn"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatWithCalling;
