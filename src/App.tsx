import React, { useState, useEffect } from 'react';
import { Cloud } from 'lucide-react';
import WeatherHeader from './components/WeatherHeader';
import SearchLocation from './components/SearchLocation';
import WeatherCard from './components/WeatherCard';
import ForecastCard from './components/ForecastCard';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import { useWeather } from './hooks/useWeather';
import { getWeatherGradient } from './utils/weatherUtils';

function App() {
  const { currentWeather, forecast, loading, error, fetchWeatherData, retryFetch } = useWeather();
  const [currentLocation, setCurrentLocation] = useState<{ lat: number; lon: number } | null>(null);

  const handleLocationSelect = (lat: number, lon: number, name: string) => {
    setCurrentLocation({ lat, lon });
    fetchWeatherData(lat, lon);
  };

  const handleRetry = () => {
    if (currentLocation) {
      fetchWeatherData(currentLocation.lat, currentLocation.lon);
    } else {
      setCurrentLocation(null);
    }
  };

  // Auto-detect location on first load
  useEffect(() => {
    if (navigator.geolocation && !currentWeather && !loading && !error) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          handleLocationSelect(
            position.coords.latitude,
            position.coords.longitude,
            'Current Location'
          );
        },
        () => {
          // If geolocation fails, show the search interface
        },
        { enableHighAccuracy: true, timeout: 5000, maximumAge: 300000 }
      );
    }
  }, [currentWeather, loading, error]);

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={handleRetry} />;
  }

  const backgroundGradient = currentWeather 
    ? getWeatherGradient(currentWeather.main)
    : 'from-blue-400 via-purple-500 to-pink-500';

  return (
    <div className={`min-h-screen bg-gradient-to-br ${backgroundGradient} relative overflow-hidden`}>
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-white/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-white/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Header */}
        <WeatherHeader />

        {/* Search */}
        <div className="mb-8">
          <SearchLocation 
            onLocationSelect={handleLocationSelect} 
            loading={loading}
          />
        </div>

        {currentWeather ? (
          <div className="space-y-8">
            {/* Current Weather */}
            <div className="bg-white/10 backdrop-blur-md rounded-3xl border border-white/20 overflow-hidden">
              <WeatherCard weather={currentWeather} />
            </div>

            {/* 5-Day Forecast */}
            {forecast.length > 0 && (
              <div>
                <h2 className="text-3xl font-bold text-white mb-6 text-center">
                  5-Day Forecast
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                  {forecast.map((day, index) => (
                    <ForecastCard 
                      key={day.dt} 
                      forecast={day} 
                      isToday={index === 0}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center">
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-12 border border-white/20 max-w-md mx-auto">
              <div className="mb-6">
                <div className="w-24 h-24 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Cloud className="w-12 h-12 text-white" />
                </div>
              </div>
              <h2 className="text-2xl font-bold text-white mb-4">Welcome to WeatherAI</h2>
              <p className="text-white/80 leading-relaxed">
                Search for any city to get real-time weather information and a detailed 5-day forecast, 
                or use your current location for instant results.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Floating particles effect */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-white/20 rounded-full animate-ping"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default App;