/*
  The full text of each essay, from src/content/essays/<slug>.md, exactly as
  written: paragraphs split on blank lines, nothing else parsed.
*/
const texts = import.meta.glob<string>('../../content/essays/*.md', { query: '?raw', import: 'default', eager: true });

export function paragraphsOf(slug: string): string[] {
  const raw = texts[`../../content/essays/${slug}.md`];
  if (!raw) return [];
  return raw
    .replace(/\r\n/g, '\n')
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}
