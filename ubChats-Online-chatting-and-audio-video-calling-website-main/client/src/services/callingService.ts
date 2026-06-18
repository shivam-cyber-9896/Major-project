// Removed unused import to fix TypeScript error

export interface CallSignal {
  type: 'offer' | 'answer' | 'ice-candidate' | 'call-ended' | 'call-accepted' | 'call-rejected';
  payload: any;
  sender: string;
  receiver: string;
  timestamp: Date;
}

export interface CallingState {
  isInCall: boolean;
  isCalling: boolean;
  isReceivingCall: boolean;
  currentCall: {
    id: string;
    remoteUser: string;
    startTime?: Date;
  } | null;
}

class CallingService {
  public localStream: MediaStream | null = null;
  public remoteStream: MediaStream | null = null;
  public peerConnection: RTCPeerConnection | null = null;
  public localVideoRef: HTMLVideoElement | null = null;
  public remoteVideoRef: HTMLVideoElement | null = null;
  public socket: any = null;
  public partnerEmail: string | null = null;
  public onConnectionStateChange: ((state: RTCPeerConnectionState) => void) | null = null;

  constructor() {
    this.setupPeerConnection();
  }

  // Initialize local media stream
  async initializeLocalMedia(video: boolean = true, audio: boolean = true): Promise<MediaStream> {
    try {
      const constraints = {
        video: video ? {
          width: { ideal: 1280 },
          height: { ideal: 720 }
        } : false,
        audio: audio
      };

      this.localStream = await navigator.mediaDevices.getUserMedia(constraints);
      
      // Attach to local video element immediately
      if (this.localVideoRef && this.localStream) {
        this.localVideoRef.srcObject = this.localStream;
      }
      
      return this.localStream;
    } catch (error) {
      console.error('Error accessing media devices:', error);
      throw new Error('Failed to access camera/microphone');
    }
  }

  // Setup WebRTC peer connection
  private setupPeerConnection(): void {
    // Clean up existing connection if any
    if (this.peerConnection) {
      this.peerConnection.close();
      this.peerConnection = null;
    }

    const configuration = {
      iceServers: [
        { urls: 'stun:stun.l.google.com:19302' },
        { urls: 'stun:stun1.l.google.com:19302' }
      ]
    };

    this.peerConnection = new RTCPeerConnection(configuration);

    this.peerConnection.onicecandidate = (event) => {
      if (event.candidate) {
        this.sendSignal({
          type: 'ice-candidate',
          payload: event.candidate,
          timestamp: new Date()
        });
      }
    };

    this.peerConnection.ontrack = (event) => {
      if (event.streams[0]) {
        this.remoteStream = event.streams[0];
        if (this.remoteVideoRef) {
          this.remoteVideoRef.srcObject = this.remoteStream;
        }
      }
    };

    this.peerConnection.onconnectionstatechange = () => {
      console.log('Connection state:', this.peerConnection?.connectionState);
      if (this.onConnectionStateChange && this.peerConnection) {
        this.onConnectionStateChange(this.peerConnection.connectionState);
      }
    };
  }

  // Start a call
  async startCall(receiverEmail: string, socket: any): Promise<void> {
    try {
      this.partnerEmail = receiverEmail;
      this.socket = socket;

      // Ensure we have a fresh peer connection
      this.setupPeerConnection();
      
      if (!this.localStream) {
        await this.initializeLocalMedia();
      }

      // Add local stream to peer connection
      if (this.localStream && this.peerConnection) {
        this.localStream.getTracks().forEach(track => {
          if (this.peerConnection && this.localStream && track) {
            this.peerConnection.addTrack(track, this.localStream);
          }
        });
      }

      // Create offer
      const offer = await this.peerConnection!.createOffer();
      await this.peerConnection!.setLocalDescription(offer);

      // Send offer to receiver
      this.sendSignal({
        type: 'offer',
        payload: offer,
        receiver: receiverEmail,
        timestamp: new Date()
      });

      console.log('Call started to:', receiverEmail);
    } catch (error) {
      console.error('Error starting call:', error);
      throw error;
    }
  }

