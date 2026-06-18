// Load environment variables first
require('dotenv').config();

const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");
const app = express();
const server = http.createServer(app);
const admin = require("./firebase_admin");

const Inbox = require("./models/inboxModel");

const {
  getAllUsersList,
  getUserByEmail,
} = require("./controllers/userController");

const {
  createInbox,
  getInboxListWithOverView,
  getMessages,
  postMessage,
  getReceiverEmail,
} = require("./controllers/inboxController");

const { getSocketByEmail } = require("./controllers/socketController");
const callingController = require("./controllers/callingController");
const aiRoutes = require("./routes/aiRoutes");

const ioServer = new Server(server, {
  cors: {
    origin: ["http://localhost:5173", "http://127.0.0.1:5173"],
  },
});

const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
if (port !== 3000) {
  app.use(express.static("public"));
}

// AI Assistant Routes
app.use("/api/ai", aiRoutes);

const mongoose = require("mongoose");

let inMemoryStorage = {};

main()
  .then(() => console.log("✅ Database connection successful!"))
  .catch((err) => {
    console.error("❌ Database connection failed:", err.message);
    console.warn("Starting server with in-memory storage (limited functionality)");
    inMemoryStorage = {
      inboxList: [],
      messages: {},
    };
  });

async function main() {
  try {
    // Connect to local MongoDB with connection options
    await mongoose.connect('mongodb://127.0.0.1:27017/ub-chats', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 5000, // Timeout after 5s instead of 30s
      maxPoolSize: 10, // Maintain up to 10 socket connections
    });
    console.log("✅ Connected to MongoDB at localhost:27017/ub-chats");
  } catch (error) {
    console.error("❌ MongoDB connection error:", error.message);
    throw error;
  }
}

