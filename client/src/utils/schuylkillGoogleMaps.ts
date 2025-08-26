export interface SchuylkillCoordinates {
  lat: number;
  lng: number;
}

export function generateSchuylkillGoogleMapsEmbed(
  municipalityName: string, 
  coordinates: SchuylkillCoordinates,
  municipalityType?: string
): string {
  // Clean up the municipality name for the search query
  const cleanMunicipalityName = municipalityName.trim();
  
  // Create the full location string with proper formatting for Google Maps
  const fullLocation = municipalityType 
    ? `${cleanMunicipalityName} ${municipalityType}, Schuylkill County, PA`
    : `${cleanMunicipalityName}, Schuylkill County, PA`;
  
  // Encode the location for the URL
  const encodedLocation = encodeURIComponent(fullLocation);
  
  // Return the Google Maps embed URL with the specific Schuylkill County location
  // Using Google Maps place search with coordinates for accuracy
  return `https://maps.google.com/maps?width=100%&height=400&hl=en&q=${encodedLocation}&t=&z=13&ie=UTF8&iwloc=&output=embed`;
}

export function generateCoordinateBasedEmbed(
  municipalityName: string,
  coordinates: SchuylkillCoordinates,
  zoomLevel: number = 13
): string {
  // Generate a map embed using exact coordinates for precise location
  const { lat, lng } = coordinates;
  const encodedName = encodeURIComponent(`${municipalityName}, Schuylkill County, PA`);
  
  // Use coordinate-based embedding for maximum accuracy
  return `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12192!2d${lng}!3d${lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f${zoomLevel}.1!3m3!1m2!1s0x0%3A0x0!2z${encodedName}!5e0!3m2!1sen!2sus!4v${Date.now()}!5m2!1sen!2sus`;
}

export function generateSimpleSchuylkillMapsEmbed(
  municipalityName: string,
  coordinates: SchuylkillCoordinates
): string {
  // Simple embed focusing on the municipality location
  const { lat, lng } = coordinates;
  const encodedName = encodeURIComponent(`${municipalityName}, Schuylkill County, PA`);
  
  // Generate a clean, simple map embed
  return `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15000!2d${lng}!3d${lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2z${encodedName}!5e0!3m2!1sen!2sus!4v${Date.now()}!5m2!1sen!2sus`;
}