const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const i18nCore = require('../js/i18n-core.js');

// The real "ui" block from the default language, so the tests exercise the
// strings every booking message actually renders.
const ui = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'content', 'en.json'), 'utf8')).ui;
const i18n = i18nCore.createI18n(ui);

// ── t(): lookup ──

test('t returns the stored string for a known key', () => {
  assert.equal(i18n.t('night'), 'night');
  assert.equal(i18n.t('nights'), 'nights');
  assert.equal(i18n.t('decimalSeparator'), '.');
});

test('t falls back to the key itself when the string is missing', () => {
  assert.equal(i18n.t('doesNotExist'), 'doesNotExist');
});

// ── t(): {placeholder} interpolation ──

test('t interpolates a single placeholder', () => {
  assert.equal(i18n.t('msgMaxGuests', { max: 8 }), 'Maximum 8 guests total (adults + children).');
});

test('t interpolates several placeholders and the same one twice', () => {
  assert.equal(
    i18n.t('msgMinStay', { min: 3, n: 2, nightsWord: 'nights' }),
    'Minimum stay is 3 nights. Your selection: 2 nights.',
  );
  // The same placeholder ({name}) appears twice in the subject.
  assert.equal(
    i18n.t('mailSubject', { name: 'Villa Test' }),
    'Booking Inquiry - Villa Test',
  );
});

test('t stringifies numeric values in a placeholder', () => {
  assert.equal(i18n.t('msgMaxGuests', { max: 0 }), 'Maximum 0 guests total (adults + children).');
  assert.equal(i18n.t('msgMaxGuests', { max: 12 }), 'Maximum 12 guests total (adults + children).');
});

test('t leaves an unknown placeholder in place', () => {
  assert.equal(i18n.t('msgMinStay', { n: 1, nightsWord: 'night' }), 'Minimum stay is {min} nights. Your selection: 1 night.');
});

test('t without vars returns the raw string untouched', () => {
  assert.equal(i18n.t('sent'), 'Thank you! Your inquiry has been sent.');
});

// ── plural() ──

test('plural returns the singular for exactly one', () => {
  assert.equal(i18n.plural(1, 'night', 'nights'), 'night');
  assert.equal(i18n.plural('1', 'night', 'nights'), 'night');
});

test('plural returns the plural for zero, many and non-numeric counts', () => {
  assert.equal(i18n.plural(0, 'night', 'nights'), 'nights');
  assert.equal(i18n.plural(2, 'night', 'nights'), 'nights');
  assert.equal(i18n.plural(12, 'guest', 'guests'), 'guests');
});

test('plural distinguishes night/guest word pairs independently', () => {
  assert.equal(i18n.plural(1, 'guest', 'guests'), 'guest');
  assert.equal(i18n.plural(3, 'guest', 'guests'), 'guests');
});

// ── locale and month/day names ──

test('createI18n exposes the locale and month/day names', () => {
  assert.equal(i18n.locale, 'en-US');
  assert.equal(i18n.months.length, 12);
  assert.equal(i18n.months[0], 'January');
  assert.equal(i18n.days.length, 7);
  assert.equal(i18n.days[6], 'Sun');
});

test('createI18n falls back to en-US when the locale is absent', () => {
  assert.equal(i18nCore.createI18n({}).locale, 'en-US');
});

test('t and plural tolerate an empty dictionary', () => {
  const empty = i18nCore.createI18n();
  assert.equal(empty.t('whatever'), 'whatever');
  assert.equal(empty.plural(2, 'a', 'b'), undefined);
});