ioServer.on("connection", async (socket) => {
  let inboxIds = [];
  try {
    console.log(`🔗 User connected: ${socket.handshake.auth.email}`);
    
    inboxIds = (
      await getInboxListWithOverView(socket.handshake.auth.email, ioServer)
    ).map((inbox) => inbox.inboxId);
    
    socket.join(inboxIds);
    socket.to(inboxIds).emit("user-online", socket.handshake.auth.email);
    
    console.log(`📱 User ${socket.handshake.auth.email} joined ${inboxIds.length} inbox(es)`);
  } catch (error) {
    console.error(`❌ Error during socket connection for ${socket.handshake.auth.email}:`, error.message);
    socket.emit("error", { message: "Failed to join chat rooms" });
  }

  socket.on("user-typing", async (inboxId, senderEmail) => {
    socket.to(inboxId).emit("user-typing", inboxId);
  });

  socket.on("user-not-typing", async (inboxId, senderEmail) => {
    socket.to(inboxId).emit("user-not-typing", inboxId);
  });

  // WebRTC calling signal handling
  socket.on("call-signal", async (signal) => {
    try {
      console.log(`📞 Call signal from ${signal.sender} to ${signal.receiver}: ${signal.type}`);
      
      // Find the receiver's socket and forward the signal
      const receiverSocket = await getSocketByEmail(signal.receiver, ioServer);
      
      if (receiverSocket) {
        receiverSocket.emit("call-signal", {
          ...signal,
          sender: socket.handshake.auth.email
        });
        console.log(`📞 Signal forwarded to ${signal.receiver}`);
      } else {
        // Receiver not online, notify sender
        socket.emit("call-user-offline", {
          receiver: signal.receiver,
          message: "User is not online"
        });
        console.log(`📞 Receiver ${signal.receiver} is offline`);
      }
    } catch (error) {
      console.error(`❌ Error handling call signal:`, error.message);
      socket.emit("call-error", { message: "Failed to process call signal" });
    }
  });

  socket.on("call-user", async (data) => {
    try {
      const { receiverEmail } = data;
      console.log(`📞 ${socket.handshake.auth.email} is calling ${receiverEmail}`);
      
      // Check if receiver is online
      const receiverSocket = await getSocketByEmail(receiverEmail, ioServer);
      
      if (receiverSocket) {
        // Send incoming call notification to receiver
        receiverSocket.emit("incoming-call", {
          caller: socket.handshake.auth.email,
          callerName: socket.handshake.auth.email.split('@')[0],
          timestamp: new Date()
        });
        
        // Notify caller that user is being called
        socket.emit("call-initiated", {
          receiver: receiverEmail,
          status: "ringing"
        });
        
        console.log(`📞 Call initiated to ${receiverEmail}`);
      } else {
        // Receiver is offline
        socket.emit("call-user-offline", {
          receiver: receiverEmail,
          message: "User is not available for calling"
        });
        console.log(`📞 ${receiverEmail} is offline`);
      }
    } catch (error) {
      console.error(`❌ Error initiating call:`, error.message);
      socket.emit("call-error", { message: "Failed to initiate call" });
    }
  });

  socket.on("call-accepted", async (data) => {
    try {
      const { callerEmail } = data;
      console.log(`📞 ${socket.handshake.auth.email} accepted call from ${callerEmail}`);
      
      // Notify caller that call was accepted
      const callerSocket = await getSocketByEmail(callerEmail, ioServer);
      if (callerSocket) {
        callerSocket.emit("call-accepted", {
          receiver: socket.handshake.auth.email,
          status: "accepted"
        });
      }
    } catch (error) {
      console.error(`❌ Error handling call acceptance:`, error.message);
    }
  });

  socket.on("call-rejected", async (data) => {
    try {
      const { callerEmail } = data;
      console.log(`� ${socket.handshake.auth.email} rejected call from ${callerEmail}`);
      
      // Notify caller that call was rejected
      const callerSocket = await getSocketByEmail(callerEmail, ioServer);
      if (callerSocket) {
        callerSocket.emit("call-rejected", {
          receiver: socket.handshake.auth.email,
          status: "rejected"
        });
      }
    } catch (error) {
      console.error(`❌ Error handling call rejection:`, error.message);
    }
  });

  socket.on("call-ended", async (data) => {
    try {
      const { otherUserEmail } = data;
      console.log(`📞 ${socket.handshake.auth.email} ended call with ${otherUserEmail}`);
      
      // Notify other user that call ended
      const otherUserSocket = await getSocketByEmail(otherUserEmail, ioServer);
      if (otherUserSocket) {
        otherUserSocket.emit("call-ended", {
          from: socket.handshake.auth.email,
          status: "ended"
        });
      }
    } catch (error) {
      console.error(`❌ Error handling call end:`, error.message);
    }
  });

  socket.on("disconnect", () => {
    try {
      console.log(`�� User disconnected: ${socket.handshake.auth.email}`);
      socket.to(inboxIds).emit("user-offline", socket.handshake.auth.email);
      socket.leave(inboxIds);
      
      // Notify any ongoing calls that this user disconnected
      socket.broadcast.emit("call-ended", {
        from: socket.handshake.auth.email,
        status: "disconnected"
      });
    } catch (error) {
      console.error(`❌ Error during socket disconnect:`, error.message);
    }
  });
});

app.get("/api/inbox_list_with_overview/:email", async (req, res) => {
  try {
    const { email } = req.params;
    
    if (!email || !email.includes('@')) {
      return res.status(400).json({ error: "Valid email is required" });
    }
    
    const inboxListWithOverView = await getInboxListWithOverView(email, ioServer);
    res.json(inboxListWithOverView);
  } catch (error) {
    console.error("❌ Error fetching inbox list:", error.message);
    res.status(500).json({ error: "Failed to fetch inbox list" });
  }
});

app.get("/api/messages/:inboxId", async (req, res) => {
  try {
    const { inboxId } = req.params;
    
    if (!inboxId) {
      return res.status(400).json({ error: "Inbox ID is required" });
    }
    
    const messages = await getMessages(inboxId);
    res.json(messages);
  } catch (error) {
    console.error("❌ Error fetching messages:", error.message);
    res.status(500).json({ error: "Failed to fetch messages" });
  }
});

