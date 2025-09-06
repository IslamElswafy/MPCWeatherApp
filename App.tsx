/**
 * Modern Weather App - React Native CLI with TypeScript
 * A beautiful weather app with glassmorphism design and modern UI
 *
 * @format
 */

import React, { useState } from 'react';
import {
  StatusBar,
  StyleSheet,
  useColorScheme,
  View,
  Alert,
  Text,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

// Import our custom components
import SearchBar from './src/SearchBar';
import WeatherDisplay from './src/WeatherDisplay';
import Loading from './src/Loading';
import {
  fetchWeather,
  WeatherData,
  geocodeCity,
  GeocodingData,
  testApiKey,
} from './src/weatherService';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();

  // State management for the weather app
  const [city, setCity] = useState<string>('');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [cityInfo, setCityInfo] = useState<GeocodingData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * Gets dynamic gradient colors based on weather condition
   */
  const getWeatherGradient = (condition?: string) => {
    if (!condition) {
      return ['#667eea', '#764ba2']; // Default gradient
    }

    const desc = condition.toLowerCase();
    if (desc.includes('clear') || desc.includes('sunny')) {
      return ['#FFB75A', '#ED8F03', '#FFA726'];
    } else if (desc.includes('cloud')) {
      return ['#74b9ff', '#0984e3', '#74b9ff'];
    } else if (desc.includes('rain')) {
      return ['#636e72', '#2d3436', '#636e72'];
    } else if (desc.includes('snow')) {
      return ['#74b9ff', '#0984e3', '#ffffff'];
    } else {
      return ['#a29bfe', '#6c5ce7', '#a29bfe'];
    }
  };

  /**
   * Tests the API key to see if it's valid and active
   */
  const handleTestApiKey = async () => {
    setLoading(true);
    setError(null);

    try {
      const isValid = await testApiKey();
      if (isValid) {
        Alert.alert('✅ Success', 'API key is valid and active!');
      } else {
        Alert.alert(
          '❌ Error',
          'API key is invalid or not active. Please check your subscription and try again.',
        );
      }
    } catch (err: any) {
      Alert.alert('❌ Error', 'Failed to test API key: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Handles fetching weather data for the entered city
   */
  const handleFetchWeather = async () => {
    if (!city.trim()) {
      Alert.alert('⚠️ Warning', 'Please enter a city name');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Fetch weather data directly using the free API
      const data = await fetchWeather(city);
      console.log('handleFetchWeather ~ weather data:', data);
      setWeather(data);
    } catch (err: any) {
      console.log('handleFetchWeather ~ err:', err);
      setError(err.message);
      setWeather(null);
      Alert.alert('❌ Error', err.message);
    } finally {
      setLoading(false);
    }
  };

  const gradientColors = getWeatherGradient(weather?.weather[0]?.description);
  const backgroundStyle = {
    ...styles.container,
    paddingTop: safeAreaInsets.top,
    backgroundColor: gradientColors[0], // Use the first gradient color as background
  };

  return (
    <View style={backgroundStyle}>
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* App Header */}
        <View style={styles.header}>
          <Text style={styles.title}>🌤️ Weather</Text>
          <Text style={styles.subtitle}>Beautiful weather, beautiful day</Text>
        </View>

        {/* Search Component */}
        <SearchBar
          city={city}
          setCity={setCity}
          fetchWeather={handleFetchWeather}
        />

        {/* Loading Indicator */}
        {loading && <Loading />}

        {/* Weather Display */}
        {weather && !loading && (
          <WeatherDisplay
            cityName={weather.name}
            temperature={weather.main.temp}
            description={weather.weather[0].description}
            icon={weather.weather[0].icon}
            humidity={weather.main.humidity}
            windSpeed={Math.round(weather.wind?.speed * 3.6) || 0}
            feelsLike={Math.round(weather.main.feels_like)}
          />
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    paddingBottom: 30,
  },
  header: {
    alignItems: 'center',
    paddingVertical: 40,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 36,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 8,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    fontWeight: '500',
  },
  instructionsContainer: {
    margin: 20,
    borderRadius: 24,
    overflow: 'hidden',
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 10,
  },
  instructionsBg: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    // backdropFilter: 'blur(10px)',
  },
  instructionsContent: {
    padding: 24,
    position: 'relative',
    zIndex: 1,
  },
  instructionsTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 20,
    color: '#ffffff',
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  instructionStep: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  stepNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
    lineHeight: 28,
    marginRight: 12,
  },
  stepText: {
    flex: 1,
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    fontWeight: '500',
    lineHeight: 20,
  },
  testButtonContainer: {
    margin: 20,
    alignItems: 'center',
  },
  testButton: {
    borderRadius: 24,
    overflow: 'hidden',
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
  },
  testButtonBg: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  testButtonText: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    textAlign: 'center',
    position: 'relative',
    zIndex: 1,
  },
});

export default App;
