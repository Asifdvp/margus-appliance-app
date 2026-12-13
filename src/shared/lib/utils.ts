export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(" ");
}

const MONTHS_SHORT = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

// Content dates are stored as "DD.MM.YYYY". The site's readers are in Ohio,
// where "14.02.2026" reads as a European date (and "03.04.2026" reads as
// March 4th), so visible dates use the US style "Feb 14, 2026" instead.
// Built by hand rather than with Date/toLocaleDateString so the output never
// shifts by a day with the server's timezone.
export function formatDateUS(ddmmyyyy: string): string {
  const [day, month, year] = ddmmyyyy.split(".");
  const name = MONTHS_SHORT[Number(month) - 1];
  if (!name || !day || !year) return ddmmyyyy;
  return `${name} ${Number(day)}, ${year}`;
}

// "DD.MM.YYYY" -> "YYYY-MM-DD", the form a <time dateTime> attribute needs.
export function toISODay(ddmmyyyy: string): string {
  const [day, month, year] = ddmmyyyy.split(".");
  return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
}

// "YYYY-MM-DD" -> "Feb 14, 2026", for fields already stored as ISO days.
export function formatISODayUS(yyyymmdd: string): string {
  const [year, month, day] = yyyymmdd.split("-");
  return formatDateUS(`${day}.${month}.${year}`);
}