app.post("/api/inboxes/inbox", async (req, res) => {
  try {
    const { sender, receiver } = req.body;
    
    if (!sender || !receiver) {
      return res.status(400).json({ error: "Sender and receiver emails are required" });
    }
    
    if (!sender.includes('@') || !receiver.includes('@')) {
      return res.status(400).json({ error: "Valid email addresses are required" });
    }
    
    const inboxWithOverview = await createInbox(req.body);
    const senderSocket = await getSocketByEmail(sender, ioServer);
    
    try {
      if (senderSocket) {
        senderSocket.join(inboxWithOverview.inboxId);
        console.log(`📨 Sender ${sender} joined inbox ${inboxWithOverview.inboxId}`);
      }
    } catch (socketError) {
      console.error("⚠️ Socket join error:", socketError.message);
    }
    
    res.json(inboxWithOverview);
  } catch (error) {
    console.error("❌ Error fetching user:", error.message);
    res.status(500).json({ error: "Failed to fetch user information" });
  }
});

app.get("/api/get_receiver_email/:inboxId/:senderEmail", async (req, res) => {
  try {
    const { inboxId, senderEmail } = req.params;
    
    if (!inboxId || !senderEmail) {
      return res.status(400).json({ error: "Inbox ID and sender email are required" });
    }
    
    const receiverEmail = await getReceiverEmail(inboxId, senderEmail);
    res.json({ receiverEmail });
  } catch (error) {
    console.error("❌ Error getting receiver email:", error.message);
    res.status(500).json({ error: "Failed to get receiver email" });
  }
});

// Calling API endpoints
app.post("/api/call/initiate", async (req, res) => {
  try {
    const { callerEmail, receiverEmail } = req.body;
    
    if (!callerEmail || !receiverEmail) {
      return res.status(400).json({ error: "Caller and receiver emails are required" });
    }
    
    const result = await callingController.initiateCall(callerEmail, receiverEmail, ioServer);
    
    if (result.success) {
      res.json(result);
    } else {
      res.status(400).json(result);
    }
  } catch (error) {
    console.error("❌ Error initiating call:", error.message);
    res.status(500).json({ error: "Failed to initiate call" });
  }
});

app.post("/api/call/accept", async (req, res) => {
  try {
    const { callId, userEmail } = req.body;
    
    if (!callId || !userEmail) {
      return res.status(400).json({ error: "Call ID and user email are required" });
    }
    
    const result = await callingController.acceptCall(callId, userEmail, ioServer);
    
    if (result.success) {
      res.json(result);
    } else {
      res.status(400).json(result);
    }
  } catch (error) {
    console.error("❌ Error accepting call:", error.message);
    res.status(500).json({ error: "Failed to accept call" });
  }
});

app.post("/api/call/reject", async (req, res) => {
  try {
    const { callId, userEmail } = req.body;
    
    if (!callId || !userEmail) {
      return res.status(400).json({ error: "Call ID and user email are required" });
    }
    
    const result = await callingController.rejectCall(callId, userEmail, ioServer);
    
    if (result.success) {
      res.json(result);
    } else {
      res.status(400).json(result);
    }
  } catch (error) {
    console.error("❌ Error rejecting call:", error.message);
    res.status(500).json({ error: "Failed to reject call" });
  }
});

app.post("/api/call/end", async (req, res) => {
  try {
    const { callId, userEmail } = req.body;
    
    if (!callId || !userEmail) {
      return res.status(400).json({ error: "Call ID and user email are required" });
    }
    
    const result = await callingController.endCall(callId, userEmail, ioServer);
    
    if (result.success) {
      res.json(result);
    } else {
      res.status(400).json(result);
    }
  } catch (error) {
    console.error("❌ Error ending call:", error.message);
    res.status(500).json({ error: "Failed to end call" });
  }
});

