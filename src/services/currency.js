import { API_CONFIG, hasKey } from '../config/api';

const DEMO_RATES = { USD: 1, EUR: 0.92, GBP: 0.79, JPY: 151.2, CAD: 1.36, AUD: 1.52, INR: 83.3 };

export const CURRENCIES = Object.keys(DEMO_RATES);

// Returns how many `to` units equal 1 `from` unit
export async function getRate(from, to) {
  if (!hasKey('currency')) {
    // Demo data until you add an API key
    return { rate: DEMO_RATES[to] / DEMO_RATES[from], demo: true };
  }

  const { url, key } = API_CONFIG.currency;
  // PLACEHOLDER request format (ExchangeRate-API style) - adjust to your provider
  const res = await fetch(`${url}/${key}/pair/${from}/${to}`);
  if (!res.ok) throw new Error(`Currency request failed (${res.status})`);
  const data = await res.json();
  return { rate: data.conversion_rate };
}
