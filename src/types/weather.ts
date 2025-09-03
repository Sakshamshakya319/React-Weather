export interface WeatherData {
  name: string;
  country: string;
  temp: number;
  feels_like: number;
  humidity: number;
  pressure: number;
  wind_speed: number;
  wind_deg: number;
  visibility: number;
  sunrise: number;
  sunset: number;
  aqi?: number;
  rain_1h?: number;
  rain_3h?: number;
  snow_1h?: number;
  snow_3h?: number;
  description: string;
  main: string;
  icon: string;
  dt: number;
  timezone: number;
}

export interface ForecastData {
  dt: number;
  temp: {
    day: number;
    night: number;
    min: number;
    max: number;
  };
  humidity: number;
  wind_speed: number;
  wind_deg: number;
  weather: {
    main: string;
    description: string;
    icon: string;
  }[];
  pop: number; // probability of precipitation
}

export interface WeatherResponse {
  current: WeatherData;
  forecast: ForecastData[];
}

export interface LocationSuggestion {
  name: string;
  country: string;
  state?: string;
  lat: number;
  lon: number;
}