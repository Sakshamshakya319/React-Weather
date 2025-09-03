export const getWeatherImage = (condition: string): string => {
  const weatherImages: { [key: string]: string } = {
    'Clear': 'https://images.pexels.com/photos/281260/pexels-photo-281260.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'Clouds': 'https://images.pexels.com/photos/158163/clouds-cloudiness-weather-pattern-sky-158163.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'Rain': 'https://images.pexels.com/photos/1463530/pexels-photo-1463530.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'Drizzle': 'https://images.pexels.com/photos/1463530/pexels-photo-1463530.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'Thunderstorm': 'https://images.pexels.com/photos/1162251/pexels-photo-1162251.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'Snow': 'https://images.pexels.com/photos/259915/pexels-photo-259915.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'Mist': 'https://images.pexels.com/photos/167699/pexels-photo-167699.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'Fog': 'https://images.pexels.com/photos/167699/pexels-photo-167699.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'Haze': 'https://images.pexels.com/photos/167699/pexels-photo-167699.jpeg?auto=compress&cs=tinysrgb&w=1200',
  };
  
  return weatherImages[condition] || weatherImages['Clear'];
};

export const getWeatherGradient = (condition: string): string => {
  const gradients: { [key: string]: string } = {
    'Clear': 'from-yellow-400 via-orange-500 to-red-500',
    'Clouds': 'from-gray-400 via-gray-500 to-gray-600',
    'Rain': 'from-gray-700 via-gray-800 to-blue-900',
    'Drizzle': 'from-gray-600 via-gray-700 to-blue-800',
    'Thunderstorm': 'from-gray-900 via-purple-900 to-gray-900',
    'Snow': 'from-gray-200 via-blue-200 to-white',
    'Mist': 'from-gray-300 via-gray-400 to-gray-500',
    'Fog': 'from-gray-300 via-gray-400 to-gray-500',
    'Haze': 'from-yellow-200 via-gray-300 to-gray-400',
  };
  
  return gradients[condition] || gradients['Clear'];
};

export const formatDate = (timestamp: number, timezone: number = 0): string => {
  // Create proper date with timezone offset
  const utcTime = timestamp * 1000;
  const localTime = new Date(utcTime + (timezone * 1000));
  
  return localTime.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC'
  });
};

export const formatTime = (timestamp: number, timezone: number = 0): string => {
  // Convert UTC timestamp to local time considering timezone offset
  const utcTime = timestamp * 1000;
  const localTime = utcTime + (timezone * 1000);
  const date = new Date(localTime);
  
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
};

export const formatTimeWithTimezone = (timestamp: number, timezone: number): string => {
  // Convert UTC timestamp to local time with timezone offset
  const utcTime = timestamp * 1000;
  const localTime = new Date(utcTime + (timezone * 1000));
  
  return localTime.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
    timeZone: 'UTC'
  });
};

export const getAQILevel = (aqi: number): { level: string; color: string; description: string } => {
  const levels = {
    1: { level: 'Good', color: 'text-green-300', description: 'Air quality is satisfactory' },
    2: { level: 'Fair', color: 'text-yellow-300', description: 'Air quality is acceptable' },
    3: { level: 'Moderate', color: 'text-orange-300', description: 'Air quality is moderate' },
    4: { level: 'Poor', color: 'text-red-300', description: 'Air quality is poor' },
    5: { level: 'Very Poor', color: 'text-purple-300', description: 'Air quality is very poor' },
  };
  return levels[aqi as keyof typeof levels] || levels[1];
};
export const getWindDirection = (degrees: number): string => {
  const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const index = Math.round(degrees / 45) % 8;
  return directions[index];
};

export const getWeatherIconClass = (condition: string): string => {
  const iconClasses: { [key: string]: string } = {
    'Clear': 'text-yellow-400',
    'Clouds': 'text-gray-400',
    'Rain': 'text-blue-500',
    'Drizzle': 'text-blue-400',
    'Thunderstorm': 'text-purple-600',
    'Snow': 'text-blue-100',
    'Mist': 'text-gray-300',
    'Fog': 'text-gray-300',
    'Haze': 'text-yellow-300',
  };
  
  return iconClasses[condition] || iconClasses['Clear'];
};