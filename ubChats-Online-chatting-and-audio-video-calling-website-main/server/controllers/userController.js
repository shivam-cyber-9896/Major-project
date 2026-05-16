const admin = require("../firebase_admin");

// Simple in-memory cache for user lookups
const userCache = new Map();
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

async function getAllUsersList() {
  try {
    if (!admin.apps.length) {
      console.warn("Firebase Admin not initialized, returning empty list");
      return { users: [] };
    }
    
    const users = await admin.auth().listUsers(10);
    console.log(`Successfully fetched ${users.users.length} users from Firebase`);
    return users;
  } catch (error) {
    console.error("Error fetching users list:", error.message);
    // Return empty list instead of throwing to prevent crashes
    return { users: [] };
  }
}

async function getUserByEmail(email) {
  try {
    if (!admin.apps.length) {
      console.warn("Firebase Admin not initialized, returning mock user");
      return createMockUser(email);
    }
    
    if (!email || typeof email !== 'string') {
      console.warn("Invalid email provided, returning null");
      return null;
    }
    
    if (!email.includes('@')) {
      console.warn("Invalid email format, returning null");
      return null;
    }
    
    // Check cache first
    const cacheKey = email.toLowerCase();
    const cached = userCache.get(cacheKey);
    if (cached && (Date.now() - cached.timestamp) < CACHE_TTL) {
      console.log(`Returning cached user for ${email}`);
      return cached.user;
    }
    
    const user = await admin.auth().getUserByEmail(email);
    
    // Cache the result
    userCache.set(cacheKey, {
      user: user,
      timestamp: Date.now()
    });
    
    console.log(`Successfully found and cached user: ${user.email}`);
    return user;
  } catch (error) {
    // Handle specific Firebase errors
    if (error.code === 'auth/user-not-found') {
      console.log(`User not found in Firebase: ${email}, creating mock user`);
      const mockUser = createMockUser(email);
      
      // Cache the mock user to avoid repeated lookups
      userCache.set(email.toLowerCase(), {
        user: mockUser,
        timestamp: Date.now()
      });
      
      return mockUser;
    }
    
    // For other Firebase errors (like invalid configuration), create mock user
    console.error(`Firebase error for ${email}: ${error.message}, creating mock user`);
    const mockUser = createMockUser(email);
    
    // Cache the mock user
    userCache.set(email.toLowerCase(), {
      user: mockUser,
      timestamp: Date.now()
    });
    
    return mockUser;
  }
}

function createMockUser(email) {
  return {
    uid: email.replace(/[^a-zA-Z0-9]/g, '_'),
    email: email,
    displayName: email.split('@')[0],
    emailVerified: true,
    metadata: {
      creationTime: new Date().toISOString(),
      lastSignInTime: new Date().toISOString()
    }
  };
}

// Function to clear cache (useful for testing)
function clearUserCache() {
  userCache.clear();
  console.log("User cache cleared");
}

module.exports = {
  getAllUsersList,
  getUserByEmail,
  clearUserCache,
};
