import test from 'node:test';
import assert from 'node:assert/strict';
import { WEDDING } from '../data/wedding';
import {
  formatMonthLong,
  formatMonthShort,
  formatWeekday,
  getCountdownParts,
  getDayNumber,
  getEventMotif,
  getMapsUrl,
  getStaggerDelayClass,
  groupEventsByVenue,
  sanitizeTelHref,
} from './weddingHelpers';

test('getMapsUrl builds encoded Google Maps link or uses explicit mapsUrl', () => {
  const url = getMapsUrl(WEDDING.venues.resort);
  assert.equal(
    url,
    'https://www.google.com/maps/dir/?api=1&destination=Stardom%20Resort%2C%20Ajmer%20Road%2C%20Jaipur',
  );

  const custom = getMapsUrl({
    ...WEDDING.venues.home,
    mapsUrl: 'https://maps.example.com/custom',
  });
  assert.equal(custom, 'https://maps.example.com/custom');
});

test('date formatting helpers return accurate UTC calendar parts', () => {
  assert.equal(getDayNumber('2027-01-23'), 23);
  assert.equal(formatWeekday('2027-01-23'), 'Saturday');
  assert.equal(formatMonthShort('2027-01-23'), 'JAN');
  assert.equal(formatMonthLong('2027-01-23'), 'January 2027');
});

test('getEventMotif maps ceremony names to traditional Indian motifs', () => {
  assert.equal(getEventMotif('Shri Ganesh Nimantran'), 'kalash');
  assert.equal(getEventMotif('Sankdi Vinayak'), 'kalash');
  assert.equal(getEventMotif('Mehendi'), 'mehendi');
  assert.equal(getEventMotif('Mahila Sangeet'), 'sangeet');
  assert.equal(getEventMotif('Haldi & Carnival'), 'haldi');
  assert.equal(getEventMotif('Swagat Baraat'), 'baraat');
  assert.equal(getEventMotif('Panigrahan Sanskar'), 'varmala');
  assert.equal(getEventMotif('Sagai & Tilak'), 'varmala');
  assert.equal(getEventMotif('Swaruchi Bhoj'), 'diya');
  assert.equal(getEventMotif('Paak'), 'lotus');
});

test('getStaggerDelayClass clamps stagger index safely', () => {
  assert.equal(getStaggerDelayClass(0), 'rv-s0');
  assert.equal(getStaggerDelayClass(3), 'rv-s3');
  assert.equal(getStaggerDelayClass(99), 'rv-s5');
  assert.equal(getStaggerDelayClass(-2), 'rv-s0');
});

test('groupEventsByVenue groups events in venue order and marks wedding day as featured', () => {
  const groups = groupEventsByVenue(WEDDING.events, WEDDING.venues);
  assert.equal(groups.length, 2);
  assert.equal(groups[0].venueKey, 'home');
  assert.equal(groups[1].venueKey, 'resort');

  assert.equal(groups[0].days.length, 4);
  assert.equal(groups[1].days.length, 2);

  const jan22 = groups[1].days[0];
  const jan23 = groups[1].days[1];
  assert.equal(jan22.isFeatured, false);
  assert.equal(jan23.isFeatured, true);
  assert.equal(jan23.list.some((e) => e.hero && e.name === 'Panigrahan Sanskar'), true);
});

test('getCountdownParts calculates padded remaining time and handles past targets', () => {
  const target = '2027-01-23T20:00:00+05:30';
  const targetMs = new Date(target).getTime();

  const twoDaysOneHour = targetMs - (2 * 864e5 + 1 * 36e5 + 5 * 6e4 + 9 * 1e3);
  assert.deepEqual(getCountdownParts(target, twoDaysOneHour), {
    isOver: false,
    days: '02',
    hours: '01',
    minutes: '05',
    seconds: '09',
  });

  assert.deepEqual(getCountdownParts(target, targetMs), {
    isOver: true,
    days: '00',
    hours: '00',
    minutes: '00',
    seconds: '00',
  });

  assert.deepEqual(getCountdownParts('invalid', Date.now()), {
    isOver: true,
    days: '00',
    hours: '00',
    minutes: '00',
    seconds: '00',
  });
});

test('sanitizeTelHref strips formatting spaces cleanly', () => {
  assert.equal(sanitizeTelHref('+91 98280 75212'), 'tel:+919828075212');
});