app.get("/api/call/active/:userEmail", async (req, res) => {
  try {
    const { userEmail } = req.params;
    
    if (!userEmail) {
      return res.status(400).json({ error: "User email is required" });
    }
    
    const activeCall = callingController.getUserActiveCall(userEmail);
    res.json({ activeCall });
  } catch (error) {
    console.error("❌ Error getting active call:", error.message);
    res.status(500).json({ error: "Failed to get active call" });
  }
});

app.get("/api/call/stats", async (req, res) => {
  try {
    const stats = callingController.getCallStats();
    res.json(stats);
  } catch (error) {
    console.error("❌ Error getting call stats:", error.message);
    res.status(500).json({ error: "Failed to get call stats" });
  }
});

app.post("/api/messages/message", async (req, res) => {
  try {
    const { _id, sender, message } = req.body;
    
    if (!_id || !sender || !message) {
      return res.status(400).json({ error: "Inbox ID, sender, and message are required" });
    }
    
    if (!sender.includes('@')) {
      return res.status(400).json({ error: "Valid sender email is required" });
    }
    
    const savedMessage = await postMessage(req.body);
    const receiverEmail = await getReceiverEmail(_id, sender);
    
    if (!receiverEmail) {
      return res.status(404).json({ error: "Receiver not found" });
    }
    
    const senderSocket = await getSocketByEmail(sender, ioServer);
    const receiverSocket = await getSocketByEmail(receiverEmail, ioServer);
    
    try {
      let sockets = await ioServer.in(_id).fetchSockets();
      
      if (sockets.length < 1) {
        if (senderSocket) senderSocket.join(_id);
        if (receiverSocket) receiverSocket.join(_id);
      } else if (sockets.length === 1) {
        if (receiverSocket) receiverSocket.join(_id);
      }
      
      if (senderSocket) {
        senderSocket.to(_id).emit("new-message", savedMessage);
        console.log(`📤 Message sent from ${sender} to ${receiverEmail}`);
      }
    } catch (socketError) {
      console.error("⚠️ Socket message emission error:", socketError.message);
    }
    
    res.json(savedMessage);
  } catch (error) {
    console.error("❌ Error posting message:", error.message);
    res.status(500).json({ error: "Failed to post message" });
  }
});

app.get("/api/users/non_connected_users/:email", async (req, res) => {
  try {
    const { email } = req.params;
    
    if (!email || !email.includes('@')) {
      return res.status(400).json({ error: "Valid email is required" });
    }
    
    const user = await getUserByEmail(email);
    if (user) {
      res.json([
        {
          userEmail: user.email,
          userDisplayName: user.displayName || user.email,
        },
      ]);
    } else {
      res.json([]);
    }
  } catch (error) {
    console.error("❌ Error fetching user:", error.message);
    res.status(500).json({ error: "Failed to fetch user information" });
  }
});

// app.get("/api/inbox-details", async (req, res) => {
//   const user = await getUserByEmail(req.query["user-email"]);
//   res.json({
//     userEmail: user.email,
//   });
// });

server.listen(port, () => {
  console.log(`🚀 Server running on port ${port}`);
  console.log(`🌐 Client should connect to: http://localhost:5173`);
});

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  console.error('❌ Uncaught Exception:', error);
  process.exit(1);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (reason, promise) => {
  console.error('❌ Unhandled Rejection at:', promise, 'reason:', reason);
  process.exit(1);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('🔄 SIGTERM received, shutting down gracefully');
  mongoose.connection.close(() => {
    console.log('📴 MongoDB connection closed');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  console.log('\n🔄 SIGINT received, shutting down gracefully');
  mongoose.connection.close(() => {
    console.log('📴 MongoDB connection closed');
    process.exit(0);
  });
});

// Periodic cleanup of inactive calls
setInterval(() => {
  callingController.cleanupInactiveCalls();
}, 60000); // Every minute
