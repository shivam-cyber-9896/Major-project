const admin = require('./firebase_admin');

async function testFirebaseConnection() {
  try {
    console.log('Testing Firebase connection...');
    
    // Test 1: Check if Firebase is initialized
    if (admin.apps.length > 0) {
      console.log('✅ Firebase Admin SDK initialized successfully');
    } else {
      console.log('❌ Firebase Admin SDK not initialized');
      return;
    }

    // Test 2: Try to list users (this tests authentication)
    try {
      const listUsersResult = await admin.auth().listUsers(1);
      console.log('✅ Firebase Auth connection successful');
      console.log(`Total users in project: ${listUsersResult.users.length}`);
    } catch (error) {
      console.log('❌ Firebase Auth connection failed:', error.message);
    }

    // Test 3: Get project info
    try {
      const projectInfo = admin.app().options;
      console.log('✅ Project ID:', projectInfo.credential.projectId);
    } catch (error) {
      console.log('❌ Could not get project info:', error.message);
    }

    console.log('\n🔥 Firebase configuration test completed!');
    
  } catch (error) {
    console.error('❌ Firebase connection test failed:', error);
  }
}

testFirebaseConnection();
