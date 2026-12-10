import { API_CONFIG, hasKey } from '../config/api';

// Returns { city, temp, description, humidity, wind }
export async function getWeather(city) {
  if (!hasKey('weather')) {
    // Demo data until you add an API key
    await new Promise((r) => setTimeout(r, 400));
    return { city, temp: 21, description: 'partly cloudy (demo)', humidity: 55, wind: 3.4, demo: true };
  }

  const { url, key } = API_CONFIG.weather;
  // PLACEHOLDER request format (OpenWeatherMap style) - adjust to your provider
  const res = await fetch(`${url}?q=${encodeURIComponent(city)}&units=metric&appid=${key}`);
  if (!res.ok) throw new Error(`Weather request failed (${res.status})`);
  const data = await res.json();

  return {
    city: data.name,
    temp: Math.round(data.main.temp),
    description: data.weather[0].description,
    humidity: data.main.humidity,
    wind: data.wind.speed,
  };
}
