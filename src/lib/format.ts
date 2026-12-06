const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const MON = MONTHS.map((m) => m.slice(0, 3));

/** '2025-08-16' → '16 August 2025'; '2025-08' → 'August 2025'; '2025' → '2025' */
export function formatDate(iso: string | null, style: 'long' | 'short' = 'long'): string {
  if (!iso) return '';
  const [y, m, d] = iso.split('-').map(Number);
  if (!m) return String(y);
  const month = style === 'long' ? MONTHS[m - 1] : MON[m - 1];
  return d ? `${d} ${month} ${y}` : `${month} ${y}`;
}

export const yearOf = (iso: string) => iso.slice(0, 4);

export function formatSpan(from: string, until?: string) {
  if (!until) return formatDate(from, 'short');
  const end = until === 'present' ? 'present' : formatDate(until, 'short');
  return `${formatDate(from, 'short')} – ${end}`;
}
