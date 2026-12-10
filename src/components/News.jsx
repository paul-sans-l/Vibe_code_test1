import { useEffect, useState } from 'react';
import { getHeadlines } from '../services/news';
import { hasKey } from '../config/api';
import DemoNotice from './DemoNotice';

const TOPICS = ['technology', 'business', 'science', 'health', 'sports'];

export default function News() {
  const [topic, setTopic] = useState('technology');
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError('');
    getHeadlines(topic)
      .then((a) => !cancelled && setArticles(a))
      .catch((err) => !cancelled && setError(err.message))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [topic]);

  return (
    <section>
      <h2>News Headlines</h2>
      {!hasKey('news') && <DemoNotice envVar="VITE_NEWS_API_KEY" />}
      <div className="row wrap">
        {TOPICS.map((t) => (
          <button key={t} className={t === topic ? 'chip active' : 'chip'} onClick={() => setTopic(t)}>
            {t}
          </button>
        ))}
      </div>
      {loading && <p className="muted">Loading...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && (
        <ul className="list">
          {articles.map((a, i) => (
            <li key={i}>
              <a href={a.url} target="_blank" rel="noreferrer">{a.title}</a>
              <span className="muted">{a.source}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
