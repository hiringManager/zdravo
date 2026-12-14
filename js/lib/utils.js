/* ======================================================================
 * Shuffling, part-of-speech heuristics and keyboard helpers
 * File: js/lib/utils.js
 * ====================================================================== */
function shuffleArray(list) {
  if (!Array.isArray(list)) return [];
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
function inferPartOfSpeech(lat, en) {
  const cleanLat = (lat || '').trim().toLowerCase();
  const cleanEn = (en || '').trim().toLowerCase();
  const words = cleanLat.split(/\s+/).filter(Boolean);
  const ADJECTIVE_EN = new Set(['beautiful', 'tall', 'strong', 'short', 'thin', 'cheerful', 'good', 'bad', 'young', 'old', 'new', 'fast', 'slow', 'hot', 'warm', 'cold', 'fresh', 'sweet', 'salty', 'spicy', 'kind', 'smart', 'happy', 'sad', 'tired', 'sunny', 'big', 'small', 'long', 'easy', 'difficult', 'important', 'expensive', 'cheap', 'clean', 'dirty', 'quiet', 'loud', 'heavy', 'light', 'full', 'empty', 'open', 'closed', 'right', 'wrong', 'correct', 'ready', 'free', 'busy']);
  const enCore = cleanEn.replace(/^very\s+/, '').replace(/^(a|an|the)\s+/, '');
  if (ADJECTIVE_EN.has(enCore)) return 'adjective';
  if (words.length > 1 || /[.!?]/.test(cleanLat)) {
    return 'phrase';
  }
  if (/^(to\s+|i\s+am\s+|i\s+want\s+|i\s+have\s+|i\s+go\s+|i\s+need\s+)/.test(cleanEn) || /(ati|iti|eti|ići|sti)$/.test(cleanLat)) {
    return 'verb';
  }
  if (/(an|en|ni|ki|ski|čki|ški|ji|vi|no|na|ne|o|a|e)$/.test(cleanLat) && !/^(voda|kafa|ulica|knjiga|kuća|soba|škola|reka|pesma|salata|jabuka|majka|sestra|baka|pijaca|apoteka|pekara|prodavnica|karta|linija|poruka|lozinka|baterija|boja|slika|priča|kultura|planeta|zemlja|šuma|zvezda|trava|livada|obala|majica|jakna|cipele|pantalone|kifla|supa|riba|banana|jagoda|kocka|kafa)$/.test(cleanLat) && /^(very|big|small|good|bad|young|old|new|fast|slow|hot|cold|fresh|sweet|salty|spicy|kind|smart|happy|sad|tired|sunny|warm|first|second|third|many|little|enough|free|ready|possible|certain|honest|patient|brave|modest|better|best)/.test(cleanEn)) {
    return 'adjective';
  }
  return 'noun';
}
/**
 * Checks whether the user is currently typing in a text field.
 */
function isEditableTarget(target) {
  if (!target) return false;
  const tag = target.tagName ? target.tagName.toLowerCase() : '';
  return tag === 'input' || tag === 'textarea' || tag === 'select' || Boolean(target.isContentEditable);
}

/**
 * Maps Digit1..Digit9 / Numpad1..Numpad9 to a zero-based index.
 * Modifier chords are ignored unless allowModifiers is set (used by Alt+1..9 tab switching).
 */
function getNumberHotkeyIndex(e, {
  allowModifiers = false
} = {}) {
  if (!allowModifiers && (e.ctrlKey || e.metaKey || e.altKey)) return -1;
  if (e.key >= '1' && e.key <= '9') return Number(e.key) - 1;
  if (e.code && e.code.startsWith('Digit')) {
    const n = Number(e.code.slice(5));
    if (n >= 1 && n <= 9) return n - 1;
  }
  if (e.code && e.code.startsWith('Numpad')) {
    const n = Number(e.code.slice(6));
    if (n >= 1 && n <= 9) return n - 1;
  }
  return -1;
}

/**
 * True when a keyboard event should not trigger global app shortcuts.
 */
function shouldIgnoreHotkey(e) {
  return isEditableTarget(e.target) || e.ctrlKey || e.metaKey;
}

/**
 * Keeps Tab focus inside a modal/dialog container. Returns true when it
 * handled the event.
 */
function trapTabKey(e, container) {
  if (e.key !== 'Tab' || !container) return false;
  const focusable = container.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
  if (!focusable.length) return false;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
    return true;
  }
  if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
    return true;
  }
  return false;
}
