# Almaty Air Companion

A modern, mobile-first air quality app for Almaty, Kazakhstan, inspired by the Xiaomi Smart Air Purifier UI.

## Features

- **Real-time Air Quality**: Fetches live data from **Almaty Air Initiative** (api.air.org.kz)
- **City-wide Averages**: Aggregates data from multiple monitoring stations across Almaty
- **Visual Status**: Glowing circle indicator showing AQI with color-coded categories
- **Household Profiles**: Tailored alerts for children, older adults, pregnant individuals, and people with respiratory/heart conditions
- **Indoor Mode**: Compare outdoor quality with your indoor feeling
- **Pollutant Details**: View PM2.5, PM10, NO2 levels on the main screen
- **Privacy First**: All settings stored locally on your device

## Data Source

This app uses the **Almaty Air Initiative API** (https://api.air.org.kz), which provides:
- Real-time measurements from multiple monitoring stations
- PM2.5, PM10, NO2, SO2, and CO data
- Coverage across all 8 districts of Almaty
- Free, open API with no authentication required

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run locally:
   ```bash
   npm run dev
   ```

3. Build for production:
   ```bash
   npm run build
   ```

## Tech Stack

- **React** + **Vite** for fast development
- **Lucide React** for icons
- **Recharts** for data visualization (future feature)
- Pure CSS with dark theme

## Air Quality Index (AQI) Categories

- **0-50 (Good)**: Green - Safe for everyone
- **51-100 (Moderate)**: Yellow - Acceptable, sensitive people should be cautious
- **101-150 (Unhealthy for Sensitive Groups)**: Orange - Sensitive groups should limit outdoor time
- **151-200 (Unhealthy)**: Red - Everyone should reduce outdoor activities
- **201-300 (Very Unhealthy)**: Purple - Avoid outdoor activities
- **301+ (Hazardous)**: Maroon - Stay indoors

## Credits

Data provided by **Almaty Air Initiative** - a community-driven project monitoring air quality in Almaty.
