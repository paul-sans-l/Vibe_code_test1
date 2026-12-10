import { API_CONFIG, hasKey } from '../config/api';

const DEMO_ARTICLES = [
  { title: 'Add your news API key to see real headlines', source: 'Demo', url: '#' },
  { title: 'Local developer builds a handy React toolbox', source: 'Demo', url: '#' },
  { title: 'Five tips for staying productive this week', source: 'Demo', url: '#' },
];

// Returns [{ title, source, url }]
export async function getHeadlines(topic = 'technology') {
  if (!hasKey('news')) {
    await new Promise((r) => setTimeout(r, 400));
    return DEMO_ARTICLES;
  }

  const { url, key } = API_CONFIG.news;
  // PLACEHOLDER request format (NewsAPI style) - adjust to your provider
  const res = await fetch(`${url}?category=${topic}&country=us&pageSize=10&apiKey=${key}`);
  if (!res.ok) throw new Error(`News request failed (${res.status})`);
  const data = await res.json();
  return data.articles.map((a) => ({ title: a.title, source: a.source?.name, url: a.url }));
}
