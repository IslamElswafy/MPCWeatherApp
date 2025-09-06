import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

interface WeatherDisplayProps {
  cityName: string;
  temperature: number;
  description: string;
  icon: string;
  humidity?: number;
  windSpeed?: number;
  feelsLike?: number;
}

/**
 * Modern WeatherDisplay component with glassmorphism design
 */
const WeatherDisplay: React.FC<WeatherDisplayProps> = ({
  cityName,
  temperature,
  description,
  icon,
  humidity = 65,
  windSpeed = 12,
  feelsLike = 27,
}) => {
  const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;

  return (
    <View style={styles.container}>
      {/* Main Weather Card */}
      <View style={styles.weatherCard}>
        {/* Glassmorphism Background */}
        <View style={styles.glassmorphismBg} />

        {/* Content */}
        <View style={styles.cardContent}>
          {/* City Name */}
          <Text style={styles.cityName}>{cityName}</Text>

          {/* Main Weather Info */}
          <View style={styles.mainWeatherContainer}>
            <View style={styles.temperatureSection}>
              <Text style={styles.temperature}>{Math.round(temperature)}°</Text>
              <Text style={styles.description}>
                {description.charAt(0).toUpperCase() + description.slice(1)}
              </Text>
              <Text style={styles.feelsLike}>Feels like {feelsLike}°</Text>
            </View>

            <View style={styles.iconSection}>
              <Image source={{ uri: iconUrl }} style={styles.weatherIcon} />
            </View>
          </View>

          {/* Weather Details */}
          <View style={styles.weatherDetails}>
            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>Humidity</Text>
              <Text style={styles.detailValue}>{humidity}%</Text>
            </View>
            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>Wind</Text>
              <Text style={styles.detailValue}>{windSpeed} km/h</Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    margin: 20,
    alignItems: 'center',
  },
  weatherCard: {
    width: '100%',
    borderRadius: 28,
    overflow: 'hidden',
    position: 'relative',
  },
  glassmorphismBg: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    // backdropFilter: 'blur(10px)',
  },
  cardContent: {
    padding: 32,
    position: 'relative',
    zIndex: 1,
  },
  cityName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 20,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  mainWeatherContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  temperatureSection: {
    flex: 1,
  },
  temperature: {
    fontSize: 72,
    fontWeight: '300',
    color: '#ffffff',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
    letterSpacing: -2,
  },
  description: {
    fontSize: 18,
    color: 'rgba(255, 255, 255, 0.9)',
    marginTop: 5,
    fontWeight: '500',
  },
  feelsLike: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
    marginTop: 5,
  },
  iconSection: {
    alignItems: 'center',
  },
  weatherIcon: {
    width: 100,
    height: 100,
  },
  weatherDetails: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  detailItem: {
    alignItems: 'center',
  },
  detailLabel: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
    marginBottom: 5,
    fontWeight: '500',
  },
  detailValue: {
    fontSize: 18,
    color: '#ffffff',
    fontWeight: '600',
  },
});

export default WeatherDisplay;
