import React, { useState, useEffect, useRef } from 'react';
import Avatar from '../ui/Avatar';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import Modal from '../ui/Modal';
import CallingService from '../../services/callingService';

interface CallInterfaceProps {
  currentUserEmail: string;
  targetUserEmail: string;
  targetUserName?: string;
  socket: any;
  onCallEnd: () => void;
}

const CallInterface: React.FC<CallInterfaceProps> = ({
  targetUserEmail,
  targetUserName,
  socket,
  onCallEnd
}) => {
  const [callState, setCallState] = useState<'connecting' | 'ringing' | 'connected' | 'ended'>('connecting');
  const [isAudioMuted, setIsAudioMuted] = useState(false);
  const [isVideoMuted, setIsVideoMuted] = useState(false);
  const [callDuration, setCallDuration] = useState(0);
  const [showSettings, setShowSettings] = useState(false);
  const [callQuality] = useState<'excellent' | 'good' | 'poor'>('excellent');
  
  const localVideoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);
  const callingService = useRef<CallingService | null>(null);
  const timerRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    initializeCall();
    return () => {
      if (callingService.current) {
        callingService.current.endCall();
      }
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (callState === 'connected') {
      timerRef.current = setInterval(() => {
        setCallDuration(prev => prev + 1);
      }, 1000);
    } else if (timerRef.current) {
      clearInterval(timerRef.current);
    }
  }, [callState]);

  const initializeCall = async () => {
    try {
      callingService.current = new CallingService();
      
      // Initialize local media
      await callingService.current.initializeLocalMedia();
      
      // Set up video elements
      if (localVideoRef.current && callingService.current.localStream) {
        localVideoRef.current.srcObject = callingService.current.localStream;
      }

      // Start the call
      await callingService.current.startCall(targetUserEmail, socket);
      setCallState('ringing');

      // Listen for call acceptance
      socket.on('call-accepted', handleCallAccepted);
      socket.on('call-rejected', handleCallRejected);
      socket.on('call-ended', handleCallEnded);

    } catch (error) {
      console.error('Call initialization failed:', error);
      setCallState('ended');
    }
  };

  const handleCallAccepted = async () => {
    setCallState('connected');
    
    if (callingService.current && callingService.current.peerConnection) {
      // Set up remote video when available
      callingService.current.peerConnection.ontrack = (event: any) => {
        if (remoteVideoRef.current && event.streams[0]) {
          remoteVideoRef.current.srcObject = event.streams[0];
        }
      };
    }
  };

  const handleCallRejected = () => {
    setCallState('ended');
    setTimeout(onCallEnd, 2000);
  };

  const handleCallEnded = () => {
    setCallState('ended');
    setTimeout(onCallEnd, 1000);
  };

  const toggleAudio = () => {
    if (callingService.current) {
      callingService.current.toggleAudio();
      setIsAudioMuted(!isAudioMuted);
    }
  };

  const toggleVideo = () => {
    if (callingService.current) {
      callingService.current.toggleVideo();
      setIsVideoMuted(!isVideoMuted);
    }
  };

  const endCall = () => {
    if (callingService.current) {
      callingService.current.endCall();
    }
    socket.emit('call-ended', { callId: 'current-call' });
    setCallState('ended');
    setTimeout(onCallEnd, 1000);
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getQualityColor = () => {
    switch (callQuality) {
      case 'excellent': return 'text-green-500';
      case 'good': return 'text-yellow-500';
      case 'poor': return 'text-red-500';
      default: return 'text-gray-500';
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 flex items-center justify-center">
      {/* Call Interface */}
      <div className="relative w-full h-full max-w-7xl mx-auto">
        {/* Main Video Area */}
        <div className="relative h-full bg-black rounded-3xl overflow-hidden shadow-2xl">
          {/* Remote Video (Main) */}
          <video
            ref={remoteVideoRef}
            autoPlay
            playsInline
            className="w-full h-full object-cover"
          />
          
          {/* Local Video (Picture-in-Picture) */}
          <div className="absolute top-4 right-4 w-48 h-36 bg-gray-800 rounded-2xl shadow-xl overflow-hidden">
            <video
              ref={localVideoRef}
              autoPlay
              playsInline
              muted
              className="w-full h-full object-cover"
            />
            {isVideoMuted && (
              <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                <div className="text-white text-center">
                  <svg className="w-8 h-8 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  <p className="text-xs">Video Off</p>
                </div>
              </div>
            )}
          </div>

          {/* Call Header */}
          <div className="absolute top-0 left-0 right-0 p-6 bg-gradient-to-b from-black/60 to-transparent">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Avatar
                  name={targetUserName || targetUserEmail}
                  size="lg"
                  status={callState === 'connected' ? 'online' : 'away'}
                />
                <div>
                  <h3 className="text-white text-xl font-semibold">
                    {targetUserName || targetUserEmail}
                  </h3>
                  <div className="flex items-center space-x-2">
                    <Badge
                      variant={callState === 'connected' ? 'success' : 'warning'}
                      size="sm"
                    >
                      {callState === 'connecting' && 'Connecting...'}
                      {callState === 'ringing' && 'Ringing...'}
                      {callState === 'connected' && formatDuration(callDuration)}
                      {callState === 'ended' && 'Call Ended'}
                    </Badge>
                    {callState === 'connected' && (
                      <span className={`text-sm ${getQualityColor()}`}>
                        {callQuality.toUpperCase()}
                      </span>
                    )}
                  </div>
                </div>
              </div>
              
              <Button
                variant="ghost"
                onClick={() => setShowSettings(!showSettings)}
                className="text-white hover:bg-white/20"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </Button>
            </div>
          </div>

          {/* Call Controls */}
          <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/60 to-transparent">
            <div className="flex items-center justify-center space-x-4">
              <Button
                variant={isAudioMuted ? 'danger' : 'secondary'}
                size="lg"
                onClick={toggleAudio}
                className="w-14 h-14 rounded-full"
              >
                {isAudioMuted ? (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
                  </svg>
                ) : (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                  </svg>
                )}
              </Button>

              <Button
                variant="danger"
                size="lg"
                onClick={endCall}
                className="w-16 h-16 rounded-full"
              >
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 8l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2M5 3a2 2 0 00-2 2v1a6 6 0 006 6h1a6 6 0 006-6V5a2 2 0 00-2-2H5z" />
                </svg>
              </Button>

              <Button
                variant={isVideoMuted ? 'danger' : 'secondary'}
                size="lg"
                onClick={toggleVideo}
                className="w-14 h-14 rounded-full"
              >
                {isVideoMuted ? (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                ) : (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Settings Modal */}
      <Modal
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
        title="Call Settings"
        size="md"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Video Quality</label>
            <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>High (1080p)</option>
              <option>Medium (720p)</option>
              <option>Low (480p)</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Audio Device</label>
            <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>Default Microphone</option>
              <option>Headset Microphone</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Video Device</label>
            <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>Default Camera</option>
              <option>HD Webcam</option>
            </select>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default CallInterface;
