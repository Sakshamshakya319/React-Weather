import { useState, useEffect } from 'react';
import { getCurrentWeather, getForecast } from '../services/weatherApi';
import { WeatherData, ForecastData } from '../types/weather';

export const useWeather = () => {
  const [currentWeather, setCurrentWeather] = useState<WeatherData | null>(null);
  const [forecast, setForecast] = useState<ForecastData[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchWeatherData = async (lat: number, lon: number) => {
    setLoading(true);
    setError(null);
    
    try {
      const [weatherData, forecastData] = await Promise.all([
        getCurrentWeather(lat, lon),
        getForecast(lat, lon)
      ]);
      
      setCurrentWeather(weatherData);
      setForecast(forecastData);
    } catch (err) {
      setError('Unable to fetch weather data. Please check your API key and try again.');
      console.error('Weather fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  const retryFetch = () => {
    if (currentWeather) {
      // Use stored coordinates for retry
      fetchWeatherData(0, 0); // Will be updated with actual coordinates
    }
  };

  return {
    currentWeather,
    forecast,
    loading,
    error,
    fetchWeatherData,
    retryFetch
  };
};