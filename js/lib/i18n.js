/* ======================================================================
 * Interface language helper
 * File: js/lib/i18n.js
 *
 * The interface language follows the course direction:
 *   Serbian course (courseMode 'sr') -> English interface
 *   English course (courseMode 'en') -> Serbian interface
 *
 * pick('English text', 'Srpski tekst') returns the string for the current
 * interface language. setUiLang is called by <App> before it renders.
 * ====================================================================== */
const UI_LANG = {
  current: 'en'
};
function setUiLang(lang) {
  UI_LANG.current = lang === 'sr' ? 'sr' : 'en';
}
function uiLang() {
  return UI_LANG.current;
}
function pick(en, sr) {
  return UI_LANG.current === 'sr' ? sr : en;
}
