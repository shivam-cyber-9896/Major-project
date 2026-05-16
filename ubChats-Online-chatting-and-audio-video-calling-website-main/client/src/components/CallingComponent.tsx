import React, { useState, useEffect, useRef } from 'react';
import CallingService, { CallingState } from '../services/callingService';
import './CallingComponent.css';

interface CallingComponentProps {
  currentUserEmail: string;
  targetUserEmail: string;
  socket: any;
  isIncomingCall: boolean;
  onCallEnd: () => void;
  onCallAccept: () => void;
  onCallReject: () => void;
}

const CallingComponent: React.FC<CallingComponentProps> = ({
  targetUserEmail,
  socket,
  isIncomingCall,
  onCallEnd,
  onCallAccept,
  onCallReject
}) => {
  const [callingState, setCallingState] = useState<CallingState>({
    isInCall: false,
    isCalling: false,
    isReceivingCall: false,
    currentCall: null
  });
  const [isAudioMuted, setIsAudioMuted] = useState(false);
  const [isVideoMuted, setIsVideoMuted] = useState(false);
  const [callError, setCallError] = useState<string | null>(null);
  const [isInitializing, setIsInitializing] = useState(false);

  const localVideoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);
  const callingServiceRef = useRef<CallingService | null>(null);

  useEffect(() => {
    callingServiceRef.current = new CallingService();
    callingServiceRef.current.setVideoElements(
      localVideoRef.current!,
      remoteVideoRef.current!
    );

    // Setup socket listeners
    if (socket) {
      socket.on('call-signal', async (signal: any) => {
        if (callingServiceRef.current) {
          await callingServiceRef.current.handleSignal(signal);
        }
      });
    }

    return () => {
      if (callingServiceRef.current) {
        callingServiceRef.current.endCall();
      }
    };
  }, [socket]);

  const startCall = async () => {
    if (!callingServiceRef.current || !targetUserEmail) return;

    try {
      setIsInitializing(true);
      setCallError(null);
      
      await callingServiceRef.current.startCall(targetUserEmail, socket);
      
      setCallingState(prev => ({
        ...prev,
        isCalling: true
      }));
    } catch (error) {
      console.error('Failed to start call:', error);
      setCallError('Failed to start call. Please check your camera and microphone permissions.');
    } finally {
      setIsInitializing(false);
    }
  };

  const acceptCall = async () => {
    if (!callingServiceRef.current) return;

    try {
      setIsInitializing(true);
      setCallError(null);
      
      // Note: In a real implementation, you'd get the offer from the incoming call signal
      // For now, we'll simulate accepting a call
      onCallAccept();
      
      setCallingState(prev => ({
        ...prev,
        isReceivingCall: false,
        isInCall: true
      }));
    } catch (error) {
      console.error('Failed to accept call:', error);
      setCallError('Failed to accept call.');
    } finally {
      setIsInitializing(false);
    }
  };

  const rejectCall = () => {
    if (callingServiceRef.current) {
      callingServiceRef.current.endCall();
    }
    onCallReject();
    setCallingState(prev => ({
      ...prev,
      isReceivingCall: false
    }));
  };

  const endCall = () => {
    if (callingServiceRef.current) {
      callingServiceRef.current.endCall();
    }
    onCallEnd();
    setCallingState(prev => ({
      ...prev,
      isInCall: false,
      isCalling: false
    }));
  };

  const toggleAudio = () => {
    if (callingServiceRef.current) {
      const newState = callingServiceRef.current.toggleAudio();
      setIsAudioMuted(!newState);
    }
  };

  const toggleVideo = () => {
    if (callingServiceRef.current) {
      const newState = callingServiceRef.current.toggleVideo();
      setIsVideoMuted(!newState);
    }
  };

  if (!CallingService.isSupported()) {
    return (
      <div className="calling-not-supported">
        <h3>Calling Not Supported</h3>
        <p>Your browser doesn't support WebRTC calling features.</p>
        <p>Please use a modern browser like Chrome, Firefox, or Safari.</p>
      </div>
    );
  }

  return (
    <div className="calling-component">
      {/* Incoming Call Modal */}
      {isIncomingCall && (
        <div className="incoming-call-modal">
          <div className="incoming-call-content">
            <h3>Incoming Call</h3>
            <p>{targetUserEmail} is calling you...</p>
            <div className="incoming-call-buttons">
              <button 
                onClick={acceptCall}
                disabled={isInitializing}
                className="accept-call-btn"
              >
                {isInitializing ? 'Connecting...' : 'Accept'}
              </button>
              <button 
                onClick={rejectCall}
                className="reject-call-btn"
              >
                Reject
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Call Interface */}
      {(callingState.isInCall || callingState.isCalling) && (
        <div className="call-interface">
          <div className="video-container">
            <div className="video-wrapper">
              <video
                ref={localVideoRef}
                autoPlay
                muted
                playsInline
                className="local-video"
              />
              <div className="video-label">You</div>
            </div>
            <div className="video-wrapper">
              <video
                ref={remoteVideoRef}
                autoPlay
                playsInline
                className="remote-video"
              />
              <div className="video-label">{targetUserEmail}</div>
            </div>
          </div>

          <div className="call-controls">
            <button 
              onClick={toggleAudio}
              className={`control-btn ${isAudioMuted ? 'muted' : ''}`}
              title={isAudioMuted ? 'Unmute' : 'Mute'}
            >
              {isAudioMuted ? '🎤' : '🔇'}
            </button>
            
            <button 
              onClick={toggleVideo}
              className={`control-btn ${isVideoMuted ? 'muted' : ''}`}
              title={isVideoMuted ? 'Turn on video' : 'Turn off video'}
            >
              {isVideoMuted ? '📹' : '📷'}
            </button>
            
            <button 
              onClick={endCall}
              className="end-call-btn"
              title="End call"
            >
              📞
            </button>
          </div>

          {callingState.isCalling && (
            <div className="calling-status">
              <p>Calling {targetUserEmail}...</p>
            </div>
          )}
        </div>
      )}

      {/* Start Call Button */}
      {!callingState.isInCall && !callingState.isCalling && !isIncomingCall && (
        <div className="start-call-container">
          <button 
            onClick={startCall}
            disabled={isInitializing || !targetUserEmail}
            className="start-call-btn"
          >
            {isInitializing ? 'Initializing...' : '📞 Start Video Call'}
          </button>
        </div>
      )}

      {/* Error Display */}
      {callError && (
        <div className="call-error">
          <p>{callError}</p>
          <button onClick={() => setCallError(null)}>Dismiss</button>
        </div>
      )}
    </div>
  );
};

export default CallingComponent;
