// ---------------------------------------------------------------
// External API configuration (placeholders)
// Put your real values in a ".env" file (see .env.example).
// If a key is empty, the matching tool falls back to demo data.
// ---------------------------------------------------------------
export const API_CONFIG = {
  weather: {
    key: import.meta.env.VITE_WEATHER_API_KEY || '',
    url: import.meta.env.VITE_WEATHER_API_URL || 'YOUR_WEATHER_API_URL',
  },
  currency: {
    key: import.meta.env.VITE_CURRENCY_API_KEY || '',
    url: import.meta.env.VITE_CURRENCY_API_URL || 'YOUR_CURRENCY_API_URL',
  },
  news: {
    key: import.meta.env.VITE_NEWS_API_KEY || '',
    url: import.meta.env.VITE_NEWS_API_URL || 'YOUR_NEWS_API_URL',
  },
};

export const hasKey = (service) => Boolean(API_CONFIG[service].key);
