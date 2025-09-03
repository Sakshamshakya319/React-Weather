import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

interface ErrorMessageProps {
  message: string;
  onRetry: () => void;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({ message, onRetry }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-400 via-pink-500 to-purple-600 flex items-center justify-center p-4">
      <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 text-center max-w-md">
        <AlertTriangle className="w-16 h-16 text-yellow-300 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-white mb-4">Weather Unavailable</h2>
        <p className="text-white/80 mb-6">{message}</p>
        <button
          onClick={onRetry}
          className="flex items-center gap-2 mx-auto px-6 py-3 bg-white/20 hover:bg-white/30 rounded-2xl text-white font-semibold transition-all duration-300 transform hover:scale-105"
        >
          <RefreshCw className="w-5 h-5" />
          Try Again
        </button>
      </div>
    </div>
  );
};

export default ErrorMessage;