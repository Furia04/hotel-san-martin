import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const booking = require('../js/booking.js');
const config = require('../js/config.js');

test('formatDateAR converts ISO dates to DD/MM/YYYY', () => {
  assert.equal(booking.formatDateAR('2026-12-05'), '05/12/2026');
  assert.equal(booking.formatDateAR(''), '');
});

test('validateStayDates accepts empty dates for general inquiries', () => {
  assert.deepEqual(booking.validateStayDates('', '', '2026-11-30'), { valid: true });
});

test('validateStayDates accepts valid future stay range', () => {
  assert.deepEqual(
    booking.validateStayDates('2026-12-01', '2026-12-04', '2026-11-30'),
    { valid: true }
  );
});

test('validateStayDates rejects missing pair, past check-in, or non-after check-out', () => {
  const onlyStart = booking.validateStayDates('2026-12-01', '', '2026-11-30');
  assert.equal(onlyStart.valid, false);

  const onlyEnd = booking.validateStayDates('', '2026-12-04', '2026-11-30');
  assert.equal(onlyEnd.valid, false);

  const pastStart = booking.validateStayDates('2026-11-20', '2026-11-22', '2026-11-30');
  assert.equal(pastStart.valid, false);

  const sameDay = booking.validateStayDates('2026-12-01', '2026-12-01', '2026-11-30');
  assert.equal(sameDay.valid, false);

  const reversed = booking.validateStayDates('2026-12-05', '2026-12-02', '2026-11-30');
  assert.equal(reversed.valid, false);
});

test('buildWhatsAppMessage formats complete inquiry cleanly', () => {
  const msg = booking.buildWhatsAppMessage({
    name: 'Lucía Fernández',
    contact: '264 555-0192',
    roomType: 'Doble Renovada',
    checkIn: '2026-12-10',
    checkOut: '2026-12-12',
    guests: '2',
    notes: 'Viajamos con nuestra mascota pequeña.',
  });

  assert.match(msg, /Lucía Fernández/);
  assert.match(msg, /Doble Renovada/);
  assert.match(msg, /10\/12\/2026 al 12\/12\/2026/);
  assert.match(msg, /2 huéspedes/);
  assert.match(msg, /mascota/);
});

test('buildWhatsAppMessage uses warm fallback when inquiry is empty', () => {
  const msg = booking.buildWhatsAppMessage({});
  assert.match(msg, /Hotel San Martín/);
  assert.match(msg, /San José de Jáchal/);
});

test('buildWhatsAppUrl encodes phone and message properly', () => {
  const url = booking.buildWhatsAppUrl(config.whatsappNumber, {
    roomType: 'Doble Clásica',
    guests: '1',
  });

  assert.ok(url.startsWith('https://wa.me/5492644475444?text='));
  assert.match(decodeURIComponent(url), /1 huésped/);
  assert.match(decodeURIComponent(url), /Doble Clásica/);
});

test('buildBookingUrl appends checkin, checkout, and group_adults when provided', () => {
  const url = booking.buildBookingUrl(config.bookingUrl, {
    checkIn: '2026-12-10',
    checkOut: '2026-12-13',
    guests: '3',
  });

  const parsed = new URL(url);
  assert.equal(parsed.searchParams.get('checkin'), '2026-12-10');
  assert.equal(parsed.searchParams.get('checkout'), '2026-12-13');
  assert.equal(parsed.searchParams.get('group_adults'), '3');
});

test('buildBookingUrl keeps clean base URL when dates are omitted', () => {
  const url = booking.buildBookingUrl(config.bookingUrl, {});
  const parsed = new URL(url);
  assert.equal(parsed.searchParams.get('checkin'), null);
  assert.equal(parsed.searchParams.get('checkout'), null);
});

test('buildGuideShareUrl creates a WhatsApp share link with welcome copy and guide URL', () => {
  const guideUrl = 'https://furia04.github.io/hotel-san-martin/guia.html';
  const shareUrl = booking.buildGuideShareUrl(guideUrl, config.name);

  assert.ok(shareUrl.startsWith('https://wa.me/?text='));
  const decoded = decodeURIComponent(shareUrl);
  assert.match(decoded, /Hotel San Martín/);
  assert.match(decoded, /Guía Digital del Huésped/);
  assert.match(decoded, /https:\/\/furia04\.github\.io\/hotel-san-martin\/guia\.html/);
});
