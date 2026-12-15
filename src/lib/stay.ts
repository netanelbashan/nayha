/** Dates (YYYY-MM-DD) and guest count shared by the hero and the inquiry form. */
export type Stay = { arrivalDate: string; departureDate: string; guests: number };

export function offsetDate(value: string, days: number) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day + days)).toISOString().slice(0, 10);
}

/** Today in the visitor's own time zone. */
export function localToday() {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60_000).toISOString().slice(0, 10);
}

/** Applies a change, dropping a departure date that no longer follows the arrival. */
export function updateStay(stay: Stay, change: Partial<Stay>): Stay {
  const next = { ...stay, ...change };
  if (change.arrivalDate && next.departureDate && next.departureDate <= next.arrivalDate) {
    next.departureDate = "";
  }
  return next;
}
