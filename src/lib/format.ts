export function formatDateHuman(dateISO: string): string {
  const d = new Date(dateISO);
  return new Intl.DateTimeFormat("es-CL", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(d);
}

export function diffToCountdown(dateISO: string): { days: number; hours: number; minutes: number } {
  const target = new Date(dateISO).getTime();
  const now = Date.now();
  const ms = Math.max(0, target - now);
  const days = Math.floor(ms / (1000 * 60 * 60 * 24));
  const hours = Math.floor((ms / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((ms / (1000 * 60)) % 60);
  return { days, hours, minutes };
}

export function slugToTitle(slug: string): string {
  return slug
    .split("-")
    .map((p) => p.slice(0, 1).toUpperCase() + p.slice(1))
    .join(" ");
}
