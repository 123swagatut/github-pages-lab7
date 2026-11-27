export type Greeting = { greeting: string };

const rawHost = 'https://raw.githubusercontent.com';
const rawBranch = '123swagatut/github-pages-lab7/gh-pages';

export const dataUrl = process.env.NODE_ENV === 'development'
  ? 'http://127.0.0.1:3001/api/data'
  : `${rawHost}/${rawBranch}/static/db/data.json`;

export async function getGreeting(signal: AbortSignal): Promise<Greeting> {
  const response = await fetch(dataUrl, { signal });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);

  const data = await response.json();
  if (typeof data?.greeting !== 'string') throw new Error('Invalid greeting');
  return { greeting: data.greeting };
}
