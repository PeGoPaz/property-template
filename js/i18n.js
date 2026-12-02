/**
 * UI strings for the page's language.
 * The strings come from the "ui" block of content/<lang>.json, which
 * scripts/build.py writes to js/strings.<lang>.js; each page loads its own.
 * Loaded BEFORE booking.js / calendar.js / contact.js, which read window.SITE_I18N.
 */

(function () {
  'use strict';

  const dict = window.SITE_STRINGS || {};
  const i18n = window.I18N_CORE.createI18n(dict);

  window.SITE_I18N = {
    lang: document.documentElement.getAttribute('lang') || 'en',
    locale: i18n.locale,
    months: i18n.months,
    days: i18n.days,
    t: i18n.t,
    plural: i18n.plural,
  };
})();