  // Accept an incoming call
  async acceptCall(callerEmail: string, offer: any, socket: any): Promise<void> {
    try {
      this.partnerEmail = callerEmail;
      this.socket = socket;

      // Ensure we have a fresh peer connection
      this.setupPeerConnection();
      
      if (!this.localStream) {
        await this.initializeLocalMedia();
      }

      // Add local stream to peer connection
      if (this.localStream && this.peerConnection) {
        this.localStream.getTracks().forEach(track => {
          if (this.peerConnection && this.localStream && track) {
            this.peerConnection.addTrack(track, this.localStream);
          }
        });
      }

      // Set remote description and create answer
      await this.peerConnection!.setRemoteDescription(offer);
      const answer = await this.peerConnection!.createAnswer();
      await this.peerConnection!.setLocalDescription(answer);

      // Send answer back
      this.sendSignal({
        type: 'answer',
        payload: answer,
        timestamp: new Date()
      });

      console.log('Call accepted');
    } catch (error) {
      console.error('Error accepting call:', error);
      throw error;
    }
  }

  // Handle incoming signal
  async handleSignal(signal: CallSignal): Promise<void> {
    try {
      switch (signal.type) {
        case 'offer':
          await this.acceptCall(signal.sender, signal.payload, this.socket);
          break;
        case 'answer':
          await this.handleAnswer(signal.payload);
          break;
        case 'ice-candidate':
          await this.handleIceCandidate(signal.payload);
          break;
        case 'call-ended':
          this.endCall();
          break;
      }
    } catch (error) {
      console.error('Error handling signal:', error);
    }
  }

  private async handleAnswer(answer: any): Promise<void> {
    await this.peerConnection!.setRemoteDescription(answer);
  }

  private async handleIceCandidate(candidate: any): Promise<void> {
    await this.peerConnection!.addIceCandidate(candidate);
  }

  // Send WebRTC signal through socket
  private sendSignal(signal: Partial<CallSignal>): void {
    if (this.socket && this.partnerEmail) {
      this.socket.emit('call-signal', {
        ...signal,
        receiver: this.partnerEmail,
        sender: this.socket.auth?.email
      });
    }
  }

  // End current call
  endCall(): void {
    if (this.localStream) {
      this.localStream.getTracks().forEach(track => track.stop());
    }

    if (this.peerConnection) {
      this.peerConnection.close();
    }

    this.localStream = null;
    this.remoteStream = null;
    this.peerConnection = null;

    // Clear video elements
    if (this.localVideoRef) {
      this.localVideoRef.srcObject = null;
    }
    if (this.remoteVideoRef) {
      this.remoteVideoRef.srcObject = null;
    }

    // Notify other user
    this.sendSignal({
      type: 'call-ended',
      payload: null,
      timestamp: new Date()
    });

    console.log('Call ended');
  }

  // Toggle audio mute
  toggleAudio(): boolean {
    if (this.localStream) {
      const audioTrack = this.localStream.getAudioTracks()[0];
      if (audioTrack) {
        audioTrack.enabled = !audioTrack.enabled;
        return audioTrack.enabled;
      }
    }
    return false;
  }

  // Toggle video mute
  toggleVideo(): boolean {
    if (this.localStream) {
      const videoTrack = this.localStream.getVideoTracks()[0];
      if (videoTrack) {
        videoTrack.enabled = !videoTrack.enabled;
        return videoTrack.enabled;
      }
    }
    return false;
  }

  // Set video element references
  setVideoElements(localVideo: HTMLVideoElement, remoteVideo: HTMLVideoElement): void {
    this.localVideoRef = localVideo;
    this.remoteVideoRef = remoteVideo;

    if (this.localStream && localVideo) {
      localVideo.srcObject = this.localStream;
    }
    if (this.remoteStream && remoteVideo) {
      remoteVideo.srcObject = this.remoteStream;
    }
  }

  // Get current call state
  getCallState(): CallingState {
    return {
      isInCall: !!this.peerConnection && this.peerConnection.connectionState === 'connected',
      isCalling: !!this.peerConnection && this.peerConnection.connectionState === 'connecting',
      isReceivingCall: false, // This would be managed by the UI state
      currentCall: null // This would be managed by the UI state
    };
  }

  // Check if WebRTC is supported
  static isSupported(): boolean {
    return !!(navigator.mediaDevices && 
              typeof navigator.mediaDevices.getUserMedia === 'function' && 
              window.RTCPeerConnection);
  }

  // Get available media devices
  static async getMediaDevices(): Promise<MediaDeviceInfo[]> {
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      return devices;
    } catch (error) {
      console.error('Error getting media devices:', error);
      return [];
    }
  }
}

export default CallingService;
