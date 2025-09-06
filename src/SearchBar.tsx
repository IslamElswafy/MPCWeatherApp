import React from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Text,
} from 'react-native';

interface SearchBarProps {
  city: string;
  setCity: (city: string) => void;
  fetchWeather: () => void;
}

/**
 * Modern SearchBar component with glassmorphism design
 */
const SearchBar: React.FC<SearchBarProps> = ({
  city,
  setCity,
  fetchWeather,
}) => {
  return (
    <View style={styles.container}>
      {/* Search Input Container */}
      <View style={styles.searchContainer}>
        {/* Glassmorphism Background */}
        <View style={styles.glassmorphismBg} />

        {/* Input Field */}
        <TextInput
          style={styles.input}
          placeholder="Search for cities..."
          placeholderTextColor="rgba(255, 255, 255, 0.7)"
          value={city}
          onChangeText={setCity}
          returnKeyType="search"
          onSubmitEditing={fetchWeather}
        />

        {/* Search Button */}
        <TouchableOpacity
          style={styles.searchButton}
          onPress={fetchWeather}
          activeOpacity={0.8}
        >
          <View style={styles.searchButtonBg} />
          <Text style={styles.searchButtonText}>🔍</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    margin: 20,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 56,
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
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    // backdropFilter: 'blur(10px)',
  },
  input: {
    flex: 1,
    paddingHorizontal: 24,
    fontSize: 16,
    color: '#ffffff',
    fontWeight: '500',
    position: 'relative',
    zIndex: 1,
  },
  searchButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    margin: 4,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  searchButtonBg: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 24,
  },
  searchButtonText: {
    fontSize: 18,
    position: 'relative',
    zIndex: 1,
  },
});

export default SearchBar;
