import React from 'react';
import { 
  Thermometer, 
  Droplets, 
  Wind, 
  Eye, 
  Gauge,
  Sunrise,
  Sunset,
  CloudRain,
  Activity,
  Sun,
  Cloud,
  Snowflake,
  Zap
} from 'lucide-react';
import { WeatherData } from '../types/weather';
import { getWeatherImage, formatTimeWithTimezone, getWindDirection, getAQILevel } from '../utils/weatherUtils';

interface WeatherCardProps {
  weather: WeatherData;
}

const WeatherCard: React.FC<WeatherCardProps> = ({ weather }) => {
  const getWeatherIcon = (condition: string) => {
    const iconMap: { [key: string]: React.ReactNode } = {
      'Clear': <Sun className="w-16 h-16 text-yellow-300" />,
      'Clouds': <Cloud className="w-16 h-16 text-gray-300" />,
      'Rain': <CloudRain className="w-16 h-16 text-blue-300" />,
      'Drizzle': <CloudRain className="w-16 h-16 text-blue-200" />,
      'Thunderstorm': <Zap className="w-16 h-16 text-purple-300" />,
      'Snow': <Snowflake className="w-16 h-16 text-blue-100" />,
    };
    return iconMap[condition] || iconMap['Clear'];
  };

  return (
    <div className="relative overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${getWeatherImage(weather.main)})` }}
      >
        <div className="absolute inset-0 bg-black/30 backdrop-blur-sm"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-3xl font-bold text-white mb-1">{weather.name}</h2>
            <p className="text-white/80 text-lg">{weather.country}</p>
          </div>
          <div className="text-right">
            <p className="text-white/80 text-sm">
              {formatTimeWithTimezone(weather.dt, weather.timezone)}
            </p>
            <p className="text-white/60 text-xs mt-1">Local Time</p>
          </div>
        </div>

        {/* Main Weather */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-6">
            {getWeatherIcon(weather.main)}
            <div>
              <div className="text-6xl font-bold text-white mb-1">
                {weather.temp}°
              </div>
              <div className="text-xl text-white/80 capitalize">
                {weather.description}
              </div>
              <div className="text-white/60">
                Feels like {weather.feels_like}°
              </div>
            </div>
          </div>
        </div>

        {/* Weather Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
            <div className="flex items-center gap-3">
              <Droplets className="w-5 h-5 text-blue-300" />
              <div>
                <div className="text-white/80 text-sm">Humidity</div>
                <div className="text-white font-semibold">{weather.humidity}%</div>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
            <div className="flex items-center gap-3">
              <Wind className="w-5 h-5 text-green-300" />
              <div>
                <div className="text-white/80 text-sm">Wind</div>
                <div className="text-white font-semibold">
                  {Math.round(weather.wind_speed * 3.6)} km/h {getWindDirection(weather.wind_deg)}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
            <div className="flex items-center gap-3">
              <Gauge className="w-5 h-5 text-yellow-300" />
              <div>
                <div className="text-white/80 text-sm">Pressure</div>
                <div className="text-white font-semibold">{weather.pressure} mb</div>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
            <div className="flex items-center gap-3">
              <Eye className="w-5 h-5 text-purple-300" />
              <div>
                <div className="text-white/80 text-sm">Visibility</div>
                <div className="text-white font-semibold">{weather.visibility} km</div>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
            <div className="flex items-center gap-3">
              <Sunrise className="w-5 h-5 text-orange-300" />
              <div>
                <div className="text-white/80 text-sm">Sunrise</div>
                <div className="text-white font-semibold">
                  {formatTimeWithTimezone(weather.sunrise, weather.timezone)}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
            <div className="flex items-center gap-3">
              <Sunset className="w-5 h-5 text-pink-300" />
              <div>
                <div className="text-white/80 text-sm">Sunset</div>
                <div className="text-white font-semibold">
                  {formatTimeWithTimezone(weather.sunset, weather.timezone)}
                </div>
              </div>
            </div>
          </div>

          {weather.aqi && (
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
              <div className="flex items-center gap-3">
                <Activity className="w-5 h-5 text-cyan-300" />
                <div>
                  <div className="text-white/80 text-sm">Air Quality</div>
                  <div className={`font-semibold ${getAQILevel(weather.aqi).color}`}>
                    {getAQILevel(weather.aqi).level}
                  </div>
                </div>
              </div>
            </div>
          )}

          {(weather.rain_1h || weather.rain_3h || weather.snow_1h || weather.snow_3h) && (
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
              <div className="flex items-center gap-3">
                <CloudRain className="w-5 h-5 text-blue-300" />
                <div>
                  <div className="text-white/80 text-sm">
                    {weather.rain_1h || weather.rain_3h ? 'Rain' : 'Snow'}
                  </div>
                  <div className="text-white font-semibold">
                    {weather.rain_1h ? `${weather.rain_1h}mm/h` : 
                     weather.rain_3h ? `${weather.rain_3h}mm/3h` :
                     weather.snow_1h ? `${weather.snow_1h}mm/h` :
                     weather.snow_3h ? `${weather.snow_3h}mm/3h` : '0mm'}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;