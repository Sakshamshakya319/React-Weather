import axios from 'axios';
import { WeatherData, ForecastData, LocationSuggestion } from '../types/weather';

const API_KEY = 'f4883b379e6db4685cfe4c578f994c5f'; // Users will need to add their own API key
const BASE_URL = 'https://api.openweathermap.org/data/2.5';
const GEO_URL = 'https://api.openweathermap.org/geo/1.0';

export const searchLocations = async (query: string): Promise<LocationSuggestion[]> => {
  try {
    const response = await axios.get(
      `${GEO_URL}/direct?q=${encodeURIComponent(query)}&limit=5&appid=${API_KEY}`
    );
    return response.data.map((item: any) => ({
      name: item.name,
      country: item.country,
      state: item.state,
      lat: item.lat,
      lon: item.lon,
    }));
  } catch (error) {
    console.error('Error searching locations:', error);
    return [];
  }
};

export const getCurrentWeather = async (lat: number, lon: number): Promise<WeatherData> => {
  try {
    const [weatherResponse, aqiResponse] = await Promise.all([
      axios.get(
        `${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
      ),
      axios.get(
        `${BASE_URL}/air_pollution?lat=${lat}&lon=${lon}&appid=${API_KEY}`
      ).catch(() => null) // AQI is optional, don't fail if unavailable
    ]);
    
    const data = weatherResponse.data;
    const aqiData = aqiResponse?.data;
    
    return {
      name: data.name,
      country: data.sys.country,
      temp: Math.round(data.main.temp),
      feels_like: Math.round(data.main.feels_like),
      humidity: data.main.humidity,
      pressure: data.main.pressure,
      wind_speed: data.wind.speed,
      wind_deg: data.wind.deg,
      visibility: data.visibility / 1000, // Convert to km
      sunrise: data.sys.sunrise,
      sunset: data.sys.sunset,
      aqi: aqiData?.list[0]?.main?.aqi,
      rain_1h: data.rain?.['1h'],
      rain_3h: data.rain?.['3h'],
      snow_1h: data.snow?.['1h'],
      snow_3h: data.snow?.['3h'],
      description: data.weather[0].description,
      main: data.weather[0].main,
      icon: data.weather[0].icon,
      dt: data.dt,
      timezone: data.timezone,
    };
  } catch (error) {
    console.error('Error fetching current weather:', error);
    throw new Error('Failed to fetch weather data');
  }
};

export const getForecast = async (lat: number, lon: number): Promise<ForecastData[]> => {
  try {
    const response = await axios.get(
      `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
    );
    
    // Group by day and get daily forecast
    const dailyForecasts: { [key: string]: any[] } = {};
    
    response.data.list.forEach((item: any) => {
      const date = new Date(item.dt * 1000).toDateString();
      if (!dailyForecasts[date]) {
        dailyForecasts[date] = [];
      }
      dailyForecasts[date].push(item);
    });
    
    // Get 5 days of forecast data
    return Object.keys(dailyForecasts).slice(0, 5).map(date => {
      const dayData = dailyForecasts[date];
      const temps = dayData.map(item => item.main.temp);
      const weatherCondition = dayData[Math.floor(dayData.length / 2)].weather[0];
      
      return {
        dt: dayData[0].dt,
        temp: {
          day: Math.round(Math.max(...temps)),
          night: Math.round(Math.min(...temps)),
          min: Math.round(Math.min(...temps)),
          max: Math.round(Math.max(...temps)),
        },
        humidity: Math.round(dayData.reduce((acc, item) => acc + item.main.humidity, 0) / dayData.length),
        wind_speed: dayData.reduce((acc, item) => acc + item.wind.speed, 0) / dayData.length,
        wind_deg: dayData[0].wind.deg,
        weather: [weatherCondition],
        pop: Math.max(...dayData.map(item => item.pop || 0)),
      };
    });
  } catch (error) {
    console.error('Error fetching forecast:', error);
    throw new Error('Failed to fetch forecast data');
  }
};

export const getCurrentPosition = (): Promise<{ lat: number; lon: number }> => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by this browser'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          lat: position.coords.latitude,
          lon: position.coords.longitude,
        });
      },
      (error) => {
        reject(new Error(`Location access denied: ${error.message}`));
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000, // 5 minutes
      }
    );
  });
};