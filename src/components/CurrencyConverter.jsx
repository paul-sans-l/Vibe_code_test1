import { useState } from 'react';
import { getRate, CURRENCIES } from '../services/currency';
import { hasKey } from '../config/api';
import DemoNotice from './DemoNotice';

export default function CurrencyConverter() {
  const [amount, setAmount] = useState(100);
  const [from, setFrom] = useState('USD');
  const [to, setTo] = useState('EUR');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const convert = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const { rate } = await getRate(from, to);
      setResult({ value: amount * rate, rate, from, to, amount });
    } catch (err) {
      setError(err.message);
      setResult(null);
    }
  };

  const swap = () => {
    setFrom(to);
    setTo(from);
  };

  return (
    <section>
      <h2>Currency Converter</h2>
      {!hasKey('currency') && <DemoNotice envVar="VITE_CURRENCY_API_KEY" />}
      <form onSubmit={convert} className="row wrap">
        <input
          type="number"
          min="0"
          step="any"
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
        />
        <select value={from} onChange={(e) => setFrom(e.target.value)}>
          {CURRENCIES.map((c) => <option key={c}>{c}</option>)}
        </select>
        <button type="button" className="secondary" onClick={swap}>⇄</button>
        <select value={to} onChange={(e) => setTo(e.target.value)}>
          {CURRENCIES.map((c) => <option key={c}>{c}</option>)}
        </select>
        <button type="submit">Convert</button>
      </form>
      {error && <p className="error">{error}</p>}
      {result && (
        <div className="result">
          <p className="big">{result.value.toFixed(2)} {result.to}</p>
          <p className="muted">
            {result.amount} {result.from} · 1 {result.from} = {result.rate.toFixed(4)} {result.to}
          </p>
        </div>
      )}
    </section>
  );
}
