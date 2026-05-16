const Inbox = require("../models/inboxModel");
const { getUserByEmail } = require("./userController");
const { getSocketByEmail } = require("./socketController");

const createInbox = async ({ sender, receiver, receiverDisplayName }) => {
  try {
    if (!sender || !receiver) {
      throw new Error("Sender and receiver emails are required");
    }
    
    if (!sender.includes('@') || !receiver.includes('@')) {
      throw new Error("Valid email addresses are required");
    }
    
    if (sender === receiver) {
      throw new Error("Cannot create inbox with same email");
    }
    
    // Check if inbox already exists
    const existingInbox = await Inbox.findOne({
      belongs_to: { $all: [sender, receiver], $size: 2 }
    });
    
    if (existingInbox) {
      console.log(`Inbox already exists between ${sender} and ${receiver}`);
      return {
        inboxId: existingInbox._id.toHexString(),
        userEmail: receiver,
        userDisplayName: receiverDisplayName || receiver,
      };
    }
    
    const inbox = await Inbox.create({
      belongs_to: [sender, receiver],
    });
    
    console.log(`✅ Created new inbox between ${sender} and ${receiver}`);
    
    return {
      inboxId: inbox._id.toHexString(),
      userEmail: receiver,
      userDisplayName: receiverDisplayName || receiver,
    };
  } catch (error) {
    console.error("❌ Error creating inbox:", error.message);
    throw new Error(`Failed to create inbox: ${error.message}`);
  }
};

const getInboxListWithOverView = async (email, ioServer) => {
  try {
    if (!email || !email.includes('@')) {
      throw new Error("Valid email is required");
    }
    
    let inboxListWithOverView = await Inbox.find({
      belongs_to: {
        $elemMatch: {
          $eq: email,
        },
      },
    }).slice("messages", -1).sort({ "messages.data": -1 });

    inboxListWithOverView = await Promise.all(
      inboxListWithOverView.map(async (inbox) => {
        try {
          const otherUserEmail = inbox.belongs_to.find((e) => e !== email);
          if (!otherUserEmail) {
            console.warn(`⚠️ No other user found in inbox ${inbox._id}`);
            return null;
          }
          
          const user = await getUserByEmail(otherUserEmail);
          if (!user) {
            console.warn(`⚠️ User not found: ${otherUserEmail}`);
            return {
              inboxId: inbox._id.toHexString(),
              userEmail: otherUserEmail,
              userDisplayName: otherUserEmail,
              lastMessage: inbox?.messages[0]?.message || "No messages yet",
              lastMessageDate: inbox?.messages[0]?.data || new Date(),
            };
          }
          
          return {
            inboxId: inbox._id.toHexString(),
            userEmail: user.email,
            userDisplayName: user.displayName || user.email,
            lastMessage: inbox?.messages[0]?.message || "No messages yet",
            lastMessageDate: inbox?.messages[0]?.data || new Date(),
          };
        } catch (userError) {
          console.error(`❌ Error processing inbox ${inbox._id}:`, userError.message);
          return null;
        }
      })
    );
    
    // Filter out null results and sort by last message date
    inboxListWithOverView = inboxListWithOverView.filter(Boolean);

    inboxListWithOverView = await Promise.all(
      inboxListWithOverView.map(async (inboxWithOverview) => {
        try {
          const socket = await getSocketByEmail(
            inboxWithOverview.userEmail,
            ioServer
          );
          return {
            ...inboxWithOverview,
            status: !!socket?.connected,
          };
        } catch (socketError) {
          console.error(`⚠️ Socket check error for ${inboxWithOverview.userEmail}:`, socketError.message);
          return {
            ...inboxWithOverview,
            status: false,
          };
        }
      })
    );

    console.log(`📱 Found ${inboxListWithOverView.length} inboxes for ${email}`);
    return inboxListWithOverView;
  } catch (error) {
    console.error(`❌ Error fetching inbox list for ${email}:`, error.message);
    throw new Error(`Failed to fetch inbox list: ${error.message}`);
  }
};

const getMessages = async (inboxId) => {
  try {
    if (!inboxId) {
      throw new Error("Inbox ID is required");
    }
    
    const inbox = await Inbox.findById(inboxId);
    if (!inbox) {
      throw new Error("Inbox not found");
    }
    
    return inbox.messages || [];
  } catch (error) {
    console.error(`❌ Error fetching messages for inbox ${inboxId}:`, error.message);
    throw new Error(`Failed to fetch messages: ${error.message}`);
  }
};

const postMessage = async ({ _id, sender, message }) => {
  try {
    if (!_id || !sender || !message) {
      throw new Error("Inbox ID, sender, and message are required");
    }
    
    if (!sender.includes('@')) {
      throw new Error("Valid sender email is required");
    }
    
    if (message.trim().length === 0) {
      throw new Error("Message cannot be empty");
    }
    
    const inbox = await Inbox.findById(_id);
    if (!inbox) {
      throw new Error("Inbox not found");
    }
    
    // Check if sender is part of this inbox
    if (!inbox.belongs_to.includes(sender)) {
      throw new Error("Sender is not authorized to post in this inbox");
    }
    
    const newMessage = {
      message: message.trim(),
      sender,
      data: new Date(),
    };
    
    inbox.messages.push(newMessage);
    await inbox.save();
    
    console.log(`📤 Message posted in inbox ${_id} by ${sender}`);
    return inbox.messages[inbox.messages.length - 1];
  } catch (error) {
    console.error(`❌ Error posting message to inbox ${_id}:`, error.message);
    throw new Error(`Failed to post message: ${error.message}`);
  }
};

const getReceiverEmail = async (inboxId, senderEmail) => {
  try {
    if (!inboxId || !senderEmail) {
      throw new Error("Inbox ID and sender email are required");
    }
    
    const inbox = await Inbox.findById(inboxId);
    if (!inbox) {
      throw new Error("Inbox not found");
    }
    
    const receiverEmail = inbox.belongs_to.find((email) => email !== senderEmail);
    if (!receiverEmail) {
      throw new Error("Receiver not found in inbox");
    }
    
    return receiverEmail;
  } catch (error) {
    console.error(`❌ Error getting receiver email for inbox ${inboxId}:`, error.message);
    throw new Error(`Failed to get receiver: ${error.message}`);
  }
};

module.exports = {
  getInboxListWithOverView,
  getMessages,
  postMessage,
  createInbox,
  getReceiverEmail,
};
