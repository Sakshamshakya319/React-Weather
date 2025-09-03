import React, { useState, useEffect } from 'react';
import { Search, MapPin, Loader2, Navigation } from 'lucide-react';
import { searchLocations, getCurrentPosition } from '../services/weatherApi';
import { LocationSuggestion } from '../types/weather';

interface SearchLocationProps {
  onLocationSelect: (lat: number, lon: number, name: string) => void;
  loading: boolean;
}

const SearchLocation: React.FC<SearchLocationProps> = ({ onLocationSelect, loading }) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<LocationSuggestion[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);
  const [geoLoading, setGeoLoading] = useState(false);

  useEffect(() => {
    const searchTimer = setTimeout(async () => {
      if (query.length > 2) {
        setSearchLoading(true);
        try {
          const results = await searchLocations(query);
          setSuggestions(results);
          setShowSuggestions(true);
        } catch (error) {
          console.error('Search error:', error);
        }
        setSearchLoading(false);
      } else {
        setSuggestions([]);
        setShowSuggestions(false);
      }
    }, 300);

    return () => clearTimeout(searchTimer);
  }, [query]);

  const handleSuggestionClick = (suggestion: LocationSuggestion) => {
    const locationName = `${suggestion.name}, ${suggestion.country}`;
    setQuery(locationName);
    setShowSuggestions(false);
    onLocationSelect(suggestion.lat, suggestion.lon, locationName);
  };

  const handleCurrentLocation = async () => {
    setGeoLoading(true);
    try {
      const position = await getCurrentPosition();
      onLocationSelect(position.lat, position.lon, 'Current Location');
    } catch (error) {
      console.error('Geolocation error:', error);
      alert('Unable to get current location. Please search manually.');
    }
    setGeoLoading(false);
  };

  return (
    <div className="relative w-full max-w-md mx-auto">
      <div className="flex gap-2">
        <div className="relative flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for a city..."
              className="w-full pl-10 pr-4 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl text-white placeholder-gray-300 focus:outline-none focus:border-white/40 focus:bg-white/15 transition-all duration-300"
              disabled={loading}
            />
            {searchLoading && (
              <Loader2 className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white w-5 h-5 animate-spin" />
            )}
          </div>

          {showSuggestions && suggestions.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl overflow-hidden z-50">
              {suggestions.map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => handleSuggestionClick(suggestion)}
                  className="w-full px-4 py-3 text-left text-white hover:bg-white/10 transition-colors duration-200 flex items-center gap-2"
                  disabled={loading}
                >
                  <MapPin className="w-4 h-4 text-gray-300" />
                  <div>
                    <div className="font-medium">{suggestion.name}</div>
                    <div className="text-sm text-gray-300">
                      {suggestion.state && `${suggestion.state}, `}{suggestion.country}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        <button
          onClick={handleCurrentLocation}
          disabled={geoLoading || loading}
          className="px-4 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl text-white hover:bg-white/20 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          title="Use current location"
        >
          {geoLoading ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <Navigation className="w-5 h-5" />
          )}
        </button>
      </div>
    </div>
  );
};

export default SearchLocation;