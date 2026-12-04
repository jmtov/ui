// "hace 3 min" / "hace 2 h": no necesita más precisión que esa (importa si
// fue hace mucho o hace poco, no el instante exacto). `now` se inyecta para
// poder probarlo sin reloj.
export function relativeTime(ms: number, now = Date.now()): string {
  const sec = Math.floor((now - ms) / 1000);
  if (sec < 5) return 'recién';
  if (sec < 60) return `hace ${sec} s`;
  const min = Math.floor(sec / 60);
  if (min < 60) return `hace ${min} min`;
  const hr = Math.floor(min / 60);
  if (hr < 24) return `hace ${hr} h`;
  const days = Math.floor(hr / 24);
  return `hace ${days} d`;
}
