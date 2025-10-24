
import React from 'react';

interface MapProps {
  lat: number;
  lon: number;
}

const Map: React.FC<MapProps> = ({ lat, lon }) => {
  const mapSrc = `https://maps.google.com/maps?q=${lat},${lon}&hl=es&z=14&output=embed`;

  return (
    <div className="w-full h-64 md:h-full rounded-2xl overflow-hidden shadow-2xl">
      <iframe
        width="100%"
        height="100%"
        frameBorder="0"
        scrolling="no"
        src={mapSrc}
        title="Ubicación en el mapa"
        className="border-0"
      ></iframe>
    </div>
  );
};

export default Map;
