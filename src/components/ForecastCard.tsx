import React from 'react';
import { 
  Sun, 
  Cloud, 
  CloudRain, 
  Snowflake, 
  Zap,
  Droplets,
  Wind
} from 'lucide-react';
import { ForecastData } from '../types/weather';
import { formatDate, getWindDirection } from '../utils/weatherUtils';

interface ForecastCardProps {
  forecast: ForecastData;
  isToday?: boolean;
}

const ForecastCard: React.FC<ForecastCardProps> = ({ forecast, isToday = false }) => {
  const getWeatherIcon = (condition: string) => {
    const iconMap: { [key: string]: React.ReactNode } = {
      'Clear': <Sun className="w-8 h-8 text-yellow-300" />,
      'Clouds': <Cloud className="w-8 h-8 text-gray-300" />,
      'Rain': <CloudRain className="w-8 h-8 text-blue-300" />,
      'Drizzle': <CloudRain className="w-8 h-8 text-blue-200" />,
      'Thunderstorm': <Zap className="w-8 h-8 text-purple-300" />,
      'Snow': <Snowflake className="w-8 h-8 text-blue-100" />,
    };
    return iconMap[condition] || iconMap['Clear'];
  };

  const weatherCondition = forecast.weather[0];
  
  return (
    <div className={`bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:scale-105 ${isToday ? 'ring-2 ring-white/30' : ''}`}>
      {/* Date */}
      <div className="text-center mb-4">
        <h3 className="text-white font-semibold text-lg">
          {isToday ? 'Today' : formatDate(forecast.dt, 0)}
        </h3>
      </div>

      {/* Weather Icon and Condition */}
      <div className="flex flex-col items-center mb-4">
        {getWeatherIcon(weatherCondition.main)}
        <p className="text-white/80 text-sm mt-2 capitalize text-center">
          {weatherCondition.description}
        </p>
      </div>

      {/* Temperature */}
      <div className="text-center mb-4">
        <div className="flex items-center justify-center gap-2 text-white">
          <span className="text-2xl font-bold">{forecast.temp.max}°</span>
          <span className="text-lg text-white/60">{forecast.temp.min}°</span>
        </div>
        <div className="text-white/60 text-xs mt-1">
          Feels like {Math.round((forecast.temp.max + forecast.temp.min) / 2)}°
        </div>
      </div>

      {/* Additional Details */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2 text-white/80">
            <Droplets className="w-4 h-4 text-blue-300" />
            <span>Humidity</span>
          </div>
          <span className="text-white font-medium">{forecast.humidity}%</span>
        </div>

        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2 text-white/80">
            <Wind className="w-4 h-4 text-green-300" />
            <span>Wind</span>
          </div>
          <span className="text-white font-medium">
            {Math.round(forecast.wind_speed * 3.6)} km/h
          </span>
        </div>

        {forecast.pop > 0 && (
          <div className="flex items-center justify-between text-sm">
            <span className="text-white/80">Precipitation</span>
            <span className="text-white font-medium">{Math.round(forecast.pop * 100)}%</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default ForecastCard;