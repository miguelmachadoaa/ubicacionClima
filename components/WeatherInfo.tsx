
import React from 'react';
import { WeatherData } from '../types';
import { ThermometerIcon, HumidityIcon, WindIcon, SunIcon, MoonIcon, CloudIcon, RainIcon, SnowIcon, ThunderIcon, FogIcon } from './IconComponents';

interface WeatherInfoProps {
  weather: WeatherData;
}

const getWeatherInterpretation = (code: number, isDay: number): { description: string, Icon: React.FC<{className?: string}> } => {
  switch (code) {
    case 0: return { description: 'Despejado', Icon: isDay ? SunIcon : MoonIcon };
    case 1:
    case 2:
    case 3: return { description: 'Parcialmente Nublado', Icon: CloudIcon };
    case 45:
    case 48: return { description: 'Niebla', Icon: FogIcon };
    case 51:
    case 53:
    case 55: return { description: 'Llovizna', Icon: RainIcon };
    case 61:
    case 63:
    case 65: return { description: 'Lluvia', Icon: RainIcon };
    case 71:
    case 73:
    case 75: return { description: 'Nieve', Icon: SnowIcon };
    case 80:
    case 81:
    case 82: return { description: 'Chubascos', Icon: RainIcon };
    case 95:
    case 96:
    case 99: return { description: 'Tormenta', Icon: ThunderIcon };
    default: return { description: 'Desconocido', Icon: SunIcon };
  }
};

const WeatherInfoCard: React.FC<{ icon: React.ReactNode, title: string, value: string, unit: string }> = ({ icon, title, value, unit }) => (
    <div className="bg-white/20 backdrop-blur-md rounded-xl p-4 flex flex-col items-center justify-center text-center">
        {icon}
        <p className="text-sm font-medium mt-2 opacity-80">{title}</p>
        <p className="text-xl font-bold">{value}<span className="text-sm font-normal opacity-70">{unit}</span></p>
    </div>
);

const WeatherInfo: React.FC<WeatherInfoProps> = ({ weather }) => {
  const { current } = weather;
  const { description, Icon } = getWeatherInterpretation(current.weather_code, current.is_day);

  return (
    <div className="w-full text-white">
      <h2 className="text-2xl font-bold mb-4">Clima Actual</h2>
      <div className="bg-black/20 backdrop-blur-xl rounded-2xl p-6 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6 mb-4">
        <div className="flex items-center gap-4">
          <Icon className="w-20 h-20 text-yellow-300" />
          <div>
            <p className="text-5xl font-bold">{Math.round(current.temperature_2m)}°C</p>
            <p className="text-lg font-medium">{description}</p>
          </div>
        </div>
        <div className="text-right">
          <p>Sensación Térmica: {Math.round(current.apparent_temperature)}°C</p>
          <p>Precipitación: {current.precipitation} mm</p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <WeatherInfoCard
            icon={<HumidityIcon className="w-8 h-8"/>}
            title="Humedad"
            value={current.relative_humidity_2m.toString()}
            unit="%"
        />
        <WeatherInfoCard
            icon={<WindIcon className="w-8 h-8"/>}
            title="Viento"
            value={current.wind_speed_10m.toFixed(1)}
            unit=" km/h"
        />
      </div>
    </div>
  );
};

export default WeatherInfo;