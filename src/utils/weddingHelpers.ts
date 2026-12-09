import type { VenueInfo, VenueKey, WeddingEvent } from '../data/wedding';

export interface GroupedDay {
  date: string;
  dayNumber: number;
  weekday: string;
  monthShort: string;
  monthLong: string;
  list: WeddingEvent[];
  isFeatured: boolean;
}

export interface VenueEventGroup {
  venueKey: VenueKey;
  venue: VenueInfo;
  days: GroupedDay[];
}

export interface CountdownParts {
  isOver: boolean;
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
}

export type CeremonyMotif =
  | 'kalash'
  | 'diya'
  | 'mehendi'
  | 'sangeet'
  | 'haldi'
  | 'baraat'
  | 'varmala'
  | 'lotus';

export function getMapsUrl(venue: VenueInfo): string {
  return (
    venue.mapsUrl ||
    `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(venue.mapsQuery)}`
  );
}

function parseIsoUtcDate(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

export function getDayNumber(iso: string): number {
  return Number(iso.split('-')[2]);
}

export function formatWeekday(iso: string): string {
  return parseIsoUtcDate(iso).toLocaleDateString('en-IN', {
    weekday: 'long',
    timeZone: 'UTC',
  });
}

export function formatMonthShort(iso: string): string {
  return parseIsoUtcDate(iso)
    .toLocaleDateString('en-IN', { month: 'short', timeZone: 'UTC' })
    .toUpperCase();
}

export function formatMonthLong(iso: string): string {
  return parseIsoUtcDate(iso).toLocaleDateString('en-IN', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export function getEventMotif(eventName: string): CeremonyMotif {
  const n = eventName.toLowerCase();
  if (n.includes('ganesh') || n.includes('vinayak')) return 'kalash';
  if (n.includes('mehendi')) return 'mehendi';
  if (n.includes('sangeet')) return 'sangeet';
  if (n.includes('haldi')) return 'haldi';
  if (n.includes('baraat')) return 'baraat';
  if (n.includes('panigrahan') || n.includes('sagai')) return 'varmala';
  if (n.includes('bhoj') || n.includes('bhaat')) return 'diya';
  return 'lotus';
}

export function getStaggerDelayClass(index: number, prefix = 'rv-s'): string {
  const clamped = Math.max(0, Math.min(index, 5));
  return `${prefix}${clamped}`;
}

export function groupEventsByVenue(
  events: WeddingEvent[],
  venues: Record<VenueKey, VenueInfo>,
): VenueEventGroup[] {
  const order: VenueKey[] = [];
  const byVenue: Partial<Record<VenueKey, { days: GroupedDay[]; idx: Record<string, number> }>> = {};

  for (const event of events) {
    let group = byVenue[event.venue];
    if (!group) {
      group = { days: [], idx: {} };
      byVenue[event.venue] = group;
      order.push(event.venue);
    }

    if (group.idx[event.date] === undefined) {
      group.idx[event.date] = group.days.length;
      group.days.push({
        date: event.date,
        dayNumber: getDayNumber(event.date),
        weekday: formatWeekday(event.date),
        monthShort: formatMonthShort(event.date),
        monthLong: formatMonthLong(event.date),
        list: [],
        isFeatured: false,
      });
    }

    const day = group.days[group.idx[event.date]];
    day.list.push(event);
    if (event.main) {
      day.isFeatured = true;
    }
  }

  return order.map((venueKey) => ({
    venueKey,
    venue: venues[venueKey],
    days: byVenue[venueKey]!.days,
  }));
}

export function getCountdownParts(targetIso: string, nowMs: number): CountdownParts {
  const targetMs = new Date(targetIso).getTime();
  const diff = targetMs - nowMs;

  if (Number.isNaN(targetMs) || diff <= 0) {
    return {
      isOver: true,
      days: '00',
      hours: '00',
      minutes: '00',
      seconds: '00',
    };
  }

  const days = Math.floor(diff / 864e5);
  const hours = Math.floor((diff % 864e5) / 36e5);
  const minutes = Math.floor((diff % 36e5) / 6e4);
  const seconds = Math.floor((diff % 6e4) / 1e3);

  return {
    isOver: false,
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
  };
}

export function sanitizeTelHref(phone: string): string {
  return `tel:${phone.replace(/[^+\d]/g, '')}`;
}
