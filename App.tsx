
import React, { useState, useEffect, useCallback } from 'react';
import { LocationData, WeatherData } from './types';
import { getLocation } from './services/locationService';
import { getWeather } from './services/weatherService';
import { getCityDescription } from './services/geminiService';
import LoadingSpinner from './components/LoadingSpinner';
import LocationInfo from './components/LocationInfo';
import WeatherInfo from './components/WeatherInfo';
import Map from './components/Map';

const App: React.FC = () => {
  const [locationData, setLocationData] = useState<LocationData | null>(null);
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [cityDescription, setCityDescription] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const locData = await getLocation();
      setLocationData(locData);
      
      const [weather, description] = await Promise.all([
        getWeather(locData.lat, locData.lon),
        getCityDescription(locData.city, locData.country)
      ]);
      
      setWeatherData(weather);
      setCityDescription(description);

    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unknown error occurred');
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-gray-900 text-white p-4 text-center">
        <h2 className="text-2xl text-red-500 mb-4">Error al cargar los datos</h2>
        <p className="mb-6">{error}</p>
        <button 
          onClick={() => fetchData()} 
          className="px-6 py-2 bg-blue-500 hover:bg-blue-600 rounded-md text-white font-semibold transition-colors"
        >
          Intentar de Nuevo
        </button>
      </div>
    );
  }

  if (!locationData || !weatherData) {
    return (
        <div className="flex items-center justify-center h-screen bg-gray-900 text-white">
            No se encontraron datos.
        </div>
    );
  }

  return (
    <main className="min-h-screen w-full bg-gradient-to-br from-gray-900 via-blue-900/50 to-gray-900 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-2 flex flex-col gap-8">
          <LocationInfo location={locationData} description={cityDescription} />
          <WeatherInfo weather={weatherData} />
        </div>
        <div className="lg:col-span-3">
          <Map lat={locationData.lat} lon={locationData.lon} />
        </div>
      </div>
    </main>
  );
};

export default App;
