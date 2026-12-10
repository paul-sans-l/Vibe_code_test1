import { useState } from 'react';
import { getWeather } from '../services/weather';
import { hasKey } from '../config/api';
import DemoNotice from './DemoNotice';

export default function Weather() {
  const [city, setCity] = useState('London');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const search = async (e) => {
    e.preventDefault();
    if (!city.trim()) return;
    setLoading(true);
    setError('');
    try {
      setData(await getWeather(city.trim()));
    } catch (err) {
      setError(err.message);
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section>
      <h2>Weather</h2>
      {!hasKey('weather') && <DemoNotice envVar="VITE_WEATHER_API_KEY" />}
      <form onSubmit={search} className="row">
        <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="City name" />
        <button type="submit" disabled={loading}>{loading ? '...' : 'Search'}</button>
      </form>
      {error && <p className="error">{error}</p>}
      {data && (
        <div className="result">
          <h3>{data.city}</h3>
          <p className="big">{data.temp}°C</p>
          <p>{data.description}</p>
          <p className="muted">Humidity {data.humidity}% · Wind {data.wind} m/s</p>
        </div>
      )}
    </section>
  );
}
