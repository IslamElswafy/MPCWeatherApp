# 🌤️ MPCWeatherApp

A beautiful, modern weather app built with React Native and TypeScript. Features a glassmorphism design with dynamic backgrounds that change based on weather conditions.

## ✨ Features

- 🎨 **Beautiful UI**: Modern glassmorphism design with animated backgrounds
- 🌈 **Dynamic Themes**: Background colors change based on weather conditions
- 🔍 **City Search**: Search for weather in any city worldwide
- 📱 **Cross-Platform**: Works on both iOS and Android
- 📊 **Detailed Weather Info**: Temperature, humidity, wind speed, and "feels like" temperature
- ⚡ **Real-time Data**: Powered by OpenWeatherMap API

## 📱 Screenshots

The app displays:

- Current temperature and weather conditions
- Beautiful weather icons
- Humidity and wind speed
- "Feels like" temperature
- Dynamic background gradients based on weather

## 🚀 Quick Start

### Prerequisites

Before running the app, make sure you have:

1. **Node.js** (version 20 or higher)
2. **React Native development environment** set up:
   - For **Android**: Android Studio with Android SDK
   - For **iOS**: Xcode (macOS only)
3. **A physical device or emulator/simulator**

> 📖 **Need help with setup?** Follow the [React Native Environment Setup Guide](https://reactnative.dev/docs/set-up-your-environment)

### Installation

1. **Clone the repository**

   ```bash
   git clone <your-repo-url>
   cd MPCWeatherApp
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **iOS additional setup** (macOS only)
   ```bash
   # Install CocoaPods dependencies
   cd ios
   pod install
   cd ..
   ```

### Running the App

1. **Start Metro bundler**

   ```bash
   npm start
   ```

2. **Run on your platform** (open a new terminal)

   **For Android:**

   ```bash
   npm run android
   ```

   **For iOS:**

   ```bash
   npm run ios
   ```

## 🔧 Configuration

### API Key Setup

The app uses OpenWeatherMap API. The current API key is included for demo purposes, but for production use:

1. Get your free API key from [OpenWeatherMap](https://openweathermap.org/api)
2. Open `src/weatherService.ts`
3. Replace the `API_KEY` value with your key:
   ```typescript
   const API_KEY = 'your_api_key_here';
   ```

## 📱 How to Use

1. **Launch the app** on your device/emulator
2. **Enter a city name** in the search bar
3. **Tap the search button** to get weather data
4. **View weather details** including:
   - Current temperature
   - Weather description
   - Humidity percentage
   - Wind speed
   - "Feels like" temperature

### Weather Conditions

The app dynamically changes its appearance based on weather:

- ☀️ **Clear/Sunny**: Warm orange gradient
- ☁️ **Cloudy**: Cool blue gradient
- 🌧️ **Rainy**: Dark gray gradient
- ❄️ **Snowy**: Light blue to white gradient
- 🌫️ **Other**: Purple gradient

## 🛠️ Development

### Project Structure

```
MPCWeatherApp/
├── src/
│   ├── SearchBar.tsx      # Search input component
│   ├── WeatherDisplay.tsx # Weather information display
│   ├── Loading.tsx        # Loading animation
│   └── weatherService.ts  # API service functions
├── App.tsx               # Main app component
└── package.json          # Dependencies and scripts
```

### Available Scripts

- `npm start` - Start Metro bundler
- `npm run android` - Run on Android
- `npm run ios` - Run on iOS
- `npm run lint` - Run ESLint

### Hot Reloading

When you make changes to the code:

- The app automatically reloads with your changes
- For manual reload:
  - **Android**: Press `R` twice or `Ctrl+M` → Reload
  - **iOS**: Press `R` in simulator

## 🔍 Troubleshooting

### Common Issues

**App won't start:**

- Ensure Node.js version 20+ is installed
- Run `npm install` to install dependencies
- For iOS: Run `pod install` in the ios folder

**Network errors:**

- Check your internet connection
- Verify the API key is valid
- The app includes an API key test feature

**Build errors:**

- Clean and rebuild: `npx react-native clean`
- For Android: Clean in Android Studio
- For iOS: Clean build folder in Xcode

### Getting Help

- [React Native Troubleshooting](https://reactnative.dev/docs/troubleshooting)
- [OpenWeatherMap API Documentation](https://openweathermap.org/api)
- Check the [React Native Environment Setup](https://reactnative.dev/docs/set-up-your-environment)

## 📄 Technical Details

- **React Native**: 0.81.1
- **TypeScript**: Latest
- **API**: OpenWeatherMap Current Weather API
- **HTTP Client**: Axios
- **Styling**: React Native StyleSheet with glassmorphism effects

## 🤝 Contributing

Feel free to submit issues and pull requests to improve the app!

## 📜 License

This project is open source and available under the MIT License.
