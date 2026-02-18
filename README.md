# ⛅ Weather App

A modern, responsive, single-page weather application built with **Next.js 16** and **Tailwind CSS**. It provides real-time weather data, detailed hourly & daily forecasts, and beautiful visualizations using **Open-Meteo** as the primary data source, with automatic fallback to **Met.no** for resilience.

## ✨ Features

- **Micro-Animations & Glassmorphism UI**: A stunning dark-mode interface with blurred cards, smooth transitions, and dynamic gradients.
- **Real-Time Weather Data**: Utilizing Open-Meteo's powerful API for accurate current, hourly, and daily forecasts.
- **Robust Caching**: Powered by **TanStack Query** (React Query) with aggressive caching strategies (30 min stale time, 1 hr garbage collection) to minimize API calls and ensure instant load times.
- **Automatic API Fallback**: Built-in redundancy. If the primary Open-Meteo API fails, the app seamlessly switches to **Met.no** (Norwegian Meteorological Institute) data without user interruption.
- **Detailed Metrics**:
  - **Current Conditions**: Temperature, "Feels Like", Wind Speed/Direction, Humidity, Pressure, UV Index.
  - **24-Hour Forecast**: Scrollable hourly breakdown with precipitation probability.
  - **7-Day Forecast**: Weekly overview with min/max temperatures and visual temperature range bars.
  - **Sun & Moon**: Sunrise, sunset, and daylight duration.
- **City Search & Autocomplete**: Search for any city worldwide with instant suggestions.
- **Mobile Responsive**: Fully optimized layout that adapts from mobile phones to large desktop screens.

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **State & Caching**: [@tanstack/react-query](https://tanstack.com/query/latest)
- **Icons**: Standard Emoji & SVG Icons
- **APIs**:
  - [Open-Meteo](https://open-meteo.com/) (Weather & Geocoding)
  - [Met.no](https://api.met.no/) (Fallback Weather Data)

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/kuldeepyeware/weather-app.git
cd weather-app
```

### 2. Install dependencies

```bash
npm install
# or
yarn install
```

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📂 Project Structure

```
├── app/
│   ├── layout.tsx      # Root layout with QueryProvider
│   ├── page.tsx        # Main page orchestrator
│   └── globals.css     # Global styles & theme variables
├── components/
│   └── weather/        # All weather-related UI components
│       ├── CurrentWeather.tsx
│       ├── HourlyForecast.tsx
│       ├── DailyForecast.tsx
│       ├── SearchBar.tsx
│       ├── Skeletons.tsx
│       └── ...
├── hooks/
│   └── useWeather.ts   # React Query hooks for fetching data
├── lib/
│   ├── api.ts          # Primary Open-Meteo API logic
│   ├── api-fallback.ts # Met.no fallback adapter
│   ├── types.ts        # TypeScript interfaces
│   └── utils.ts        # Helper functions
└── public/
```

## ⚡ Performance & Caching Strategy

The app uses an aggressive caching strategy to respect API rate limits and provide a snappy user experience:

- **Stale Time (30 mins)**: Data is considered fresh for 30 minutes. Navigating between cities or refreshing components within this window triggers zero network requests.
- **Garbage Collection (60 mins)**: Inactive data remains in memory for an hour before being cleared.
- **Failover**: If `api.ts` encounters an error from Open-Meteo, it catches the exception and immediately invokes `api-fallback.ts` to fetch from Met.no, ensuring high availability.

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
