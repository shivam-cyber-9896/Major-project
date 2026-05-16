async function getSocketByEmail(email, ioServer) {
  try {
    if (!email || !email.includes('@')) {
      console.warn(`Invalid email provided to getSocketByEmail: ${email}`);
      return null;
    }
    
    if (!ioServer) {
      console.warn('No ioServer provided to getSocketByEmail');
      return null;
    }
    
    const allSockets = await ioServer.fetchSockets();
    const socket = allSockets.find(
      (socket) => socket.handshake.auth && socket.handshake.auth.email === email
    );
    
    if (socket) {
      console.log(`Found active socket for ${email}`);
    } else {
      console.log(`No active socket found for ${email}`);
    }
    
    return socket || null;
  } catch (error) {
    console.error(`Error getting socket for ${email}:`, error.message);
    return null;
  }
}

module.exports = { getSocketByEmail };
