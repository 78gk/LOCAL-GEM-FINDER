
import React, { useState } from 'react';

interface LocationInputProps {
  onLocationChange: (location: string) => void;
}

export const LocationInput: React.FC<LocationInputProps> = ({ onLocationChange }) => {
  const [inputValue, setInputValue] = useState('');
  const [isLocating, setIsLocating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    onLocationChange(e.target.value);
  };

  const handleGeolocate = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      return;
    }

    setIsLocating(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        // This is a simplified approach. A real app might use a reverse geocoding API.
        // For Gemini, sending lat/long as a query often works well.
        const locationString = `${latitude}, ${longitude}`;
        setInputValue(`Current Location (${latitude.toFixed(2)}, ${longitude.toFixed(2)})`);
        onLocationChange(locationString);
        setIsLocating(false);
      },
      (err) => {
        setError('Unable to retrieve your location. Please enter it manually.');
        setIsLocating(false);
      }
    );
  };

  return (
    <div className="w-full mb-4">
      <label htmlFor="location" className="block text-sm font-medium text-slate-300 mb-2">
        Enter City or use Current Location
      </label>
      <div className="relative">
        <input
          id="location"
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          placeholder="e.g., San Francisco, CA"
          className="w-full bg-slate-700/50 text-slate-100 border border-slate-600 rounded-lg py-3 pl-4 pr-12 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-colors"
        />
        <button
          onClick={handleGeolocate}
          disabled={isLocating}
          className="absolute inset-y-0 right-0 flex items-center px-3 text-slate-400 hover:text-teal-400 disabled:text-slate-600 transition-colors"
          title="Use my current location"
        >
          {isLocating ? (
             <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
             </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          )}
        </button>
      </div>
      {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
    </div>
  );
};
