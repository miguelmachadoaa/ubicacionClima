import { LocationData } from '../types';

export const getLocation = async (): Promise<LocationData> => {
  const getCoords = (): Promise<{ latitude: number; longitude: number }> => {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        return reject(new Error('La geolocalización no es compatible con tu navegador.'));
      }
      navigator.geolocation.getCurrentPosition(
        (position) => resolve(position.coords),
        (error) => {
             switch (error.code) {
                case error.PERMISSION_DENIED:
                    return reject(new Error('Permiso de geolocalización denegado. Habilítalo en tu navegador para continuar.'));
                case error.POSITION_UNAVAILABLE:
                    return reject(new Error('La información de ubicación no está disponible.'));
                case error.TIMEOUT:
                    return reject(new Error('La solicitud para obtener la ubicación del usuario ha caducado.'));
                default:
                    return reject(new Error('Ocurrió un error desconocido al obtener la ubicación.'));
            }
        }
      );
    });
  };

  const coords = await getCoords();
  
  const response = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${coords.latitude}&longitude=${coords.longitude}&localityLanguage=es`);
  if (!response.ok) {
    throw new Error('No se pudieron obtener los detalles de la ubicación.');
  }
  const data = await response.json();

  if (!data.city && !data.locality) {
      throw new Error('No se pudo determinar la ciudad para la ubicación proporcionada.');
  }

  return {
    status: 'success',
    country: data.countryName,
    countryCode: data.countryCode,
    region: data.principalSubdivision,
    regionName: data.principalSubdivision,
    city: data.city || data.locality,
    zip: data.postcode,
    lat: coords.latitude,
    lon: coords.longitude,
  };
};