import { OPENWEATHERMAP_API_KEY } from '@env';
import axios from 'axios';

// OpenWeatherMap API configuration
const API_KEY = OPENWEATHERMAP_API_KEY; // Fallback API key
const ONE_CALL_API_URL = 'https://api.openweathermap.org/data/3.0/onecall';
const OLD_WEATHER_API_URL = 'https://api.openweathermap.org/data/2.5/weather';
const GEOCODING_API_URL = 'https://api.openweathermap.org/geo/1.0/direct';

// Interface for geocoding API response
export interface GeocodingData {
  name: string;
  local_names?: { [key: string]: string };
  lat: number;
  lon: number;
  country: string;
  state?: string;
}

// Interface for One Call API 3.0 response
export interface WeatherData {
  wind: any;
  name: string;
  main: any;
  weather: any;
  lat: number;
  lon: number;
  timezone: string;
  timezone_offset: number;
  current: {
    dt: number;
    sunrise: number;
    sunset: number;
    temp: number;
    feels_like: number;
    pressure: number;
    humidity: number;
    dew_point: number;
    uvi: number;
    clouds: number;
    visibility: number;
    wind_speed: number;
    wind_deg: number;
    wind_gust?: number;
    weather: Array<{
      id: number;
      main: string;
      description: string;
      icon: string;
    }>;
  };
  minutely?: Array<{
    dt: number;
    precipitation: number;
  }>;
  hourly?: Array<{
    dt: number;
    temp: number;
    feels_like: number;
    pressure: number;
    humidity: number;
    dew_point: number;
    uvi: number;
    clouds: number;
    visibility: number;
    wind_speed: number;
    wind_deg: number;
    wind_gust?: number;
    weather: Array<{
      id: number;
      main: string;
      description: string;
      icon: string;
    }>;
    pop: number;
  }>;
  daily?: Array<{
    dt: number;
    sunrise: number;
    sunset: number;
    moonrise: number;
    moonset: number;
    moon_phase: number;
    summary: string;
    temp: {
      day: number;
      min: number;
      max: number;
      night: number;
      eve: number;
      morn: number;
    };
    feels_like: {
      day: number;
      night: number;
      eve: number;
      morn: number;
    };
    pressure: number;
    humidity: number;
    dew_point: number;
    wind_speed: number;
    wind_deg: number;
    wind_gust?: number;
    weather: Array<{
      id: number;
      main: string;
      description: string;
      icon: string;
    }>;
    clouds: number;
    pop: number;
    uvi: number;
  }>;
  alerts?: Array<{
    sender_name: string;
    event: string;
    start: number;
    end: number;
    description: string;
    tags: string[];
  }>;
}

/**
 * Converts city name to coordinates using OpenWeatherMap Geocoding API
 * @param city - The name of the city to geocode
 * @returns Promise containing coordinates and location info
 * @throws Error if city is not found or API request fails
 */
export const geocodeCity = async (city: string): Promise<GeocodingData> => {
  try {
    if (!city.trim()) {
      throw new Error('Please enter a city name');
    }

    const response = await axios.get<GeocodingData[]>(GEOCODING_API_URL, {
      params: {
        q: city.trim(),
        limit: 1,
        appid: API_KEY,
      },
      timeout: 10000, // 10 second timeout
    });

    if (!response.data || response.data.length === 0) {
      throw new Error(
        'City not found. Please check the spelling and try again.',
      );
    }

    return response.data[0];
  } catch (error: any) {
    if (error.response?.status === 404) {
      throw new Error(
        'City not found. Please check the spelling and try again.',
      );
    } else if (error.response?.status === 401) {
      throw new Error(
        'Invalid API key. Please check your OpenWeatherMap API configuration.',
      );
    } else if (error.code === 'ECONNABORTED') {
      throw new Error(
        'Request timeout. Please check your internet connection.',
      );
    } else {
      throw new Error('Failed to geocode city. Please try again.');
    }
  }
};

/**
 * Tests if the API key is valid and active using the free weather API
 * @returns Promise<boolean> - true if API key is valid
 */
export const testApiKey = async (): Promise<boolean> => {
  try {
    console.log('Testing API Key:', API_KEY);
    console.log('Testing URL:', OLD_WEATHER_API_URL);

    const response = await axios.get(OLD_WEATHER_API_URL, {
      params: {
        q: 'London', // Test with London
        appid: API_KEY,
        units: 'metric',
      },
      timeout: 10000,
    });

    console.log('API Key is valid and active!');
    console.log('Response:', response.data);
    return true;
  } catch (error: any) {
    console.log('API Key test failed:');
    console.log('Status:', error.response?.status);
    console.log('Status Text:', error.response?.statusText);
    console.log('Error Data:', error.response?.data);
    console.log('Error Message:', error.message);

    if (error.response?.status === 401) {
      console.log('API KEY ISSUE: Invalid or inactive API key');
    }

    return false;
  }
};

/**
 * Fallback function that uses the old weather API (2.5) for basic weather data
 * @param city - The name of the city to fetch weather for
 * @returns Promise containing basic weather data
 */
export const fetchWeatherFallback = async (city: string): Promise<any> => {
  try {
    console.log('Using fallback API (2.5) for basic weather data');

    const response = await axios.get(OLD_WEATHER_API_URL, {
      params: {
        q: city.trim(),
        appid: API_KEY,
        units: 'metric',
      },
      timeout: 10000,
    });

    return response.data;
  } catch (error: any) {
    console.log(
      'Fallback API also failed:',
      error.response?.data || error.message,
    );
    throw error;
  }
};

/**
 * Fetches weather data for a given city from OpenWeatherMap Weather API 2.5 (Free)
 * @param city - The name of the city to fetch weather for
 * @returns Promise containing weather data
 * @throws Error if city is not found or API request fails
 */
export const fetchWeather = async (city: string): Promise<any> => {
  try {
    if (!city.trim()) {
      throw new Error('Please enter a city name');
    }

    console.log('Fetching weather for:', city);

    // Use the free weather API 2.5 directly with city name
    const response = await axios.get(OLD_WEATHER_API_URL, {
      params: {
        q: city.trim(),
        appid: API_KEY,
        units: 'metric', // Use Celsius
      },
      timeout: 10000, // 10 second timeout
    });

    console.log('Weather data fetched successfully');
    return response.data;
  } catch (error: any) {
    console.log('Weather fetch failed:', error.response?.data || error.message);

    if (error.response?.status === 400) {
      throw new Error(
        'Invalid request. Please check your input and try again.',
      );
    } else if (error.response?.status === 401) {
      throw new Error(
        'Invalid API key. Please check your OpenWeatherMap API configuration.',
      );
    } else if (error.response?.status === 404) {
      throw new Error(
        'City not found. Please check the spelling and try again.',
      );
    } else if (error.code === 'ECONNABORTED') {
      throw new Error(
        'Request timeout. Please check your internet connection.',
      );
    } else {
      throw new Error('Failed to fetch weather data. Please try again.');
    }
  }
};
