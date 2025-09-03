import React from 'react';
import { Cloud, Sparkles } from 'lucide-react';

const WeatherHeader: React.FC = () => {
  return (
    <div className="text-center mb-8">
      <div className="flex items-center justify-center gap-3 mb-4">
        <div className="relative">
          <Cloud className="w-10 h-10 text-white" />
          <Sparkles className="w-4 h-4 text-yellow-300 absolute -top-1 -right-1 animate-pulse" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-white">
          WeatherAI
        </h1>
      </div>
      <p className="text-white/80 text-lg">
        Intelligent weather forecasting powered by advanced algorithms
      </p>
    </div>
  );
};

export default WeatherHeader;