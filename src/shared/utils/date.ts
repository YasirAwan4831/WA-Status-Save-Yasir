export function formatDate(ts: number): string {
  return new Intl.DateTimeFormat('en-US', { year:'numeric', month:'short', day:'numeric' }).format(new Date(ts));
}
export function formatDateTime(ts: number): string {
  return new Intl.DateTimeFormat('en-US', { year:'numeric', month:'short', day:'numeric', hour:'2-digit', minute:'2-digit' }).format(new Date(ts));
}
export function isToday(ts: number): boolean {
  const d = new Date(ts), n = new Date();
  return d.getDate()===n.getDate() && d.getMonth()===n.getMonth() && d.getFullYear()===n.getFullYear();
}
