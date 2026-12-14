/* ======================================================================
 * Serbian Latinica <-> Ćirilica transliteration and text normalisation
 * File: js/lib/text.js
 * ====================================================================== */
function latinToCyrillic(input) {
  if (!input || typeof input !== 'string') return '';
  // Preserve digraph boundaries in morphologically prefixed words (e.g. nadživeti, injekcija, konjugacija)
  const digraphExceptions = [[/nadživ/g, 'наджив'], [/Nadživ/g, 'Наджив'], [/NADŽIV/g, 'НАДЖИВ'], [/injekc/g, 'инјекц'], [/Injekc/g, 'Инјекц'], [/INJEKC/g, 'ИНЈЕКЦ'], [/konjug/g, 'конјуг'], [/Konjug/g, 'Конјуг'], [/KONJUG/g, 'КОНЈУГ']];
  const digraphs = [['DŽ', 'Џ'], ['Dž', 'Џ'], ['dž', 'џ'], ['LJ', 'Љ'], ['Lj', 'Љ'], ['lj', 'љ'], ['NJ', 'Њ'], ['Nj', 'Њ'], ['nj', 'њ']];
  const charMap = {
    'A': 'А',
    'a': 'а',
    'B': 'Б',
    'b': 'б',
    'V': 'В',
    'v': 'в',
    'G': 'Г',
    'g': 'г',
    'D': 'Д',
    'd': 'д',
    'Đ': 'Ђ',
    'đ': 'ђ',
    'E': 'Е',
    'e': 'е',
    'Ž': 'Ж',
    'ž': 'ж',
    'Z': 'З',
    'z': 'з',
    'I': 'И',
    'i': 'и',
    'J': 'Ј',
    'j': 'ј',
    'K': 'К',
    'k': 'к',
    'L': 'Л',
    'l': 'л',
    'M': 'М',
    'm': 'м',
    'N': 'Н',
    'n': 'н',
    'O': 'О',
    'o': 'о',
    'P': 'П',
    'p': 'п',
    'R': 'Р',
    'r': 'р',
    'S': 'С',
    's': 'с',
    'T': 'Т',
    't': 'т',
    'Ć': 'Ћ',
    'ć': 'ћ',
    'U': 'У',
    'u': 'у',
    'F': 'Ф',
    'f': 'ф',
    'H': 'Х',
    'h': 'х',
    'C': 'Ц',
    'c': 'ц',
    'Č': 'Ч',
    'č': 'ч',
    'Š': 'Ш',
    'š': 'ш'
  };
  let result = input;
  for (const [pattern, replacement] of digraphExceptions) {
    result = result.replace(pattern, replacement);
  }
  for (const [lat, cyr] of digraphs) {
    result = result.split(lat).join(cyr);
  }
  return result.split('').map(ch => charMap[ch] || ch).join('');
}
function normalizeText(str, lenientDiacritics = false) {
  if (!str) return '';
  let cleaned = str.toLowerCase().replace(/[.,!?;:„“"'()\-—…]/g, ' ').replace(/\s+/g, ' ').trim();
  if (lenientDiacritics) {
    cleaned = cleaned.replace(/[čć]/g, 'c').replace(/š/g, 's').replace(/ž/g, 'z').replace(/đ/g, 'dj');
  }
  return cleaned;
}
/**
 * True when a typed answer matches the expected one, allowing for case,
 * punctuation, optional diacritics (secer = šećer, djubre = đubre) and either
 * script (zdravo = здраво, ljubav = љубав).
 */
function answersMatch(input, expected) {
  const typed = String(input || '').trim();
  const target = String(expected || '').trim();
  if (!typed || !target) return false;
  if (normalizeText(typed, true) === normalizeText(target, true)) return true;
  return normalizeText(latinToCyrillic(typed)) === normalizeText(latinToCyrillic(target));
}
