/**
 * Pure i18n logic, extracted from i18n.js so it can be unit-tested without
 * a DOM. i18n.js keeps the document/window wiring (reading the language and
 * publishing window.SITE_I18N); this module holds the translation and
 * pluralization rules.
 *
 * Loaded before i18n.js, which reads it as window.I18N_CORE.
 */

(function (root) {
  'use strict';

  /** Translate: t(dict, 'msgMinStay', { min: 3, n: 2, nightsWord: 'nights' }) */
  function t(dict, key, vars) {
    let str = dict[key] !== undefined ? dict[key] : key;
    if (vars) {
      for (const k in vars) {
        str = str.split('{' + k + '}').join(String(vars[k]));
      }
    }
    return str;
  }

  /** Pluralized word for nights/guests: 1 -> singular key, otherwise plural. */
  function plural(dict, n, singularKey, pluralKey) {
    return String(n) === '1' || n === 1 ? dict[singularKey] : dict[pluralKey];
  }

  /**
   * Build the translation API for one language's UI strings (`dict`), the
   * same shape i18n.js publishes as window.SITE_I18N: a key lookup with
   * {placeholder} interpolation and a plural chooser, plus the locale and
   * month/day names the calendar renders.
   */
  function createI18n(dict) {
    const strings = dict || {};
    return {
      t: function (key, vars) {
        return t(strings, key, vars);
      },
      plural: function (n, singularKey, pluralKey) {
        return plural(strings, n, singularKey, pluralKey);
      },
      locale: strings.locale || 'en-US',
      months: strings.months,
      days: strings.days,
    };
  }

  const api = {
    t: t,
    plural: plural,
    createI18n: createI18n,
  };

  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.I18N_CORE = api;
  }
})(this);