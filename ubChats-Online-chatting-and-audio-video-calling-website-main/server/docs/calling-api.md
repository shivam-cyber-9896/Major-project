# ubChats Calling API Documentation

## Overview
The ubChats application now includes comprehensive audio/video calling functionality with real-time WebRTC signaling and call management.

## API Endpoints

### 1. Initiate Call
**POST** `/api/call/initiate`

Start a new video call between two users.

**Request Body:**
```json
{
  "callerEmail": "user@example.com",
  "receiverEmail": "otheruser@example.com"
}
```

**Response:**
```json
{
  "success": true,
  "callId": "call_abc123def456",
  "roomId": "room_call_abc123def456",
  "message": "Call initiated successfully"
}
```

**Error Response:**
```json
{
  "success": false,
  "error": "Receiver is not online"
}
```

### 2. Accept Call
**POST** `/api/call/accept`

Accept an incoming call.

**Request Body:**
```json
{
  "callId": "call_abc123def456",
  "userEmail": "user@example.com"
}
```

**Response:**
```json
{
  "success": true,
  "callId": "call_abc123def456",
  "message": "Call accepted successfully"
}
```

### 3. Reject Call
**POST** `/api/call/reject`

Reject an incoming call.

**Request Body:**
```json
{
  "callId": "call_abc123def456",
  "userEmail": "user@example.com"
}
```

**Response:**
```json
{
  "success": true,
  "callId": "call_abc123def456",
  "message": "Call rejected successfully"
}
```

### 4. End Call
**POST** `/api/call/end`

End an active call.

**Request Body:**
```json
{
  "callId": "call_abc123def456",
  "userEmail": "user@example.com"
}
```

**Response:**
```json
{
  "success": true,
  "callId": "call_abc123def456",
  "duration": 180,
  "message": "Call ended successfully"
}
```

### 5. Get Active Call
**GET** `/api/call/active/:userEmail`

Get the currently active call for a user.

**Response:**
```json
{
  "callId": "call_abc123def456",
  "caller": "caller@example.com",
  "receiver": "receiver@example.com",
  "status": "connected",
  "startTime": "2024-01-15T10:30:00.000Z",
  "roomId": "room_call_abc123def456",
  "type": "video"
}
```

### 6. Get Call Statistics
**GET** `/api/call/stats`

Get overall call statistics.

**Response:**
```json
{
  "totalCalls": 15,
  "activeCalls": 2,
  "completedCalls": 10,
  "rejectedCalls": 3,
  "averageDuration": 145
}
```

## Socket.IO Events

The calling system uses Socket.IO for real-time communication:

### Client to Server Events

#### `call-user`
Initiate a call to another user.
```javascript
socket.emit('call-user', {
  receiverEmail: 'user@example.com'
});
```

#### `call-accepted`
Accept an incoming call.
```javascript
socket.emit('call-accepted', {
  callId: 'call_abc123def456'
});
```

#### `call-rejected`
Reject an incoming call.
```javascript
socket.emit('call-rejected', {
  callId: 'call_abc123def456'
});
```

#### `call-ended`
End an active call.
```javascript
socket.emit('call-ended', {
  callId: 'call_abc123def456'
});
```

### Server to Client Events

#### `incoming-call`
User receives an incoming call.
```javascript
socket.on('incoming-call', (data) => {
  console.log('Incoming call from:', data.caller);
  // data includes: callId, roomId, caller, callerName, type, timestamp
});
```

#### `call-accepted`
Call was accepted by the receiver.
```javascript
socket.on('call-accepted', (data) => {
  console.log('Call accepted:', data.accepter);
  // data includes: callId, accepter, accepterName, status, timestamp
});
```

#### `call-rejected`
Call was rejected by the receiver.
```javascript
socket.on('call-rejected', (data) => {
  console.log('Call rejected:', data.rejecter);
  // data includes: callId, rejecter, rejecterName, status, timestamp
});
```

#### `call-ended`
Call was ended by any participant.
```javascript
socket.on('call-ended', (data) => {
  console.log('Call ended:', data.endedBy);
  // data includes: callId, endedBy, endedByName, status, duration, timestamp
});
```

#### `call-user-offline`
Attempted to call a user who is offline.
```javascript
socket.on('call-user-offline', (data) => {
  console.log('User offline:', data.receiver);
  // data includes: receiver, message
});
```

## Features

### Call Management
- **Call Initiation**: Start calls between any two online users
- **Call Acceptance**: Accept or reject incoming calls
- **Call Termination**: End calls at any time
- **Call Statistics**: Track call history and metrics
- **Automatic Cleanup**: Remove inactive calls after 5 minutes

### Real-time Features
- **Online Status**: Check if users are available for calling
- **Call Signaling**: WebRTC offer/answer/ICE candidate exchange
- **Room Management**: Automatic room creation and cleanup
- **Event Broadcasting**: Real-time call state updates

### Security
- **Authentication**: All calls require valid user authentication
- **Authorization**: Users can only manage their own calls
- **Input Validation**: Comprehensive validation of all API inputs

### Error Handling
- **Comprehensive Logging**: All call events are logged with timestamps
- **Graceful Degradation**: System handles offline users and network issues
- **Automatic Recovery**: Cleanup of failed or abandoned calls

## Integration

The calling system integrates seamlessly with:
- **Firebase Authentication**: User management and verification
- **Socket.IO**: Real-time communication
- **MongoDB**: Call history and user data
- **WebRTC**: Peer-to-peer audio/video communication

## Usage Example

```javascript
// Frontend: Initiate a call
const initiateCall = async (receiverEmail) => {
  try {
    const response = await fetch('/api/call/initiate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      'Authorization': `Bearer ${userToken}`
      },
      body: JSON.stringify({
        callerEmail: currentUser.email,
        receiverEmail: receiverEmail
      })
    });
    
    const result = await response.json();
    
    if (result.success) {
      // Start WebRTC connection using result.roomId
      startWebRTCConnection(result.roomId);
    }
  } catch (error) {
    console.error('Call initiation failed:', error);
  }
};

// Frontend: Handle incoming call
socket.on('incoming-call', (data) => {
  showIncomingCallModal({
    caller: data.caller,
    callerName: data.callerName,
    callId: data.callId,
    onAccept: () => acceptCall(data.callId),
    onReject: () => rejectCall(data.callId)
  });
});
```

This comprehensive calling system provides enterprise-grade audio/video communication capabilities with robust error handling and real-time features.
