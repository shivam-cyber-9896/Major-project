import React, { useState, useEffect } from 'react';
import UserList from './chat/UserList';
import ModernChatInterface from './chat/ModernChatInterface';
import Card from './ui/Card';

interface User {
  email: string;
  name?: string;
  status: 'online' | 'offline' | 'away' | 'busy';
  lastMessage?: string;
  lastMessageTime?: Date;
  unreadCount?: number;
}

interface Message {
  id: string;
  sender: string;
  content: string;
  timestamp: Date;
  type: 'text' | 'image' | 'file';
}

interface ModernChatAppProps {
  currentUserEmail: string;
  socket: any;
}

const ModernChatApp: React.FC<ModernChatAppProps> = ({
  currentUserEmail,
  socket
}) => {
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUser, setSelectedUser] = useState<User | undefined>();
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Initialize mock data
    const mockUsers: User[] = [
      {
        email: 'john.doe@example.com',
        name: 'John Doe',
        status: 'online',
        lastMessage: 'Hey, how are you doing?',
        lastMessageTime: new Date(Date.now() - 1000 * 60 * 5),
        unreadCount: 2
      },
      {
        email: 'jane.smith@example.com',
        name: 'Jane Smith',
        status: 'away',
        lastMessage: 'Can you send me the files?',
        lastMessageTime: new Date(Date.now() - 1000 * 60 * 30),
        unreadCount: 0
      },
      {
        email: 'mike.wilson@example.com',
        name: 'Mike Wilson',
        status: 'offline',
        lastMessage: 'Thanks for your help!',
        lastMessageTime: new Date(Date.now() - 1000 * 60 * 60 * 2),
        unreadCount: 0
      },
      {
        email: 'sarah.jones@example.com',
        name: 'Sarah Jones',
        status: 'online',
        lastMessage: 'See you tomorrow!',
        lastMessageTime: new Date(Date.now() - 1000 * 60 * 60 * 24),
        unreadCount: 1
      }
    ];

    setUsers(mockUsers);
    
    // Mock messages for selected user
    if (mockUsers.length > 0) {
      setSelectedUser(mockUsers[0]);
      const mockMessages: Message[] = [
        {
          id: '1',
          sender: 'john.doe@example.com',
          content: 'Hey, how are you doing?',
          timestamp: new Date(Date.now() - 1000 * 60 * 10),
          type: 'text'
        },
        {
          id: '2',
          sender: currentUserEmail,
          content: "I'm doing great! How about you?",
          timestamp: new Date(Date.now() - 1000 * 60 * 8),
          type: 'text'
        },
        {
          id: '3',
          sender: 'john.doe@example.com',
          content: 'Pretty good! Working on a new project',
          timestamp: new Date(Date.now() - 1000 * 60 * 5),
          type: 'text'
        }
      ];
      setMessages(mockMessages);
    }

    setIsLoading(false);

    // Set up socket listeners
    socket.on('new-message', handleNewMessage);
    socket.on('user-status-changed', handleUserStatusChange);

    return () => {
      socket.off('new-message');
      socket.off('user-status-changed');
    };
  }, [currentUserEmail, socket]);

  const handleNewMessage = (data: any) => {
    if (selectedUser && data.sender === selectedUser.email) {
      const newMessage: Message = {
        id: Date.now().toString(),
        sender: data.sender,
        content: data.message,
        timestamp: new Date(),
        type: 'text'
      };
      setMessages(prev => [...prev, newMessage]);
    }

    // Update user's last message
    setUsers(prev => prev.map(user => 
      user.email === data.sender 
        ? { ...user, lastMessage: data.message, lastMessageTime: new Date() }
        : user
    ));
  };

  const handleUserStatusChange = (data: any) => {
    setUsers(prev => prev.map(user => 
      user.email === data.email 
        ? { ...user, status: data.status }
        : user
    ));
  };

  const handleUserSelect = (user: User) => {
    setSelectedUser(user);
    
    // Clear unread count
    setUsers(prev => prev.map(u => 
      u.email === user.email 
        ? { ...u, unreadCount: 0 }
        : u
    ));

    // Load messages for this user (mock implementation)
    const mockMessages: Message[] = [
      {
        id: '1',
        sender: user.email,
        content: user.lastMessage || 'Hello!',
        timestamp: user.lastMessageTime || new Date(),
        type: 'text'
      }
    ];
    setMessages(mockMessages);
  };

  const handleSendMessage = (message: string) => {
    if (!selectedUser) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      sender: currentUserEmail,
      content: message,
      timestamp: new Date(),
      type: 'text'
    };

    setMessages(prev => [...prev, newMessage]);
    
    // Send message via socket
    socket.emit('send-message', {
      receiver: selectedUser.email,
      message: message
    });

    // Update user's last message
    setUsers(prev => prev.map(user => 
      user.email === selectedUser.email 
        ? { ...user, lastMessage: message, lastMessageTime: new Date() }
        : user
    ));
  };

  const handleInitiateCall = (user: User) => {
    if (user.status === 'online') {
      socket.emit('call-user', { receiverEmail: user.email });
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading chat...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen bg-gray-50 flex">
      {/* User List Sidebar */}
      <UserList
        users={users}
        currentUserEmail={currentUserEmail}
        selectedUser={selectedUser}
        onUserSelect={handleUserSelect}
        onInitiateCall={handleInitiateCall}
      />

      {/* Chat Interface */}
      {selectedUser ? (
        <ModernChatInterface
          currentUserEmail={currentUserEmail}
          selectedUser={selectedUser}
          socket={socket}
          messages={messages}
          onSendMessage={handleSendMessage}
        />
      ) : (
        <div className="flex-1 flex items-center justify-center bg-gray-50">
          <Card variant="elevated" className="max-w-md w-full mx-4 p-8 text-center">
            <div className="text-gray-400 mb-4">
              <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Welcome to StreamChat</h3>
            <p className="text-gray-600 mb-4">
              Select a user from the list to start chatting or make a video call
            </p>
            <div className="space-y-2 text-left text-sm text-gray-500">
              <div className="flex items-center">
                <svg className="w-4 h-4 mr-2 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Real-time messaging
              </div>
              <div className="flex items-center">
                <svg className="w-4 h-4 mr-2 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
                </svg>
                Video & audio calling
              </div>
              <div className="flex items-center">
                <svg className="w-4 h-4 mr-2 text-purple-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zm-2 4a5 5 0 00-4.546 2.916A5.986 5.986 0 0010 16a5.986 5.986 0 004.546-2.084A5 5 0 0010 11z" clipRule="evenodd" />
                </svg>
                User presence status
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default ModernChatApp;
