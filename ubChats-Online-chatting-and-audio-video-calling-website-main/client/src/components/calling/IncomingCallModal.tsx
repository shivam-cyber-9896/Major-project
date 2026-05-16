import React from 'react';
import Avatar from '../ui/Avatar';
import Badge from '../ui/Badge';
import Button from '../ui/Button';

interface IncomingCallModalProps {
  isOpen: boolean;
  callerEmail: string;
  callerName?: string;
  callType: 'video' | 'audio';
  onAccept: () => void;
  onReject: () => void;
}

const IncomingCallModal: React.FC<IncomingCallModalProps> = ({
  isOpen,
  callerEmail,
  callerName,
  callType,
  onAccept,
  onReject
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
      <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full mx-4 transform transition-all animate-pulse">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full mb-4">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Incoming Call</h2>
          <Badge variant="info" size="sm">
            {callType === 'video' ? 'Video Call' : 'Audio Call'}
          </Badge>
        </div>

        {/* Caller Info */}
        <div className="flex flex-col items-center mb-8">
          <Avatar
            name={callerName || callerEmail}
            size="xl"
            status="online"
            className="mb-4"
          />
          <h3 className="text-xl font-semibold text-gray-900 mb-1">
            {callerName || callerEmail}
          </h3>
          <p className="text-gray-500 text-sm">
            {callerEmail}
          </p>
          <div className="flex items-center mt-2 text-green-500 text-sm">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
            Calling...
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-4">
          <Button
            variant="danger"
            size="lg"
            onClick={onReject}
            className="flex-1"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
            Decline
          </Button>
          
          <Button
            variant="primary"
            size="lg"
            onClick={onAccept}
            className="flex-1"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            Accept
          </Button>
        </div>

        {/* Auto-reject timer */}
        <div className="mt-4 text-center">
          <p className="text-xs text-gray-500">
            Call will auto-reject in 30 seconds
          </p>
        </div>
      </div>
    </div>
  );
};

export default IncomingCallModal;
