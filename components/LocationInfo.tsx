
import React from 'react';
import { LocationData } from '../types';

interface LocationInfoProps {
  location: LocationData;
  description: string;
}

const LocationInfo: React.FC<LocationInfoProps> = ({ location, description }) => {
  return (
    <div className="text-white">
      <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
        {location.city}
      </h1>
      <p className="text-xl font-medium text-gray-300 mb-6">{location.country}</p>
      
      <div className="bg-black/20 backdrop-blur-xl rounded-2xl p-6 shadow-2xl">
        <h3 className="text-lg font-bold mb-2 text-blue-300">Descripción por IA</h3>
        <p className="text-gray-200 leading-relaxed">
            {description}
        </p>
      </div>
    </div>
  );
};

export default LocationInfo;
