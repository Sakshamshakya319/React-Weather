# WeatherAI - AI-Inspired Weather Website

A beautiful, modern weather application built with React, Vite, and Tailwind CSS featuring real-time weather data and 5-day forecasts.

## Features

- **Smart Location Search**: Manual location search with autocomplete suggestions
- **Auto-Detection**: Automatic geolocation with user permission
- **Current Weather**: Detailed current weather conditions with metrics
- **5-Day Forecast**: Comprehensive forecast with hourly breakdowns
- **Dynamic Backgrounds**: Weather-specific imagery and gradients
- **Responsive Design**: Optimized for all screen sizes
- **Modern UI**: Glass morphism effects and smooth animations

## Setup Instructions

### 1. Get Your OpenWeatherMap API Key

1. Visit [OpenWeatherMap](https://openweathermap.org/api) and create a free account
2. Navigate to the API keys section in your dashboard
3. Copy your API key

### 2. Configure the API Key

Open `src/services/weatherApi.ts` and replace `'your-openweather-api-key'` with your actual API key:

```typescript
const API_KEY = 'your-actual-api-key-here';
```

### 3. Run the Application

```bash
npm install
npm run dev
```

## Technologies Used

- **React 18** - Modern React with hooks and TypeScript
- **Vite** - Fast development build tool
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icon library
- **Axios** - HTTP client for API requests
- **OpenWeatherMap API** - Weather data provider

## Project Structure

```
src/
├── components/          # Reusable React components
├── hooks/              # Custom React hooks
├── services/           # API service functions
├── types/              # TypeScript type definitions
├── utils/              # Utility functions
└── App.tsx             # Main application component
```

## API Endpoints Used

- **Current Weather**: `GET /weather`
- **5-Day Forecast**: `GET /forecast`
- **Location Search**: `GET /geo/direct`

## Weather Conditions Supported

- Clear sky with sunny imagery
- Cloudy conditions with cloud imagery
- Rain and drizzle with storm imagery
- Snow with winter imagery
- Thunderstorms with dramatic imagery
- Mist, fog, and haze conditions

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - feel free to use this project for learning and development purposes.