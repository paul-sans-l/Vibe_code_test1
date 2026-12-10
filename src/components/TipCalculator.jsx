import { useState } from 'react';

// Pure calculation - no API needed
export default function TipCalculator() {
  const [bill, setBill] = useState(50);
  const [tip, setTip] = useState(15);
  const [people, setPeople] = useState(1);

  const tipAmount = (bill * tip) / 100;
  const total = bill + tipAmount;
  const perPerson = total / Math.max(1, people);

  return (
    <section>
      <h2>Tip Calculator</h2>
      <div className="grid">
        <label>
          Bill amount
          <input type="number" min="0" step="any" value={bill} onChange={(e) => setBill(Number(e.target.value))} />
        </label>
        <label>
          Tip: {tip}%
          <input type="range" min="0" max="30" value={tip} onChange={(e) => setTip(Number(e.target.value))} />
        </label>
        <label>
          Split between
          <input type="number" min="1" value={people} onChange={(e) => setPeople(Number(e.target.value))} />
        </label>
      </div>
      <div className="result">
        <p>Tip: <strong>{tipAmount.toFixed(2)}</strong></p>
        <p>Total: <strong>{total.toFixed(2)}</strong></p>
        <p className="big">
          {perPerson.toFixed(2)} <span className="muted">per person</span>
        </p>
      </div>
    </section>
  );
}
