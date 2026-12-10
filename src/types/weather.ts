export type Units = 'metric' | 'imperial';

export interface SearchData {
  city: string;
  units: Units;
}

export interface GeocodedCity {
  name: string;
  latitude: number;
  longitude: number;
}

export interface WeatherObservation {
  tempC: number;
  code: number;
  fetchedAt: number;
}

export interface WeatherData extends WeatherObservation {
  city: string;
  latitude: number;
  longitude: number;
  units: Units;
}

export type WeatherState =
  | { status: 'idle' }
  | { status: 'loading'; city: string }
  | { status: 'success'; data: WeatherData }
  | { status: 'error'; message: string };
