import { useState } from 'react';
import TodoList from './components/TodoList';
import Weather from './components/Weather';
import CurrencyConverter from './components/CurrencyConverter';
import News from './components/News';
import TipCalculator from './components/TipCalculator';

const TOOLS = [
  { id: 'todo', label: '✅ To-Do', component: TodoList },
  { id: 'weather', label: '🌤️ Weather', component: Weather },
  { id: 'currency', label: '💱 Currency', component: CurrencyConverter },
  { id: 'news', label: '📰 News', component: News },
  { id: 'tip', label: '🧮 Tip Calc', component: TipCalculator },
];

export default function App() {
  const [active, setActive] = useState(TOOLS[0].id);
  const Tool = TOOLS.find((t) => t.id === active).component;

  return (
    <div className="app">
      <header>
        <h1>Handy Tools</h1>
        <nav>
          {TOOLS.map((t) => (
            <button
              key={t.id}
              className={t.id === active ? 'tab active' : 'tab'}
              onClick={() => setActive(t.id)}
            >
              {t.label}
            </button>
          ))}
        </nav>
      </header>
      <main className="card">
        <Tool />
      </main>
    </div>
  );
}
