const { getSocketByEmail } = require("./socketController");

class CallingController {
  constructor() {
    this.activeCalls = new Map(); // Map of callId -> call info
    this.callRooms = new Map(); // Map of roomId -> participants
  }

  // Initialize a new call
  async initiateCall(callerEmail, receiverEmail, ioServer) {
    try {
      if (!callerEmail || !receiverEmail) {
        throw new Error("Caller and receiver emails are required");
      }

      // Check if receiver is online
      const receiverSocket = await getSocketByEmail(receiverEmail, ioServer);
      if (!receiverSocket) {
        throw new Error("Receiver is not online");
      }

      // Check if receiver is already in a call
      const existingCall = this.findUserActiveCall(receiverEmail);
      if (existingCall) {
        throw new Error("Receiver is already in another call");
      }

      // Generate unique call ID
      const callId = this.generateCallId(callerEmail, receiverEmail);
      const roomId = this.generateRoomId(callId);

      // Create call record
      const callInfo = {
        callId,
        roomId,
        caller: callerEmail,
        receiver: receiverEmail,
        status: 'ringing',
        startTime: new Date(),
        endTime: null,
        duration: null,
        type: 'video', // Can be 'video' or 'audio'
      };

      this.activeCalls.set(callId, callInfo);
      this.callRooms.set(roomId, [callerEmail, receiverEmail]);

      console.log(`📞 Call initiated: ${callId} (${callerEmail} -> ${receiverEmail})`);

      // Notify receiver of incoming call
      receiverSocket.emit('incoming-call', {
        callId,
        roomId,
        caller: callerEmail,
        callerName: callerEmail.split('@')[0],
        type: 'video',
        timestamp: new Date(),
      });

      // Join both parties to call room
      const callerSocket = await getSocketByEmail(callerEmail, ioServer);
      if (callerSocket) {
        callerSocket.join(roomId);
        receiverSocket.join(roomId);
      }

      return {
        success: true,
        callId,
        roomId,
        message: "Call initiated successfully"
      };

    } catch (error) {
      console.error(`❌ Error initiating call:`, error.message);
      return {
        success: false,
        error: error.message
      };
    }
  }

  // Accept an incoming call
  async acceptCall(callId, userEmail, ioServer) {
    try {
      const callInfo = this.activeCalls.get(callId);
      if (!callInfo) {
        throw new Error("Call not found");
      }

      if (callInfo.receiver !== userEmail) {
        throw new Error("User not authorized to accept this call");
      }

      if (callInfo.status !== 'ringing') {
        throw new Error("Call cannot be accepted in current state");
      }

      // Update call status
      callInfo.status = 'connected';
      callInfo.startTime = new Date();

      console.log(`📞 Call accepted: ${callId} by ${userEmail}`);

      // Notify caller that call was accepted
      const callerSocket = await getSocketByEmail(callInfo.caller, ioServer);
      if (callerSocket) {
        callerSocket.emit('call-accepted', {
          callId,
          accepter: userEmail,
          accepterName: userEmail.split('@')[0],
          status: 'connected',
          timestamp: new Date(),
        });
      }

      return {
        success: true,
        callId,
        message: "Call accepted successfully"
      };

    } catch (error) {
      console.error(`❌ Error accepting call:`, error.message);
      return {
        success: false,
        error: error.message
      };
    }
  }

  // Reject an incoming call
  async rejectCall(callId, userEmail, ioServer) {
    try {
      const callInfo = this.activeCalls.get(callId);
      if (!callInfo) {
        throw new Error("Call not found");
      }

      if (callInfo.receiver !== userEmail) {
        throw new Error("User not authorized to reject this call");
      }

      console.log(`📞 Call rejected: ${callId} by ${userEmail}`);

      // Update call status
      callInfo.status = 'rejected';
      callInfo.endTime = new Date();

      // Notify caller that call was rejected
      const callerSocket = await getSocketByEmail(callInfo.caller, ioServer);
      if (callerSocket) {
        callerSocket.emit('call-rejected', {
          callId,
          rejecter: userEmail,
          rejecterName: userEmail.split('@')[0],
          status: 'rejected',
          timestamp: new Date(),
        });
      }

      // Clean up call after delay
      setTimeout(() => {
        this.endCall(callId, ioServer);
      }, 1000);

      return {
        success: true,
        callId,
        message: "Call rejected successfully"
      };

    } catch (error) {
      console.error(`❌ Error rejecting call:`, error.message);
      return {
        success: false,
        error: error.message
      };
    }
  }

