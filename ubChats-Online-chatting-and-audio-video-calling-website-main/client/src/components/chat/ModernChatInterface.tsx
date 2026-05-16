import React, { useState, useEffect, useRef } from 'react';
import Avatar from '../ui/Avatar';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import Input from '../ui/Input';
import CallInterface from '../calling/CallInterface';
import IncomingCallModal from '../calling/IncomingCallModal';

interface Message {
  id: string;
  sender: string;
  content: string;
  timestamp: Date;
  type: 'text' | 'image' | 'file';
}

interface User {
  email: string;
  name?: string;
  status: 'online' | 'offline' | 'away' | 'busy';
  lastSeen?: Date;
}

interface ModernChatInterfaceProps {
  currentUserEmail: string;
  selectedUser: User;
  socket: any;
  messages: Message[];
  onSendMessage: (message: string) => void;
}

const ModernChatInterface: React.FC<ModernChatInterfaceProps> = ({
  currentUserEmail,
  selectedUser,
  socket,
  messages,
  onSendMessage
}) => {
  const [messageInput, setMessageInput] = useState('');
  const [showCallInterface, setShowCallInterface] = useState(false);
  const [incomingCall, setIncomingCall] = useState<any>(null);
  const [isTyping, setIsTyping] = useState(false);
    const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    // Set up socket listeners for calling
    socket.on('incoming-call', handleIncomingCall);
    socket.on('call-accepted', handleCallAccepted);
    socket.on('call-rejected', handleCallRejected);
    socket.on('call-ended', handleCallEnded);
    socket.on('user-typing', handleUserTyping);

    return () => {
      socket.off('incoming-call');
      socket.off('call-accepted');
      socket.off('call-rejected');
      socket.off('call-ended');
      socket.off('user-typing');
    };
  }, [socket]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleIncomingCall = (data: any) => {
    setIncomingCall(data);
  };

  const handleCallAccepted = () => {
    setShowCallInterface(true);
    setIncomingCall(null);
  };

  const handleCallRejected = () => {
    setIncomingCall(null);
  };

  const handleCallEnded = () => {
    setShowCallInterface(false);
    setIncomingCall(null);
  };

  const handleUserTyping = (data: any) => {
    if (data.user === selectedUser.email) {
      setIsTyping(true);
      setTimeout(() => setIsTyping(false), 3000);
    }
  };

  const initiateCall = () => {
    socket.emit('call-user', { receiverEmail: selectedUser.email });
    setShowCallInterface(true);
  };

  const acceptCall = () => {
    socket.emit('call-accepted', { callId: incomingCall.callId });
    setShowCallInterface(true);
  };

  const rejectCall = () => {
    socket.emit('call-rejected', { callId: incomingCall.callId });
    setIncomingCall(null);
  };

  const sendMessage = () => {
    if (messageInput.trim()) {
      onSendMessage(messageInput.trim());
      setMessageInput('');
      setShowEmojiPicker(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const handleTyping = (value: string) => {
    setMessageInput(value);
    if (value.trim()) {
      socket.emit('typing', { targetUser: selectedUser.email });
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const emojis = ['\ud83d\ude00', '\ud83d\ude02', '\ud83d\ude0d', '\ud83e\udd14', '\ud83d\ude0e', '\ud83d\ude22', '\ud83d\ude21', '\ud83d\udc4d', '\u2764\ufe0f', '\ud83c\udf89'];

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Chat Header */}
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Avatar
                name={selectedUser.name || selectedUser.email}
                size="lg"
                status={selectedUser.status}
              />
              <div>
                <h2 className="text-lg font-semibold text-gray-900">
                  {selectedUser.name || selectedUser.email}
                </h2>
                <div className="flex items-center space-x-2">
                  <Badge
                    variant={selectedUser.status === 'online' ? 'success' : 'secondary'}
                    size="sm"
                  >
                    {selectedUser.status}
                  </Badge>
                  {isTyping && (
                    <span className="text-sm text-gray-500 italic">typing...</span>
                  )}
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => fileInputRef.current?.click()}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                </svg>
              </Button>
              
              <Button
                variant="primary"
                size="sm"
                onClick={initiateCall}
                disabled={selectedUser.status !== 'online'}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </Button>
            </div>
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === currentUserEmail ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${
                  message.sender === currentUserEmail
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                    : 'bg-white border border-gray-200 text-gray-900'
                }`}
              >
                <p className="text-sm">{message.content}</p>
                <p
                  className={`text-xs mt-1 ${
                    message.sender === currentUserEmail ? 'text-blue-100' : 'text-gray-500'
                  }`}
                >
                  {formatTime(message.timestamp)}
                </p>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Message Input */}
        <div className="bg-white border-t border-gray-200 px-6 py-4">
          <div className="flex items-end space-x-2">
            <div className="flex-1">
              <Input
                value={messageInput}
                onChange={(e) => handleTyping(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type a message..."
                variant="outlined"
                size="md"
              />
            </div>
            
            <div className="flex items-center space-x-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowEmojiPicker(!showEmojiPicker)}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </Button>
              
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsRecording(!isRecording)}
                className={isRecording ? 'text-red-500' : ''}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                </svg>
              </Button>
              
              <Button
                variant="primary"
                size="sm"
                onClick={sendMessage}
                disabled={!messageInput.trim()}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </Button>
            </div>
          </div>
          
          {/* Emoji Picker */}
          {showEmojiPicker && (
            <div className="mt-2 p-2 bg-white border border-gray-200 rounded-lg shadow-lg">
              <div className="grid grid-cols-5 gap-2">
                {emojis.map((emoji) => (
                  <button
                    key={emoji}
                    onClick={() => {
                      setMessageInput(messageInput + emoji);
                      setShowEmojiPicker(false);
                    }}
                    className="text-2xl hover:bg-gray-100 rounded p-1"
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        className="hidden"
        accept="image/*,video/*,.pdf,.doc,.docx"
      />

      {/* Call Interface */}
      {showCallInterface && (
        <CallInterface
          currentUserEmail={currentUserEmail}
          targetUserEmail={selectedUser.email}
          targetUserName={selectedUser.name}
          socket={socket}
          onCallEnd={handleCallEnded}
        />
      )}

      {/* Incoming Call Modal */}
      <IncomingCallModal
        isOpen={!!incomingCall}
        callerEmail={incomingCall?.caller || ''}
        callerName={incomingCall?.callerName}
        callType={incomingCall?.type || 'video'}
        onAccept={acceptCall}
        onReject={rejectCall}
      />
    </div>
  );
};

export default ModernChatInterface;
