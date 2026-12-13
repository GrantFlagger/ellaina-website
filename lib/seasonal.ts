/*
 * Seasonal theming — date windows for small, temporary touches on the site.
 *
 * Christmas 2026: active from 13 Dec 2026 up to (not including) 1 Jan 2027,
 * in the visitor's local time. After that every seasonal element disappears
 * on its own; nothing needs to be deployed to switch it off.
 *
 * Components should use the useChristmasSeason() hook (lib/useChristmasSeason.ts)
 * rather than calling this during render: pages are prerendered at build time,
 * so checking the date only after mount keeps server and client HTML identical.
 */

export function isChristmasSeason(now: Date = new Date()): boolean {
  const start = new Date(2026, 11, 13); // 13 Dec 2026
  const end = new Date(2027, 0, 1); // 1 Jan 2027
  return now >= start && now < end;
}
