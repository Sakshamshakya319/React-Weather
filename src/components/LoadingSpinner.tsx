import React from 'react';
import { Cloud, Sun, CloudRain } from 'lucide-react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 flex items-center justify-center">
      <div className="text-center">
        <div className="relative mb-8">
          {/* Animated weather icons */}
          <div className="flex items-center justify-center space-x-4 mb-6">
            <Sun className="w-12 h-12 text-yellow-300 animate-spin" style={{ animationDuration: '3s' }} />
            <Cloud className="w-16 h-16 text-white animate-bounce" />
            <CloudRain className="w-12 h-12 text-blue-300 animate-pulse" />
          </div>
          
          {/* Gradient loading bar */}
          <div className="w-64 h-2 bg-white/20 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-yellow-400 via-blue-400 to-purple-500 animate-pulse rounded-full"></div>
          </div>
        </div>

        <div className="text-white">
          <h2 className="text-2xl font-bold mb-2">Fetching Weather Data</h2>
          <p className="text-white/80">Getting the latest forecast for you...</p>
        </div>
      </div>
    </div>
  );
};

export default LoadingSpinner;