  // End an active call
  async endCall(callId, userEmail, ioServer) {
    try {
      const callInfo = this.activeCalls.get(callId);
      if (!callInfo) {
        throw new Error("Call not found");
      }

      // Check if user is part of this call
      if (callInfo.caller !== userEmail && callInfo.receiver !== userEmail) {
        throw new Error("User not authorized to end this call");
      }

      console.log(`📞 Call ended: ${callId} by ${userEmail}`);

      // Update call info
      callInfo.status = 'ended';
      callInfo.endTime = new Date();
      if (callInfo.startTime) {
        callInfo.duration = Math.floor((callInfo.endTime - callInfo.startTime) / 1000); // Duration in seconds
      }

      // Get room ID
      const roomId = callInfo.roomId;

      // Notify all participants in the room
      const participants = this.callRooms.get(roomId) || [];
      for (const participantEmail of participants) {
        const participantSocket = await getSocketByEmail(participantEmail, ioServer);
        if (participantSocket) {
          participantSocket.emit('call-ended', {
            callId,
            endedBy: userEmail,
            endedByName: userEmail.split('@')[0],
            status: 'ended',
            duration: callInfo.duration,
            timestamp: new Date(),
          });
        }
      }

      // Leave room for all participants
      const roomSockets = await ioServer.in(roomId).fetchSockets();
      roomSockets.forEach(socket => {
        socket.leave(roomId);
      });

      // Clean up
      this.callRooms.delete(roomId);
      this.activeCalls.delete(callId);

      return {
        success: true,
        callId,
        duration: callInfo.duration,
        message: "Call ended successfully"
      };

    } catch (error) {
      console.error(`❌ Error ending call:`, error.message);
      return {
        success: false,
        error: error.message
      };
    }
  }

  // Get user's active call
  getUserActiveCall(userEmail) {
    for (const [callId, callInfo] of this.activeCalls.entries()) {
      if ((callInfo.caller === userEmail || callInfo.receiver === userEmail) && 
          callInfo.status !== 'ended' && callInfo.status !== 'rejected') {
        return {
          callId,
          ...callInfo
        };
      }
    }
    return null;
  }

  // Find if user is in any active call
  findUserActiveCall(userEmail) {
    for (const [callId, callInfo] of this.activeCalls.entries()) {
      if ((callInfo.caller === userEmail || callInfo.receiver === userEmail) && 
          callInfo.status !== 'ended' && callInfo.status !== 'rejected') {
        return callInfo;
      }
    }
    return null;
  }

  // Get all active calls
  getAllActiveCalls() {
    const activeCalls = [];
    for (const [callId, callInfo] of this.activeCalls.entries()) {
      if (callInfo.status !== 'ended' && callInfo.status !== 'rejected') {
        activeCalls.push({
          callId,
          ...callInfo
        });
      }
    }
    return activeCalls;
  }

  // Get call statistics
  getCallStats() {
    const stats = {
      totalCalls: this.activeCalls.size,
      activeCalls: 0,
      completedCalls: 0,
      rejectedCalls: 0,
      averageDuration: 0
    };

    let totalDuration = 0;
    let completedCount = 0;

    for (const [callId, callInfo] of this.activeCalls.entries()) {
      if (callInfo.status === 'ended') {
        completedCount++;
        if (callInfo.duration) {
          totalDuration += callInfo.duration;
        }
      } else if (callInfo.status === 'rejected') {
        stats.rejectedCalls++;
      } else if (callInfo.status === 'connected' || callInfo.status === 'ringing') {
        stats.activeCalls++;
      }
    }

    stats.completedCalls = completedCount;
    stats.averageDuration = completedCount > 0 ? Math.floor(totalDuration / completedCount) : 0;

    return stats;
  }

  // Generate unique call ID
  generateCallId(callerEmail, receiverEmail) {
    const timestamp = Date.now();
    const hash = Buffer.from(`${callerEmail}-${receiverEmail}-${timestamp}`).toString('base64');
    return `call_${hash.substring(0, 16)}`;
  }

  // Generate unique room ID
  generateRoomId(callId) {
    return `room_${callId}`;
  }

  // Clean up old inactive calls (call this periodically)
  cleanupInactiveCalls() {
    const now = Date.now();
    const inactiveThreshold = 5 * 60 * 1000; // 5 minutes

    for (const [callId, callInfo] of this.activeCalls.entries()) {
      if (callInfo.status === 'ringing' && 
          (now - new Date(callInfo.startTime).getTime()) > inactiveThreshold) {
        
        console.log(`🧹 Cleaning up inactive call: ${callId}`);
        
        // Update call status
        callInfo.status = 'timeout';
        callInfo.endTime = new Date();
        
        // Clean up room
        const roomId = callInfo.roomId;
        this.callRooms.delete(roomId);
        this.activeCalls.delete(callId);
      }
    }
  }
}

module.exports = new CallingController();
