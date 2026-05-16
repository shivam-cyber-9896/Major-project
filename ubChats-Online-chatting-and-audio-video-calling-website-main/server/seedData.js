const mongoose = require('mongoose');
const Inbox = require('./models/inboxModel');

// Sample data for chat conversations - using same email to avoid Firebase lookup issues
const sampleInboxes = [
  {
    belongs_to: ['shivamkhatri98960@gmail.com', 'test.user@example.com'],
    messages: [
      {
        message: 'Hey there! How are you doing?',
        sender: 'shivamkhatri98960@gmail.com',
        data: new Date('2024-01-15T10:00:00Z')
      },
      {
        message: 'Hi! I\'m doing great, thanks for asking!',
        sender: 'test.user@example.com',
        data: new Date('2024-01-15T10:05:00Z')
      },
      {
        message: 'Want to test this chat application?',
        sender: 'shivamkhatri98960@gmail.com',
        data: new Date('2024-01-15T10:10:00Z')
      },
      {
        message: 'Sure! Let\'s test it together.',
        sender: 'test.user@example.com',
        data: new Date('2024-01-15T10:15:00Z')
      }
    ]
  },
  {
    belongs_to: ['shivamkhatri98960@gmail.com', 'demo.user@example.com'],
    messages: [
      {
        message: 'Hello! This is a test message.',
        sender: 'demo.user@example.com',
        data: new Date('2024-01-14T14:30:00Z')
      },
      {
        message: 'Hi! I received your message.',
        sender: 'shivamkhatri98960@gmail.com',
        data: new Date('2024-01-14T14:35:00Z')
      },
      {
        message: 'Great! The chat is working perfectly.',
        sender: 'demo.user@example.com',
        data: new Date('2024-01-14T14:40:00Z')
      }
    ]
  },
  {
    belongs_to: ['shivamkhatri98960@gmail.com', 'sample.user@example.com'],
    messages: [
      {
        message: 'Welcome to ubChats!',
        sender: 'sample.user@example.com',
        data: new Date('2024-01-13T09:00:00Z')
      },
      {
        message: 'Thank you! This looks amazing.',
        sender: 'shivamkhatri98960@gmail.com',
        data: new Date('2024-01-13T09:15:00Z')
      },
      {
        message: 'Feel free to explore all the features!',
        sender: 'sample.user@example.com',
        data: new Date('2024-01-13T09:30:00Z')
      }
    ]
  }
];

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect('mongodb://127.0.0.1:27017/ub-chats');
    console.log('Connected to MongoDB');

    // Clear existing data
    await Inbox.deleteMany({});
    console.log('Cleared existing inboxes');

    // Insert sample data
    const insertedInboxes = await Inbox.insertMany(sampleInboxes);
    console.log(`Inserted ${insertedInboxes.length} sample inboxes`);

    // Display what was inserted
    insertedInboxes.forEach((inbox, index) => {
      console.log(`\n--- Inbox ${index + 1} ---`);
      console.log('Participants:', inbox.belongs_to.join(', '));
      console.log('Messages:', inbox.messages.length);
      inbox.messages.forEach((msg, msgIndex) => {
        console.log(`  ${msgIndex + 1}. ${msg.sender}: ${msg.message}`);
      });
    });

    console.log('\n✅ Sample data seeded successfully!');
  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
}

// Run the seed function
seedDatabase();
