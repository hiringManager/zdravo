/* ======================================================================
 * Unit tests for the pure helpers (text, hotkeys, storage, rollover).
 * File: tools/test-lib.js
 *
 * Run from the project root:  node tools/test-lib.js
 * ====================================================================== */
const fs = require('fs');
const path = require('path');
const assert = require('assert');

const ROOT = path.join(__dirname, '..');
const read = file => fs.readFileSync(path.join(ROOT, file), 'utf8');
const evaluate = (code, expression) => eval(`${code}\n; (${expression})`);

// storage.js touches localStorage only inside load/save; stub it for the test.
const store = {};
global.localStorage = {
  getItem: key => (key in store ? store[key] : null),
  setItem: (key, value) => {
    store[key] = String(value);
  },
  removeItem: key => {
    delete store[key];
  }
};

const lib = evaluate(
  [read('js/lib/i18n.js'), read('js/lib/utils.js'), read('js/lib/text.js'), read('js/core/storage.js')].join('\n'),
  '{ latinToCyrillic, normalizeText, answersMatch, getNumberHotkeyIndex, shuffleArray, trapTabKey, applyHeartRegen, applyDailyRollover, normalizePersistedState, sanitizeResumeSession, getDefaultAppState, savePersistedState, loadPersistedState, parseProgressBackup, HEART_REGEN_MS }'
);

let passed = 0;
const test = (name, fn) => {
  try {
    fn();
    passed += 1;
  } catch (error) {
    console.error(`FAIL ${name}\n  ${error.message}`);
    process.exitCode = 1;
  }
};
const eq = (actual, expected) => assert.deepStrictEqual(actual, expected);

test('latinToCyrillic maps letters and digraphs', () => {
  eq(lib.latinToCyrillic('Zdravo'), 'Здраво');
  eq(lib.latinToCyrillic('Ljubav i njiva'), 'Љубав и њива');
  eq(lib.latinToCyrillic('DŽEP, Džep, džep'), 'ЏЕП, Џеп, џеп');
});

test('latinToCyrillic keeps digraph exceptions', () => {
  eq(lib.latinToCyrillic('Nadživeti'), 'Надживети');
  eq(lib.latinToCyrillic('injekcija'), 'инјекција');
  eq(lib.latinToCyrillic('konjugacija'), 'конјугација');
});

test('latinToCyrillic handles empty input', () => {
  eq(lib.latinToCyrillic(''), '');
  eq(lib.latinToCyrillic(null), '');
});

test('normalizeText strips punctuation and optionally diacritics', () => {
  eq(lib.normalizeText('Kafa, molim!'), 'kafa molim');
  eq(lib.normalizeText('Šećer'), 'šećer');
  eq(lib.normalizeText('Šećer', true), 'secer');
});

test('answersMatch accepts case, punctuation, diacritics and both scripts', () => {
  eq(lib.answersMatch('zdravo', 'Zdravo'), true);
  eq(lib.answersMatch('Здраво', 'zdravo'), true);
  eq(lib.answersMatch('zdravo', 'Здраво'), true);
  eq(lib.answersMatch('secer', 'šećer'), true);
  eq(lib.answersMatch('djubre', 'đubre'), true);
  eq(lib.answersMatch('ljubav', 'љубав'), true);
  eq(lib.answersMatch('kafa!', 'kafa'), true);
  eq(lib.answersMatch('kafa', 'voda'), false);
  eq(lib.answersMatch('', 'kafa'), false);
});

test('getNumberHotkeyIndex maps digits and respects modifiers', () => {
  eq(lib.getNumberHotkeyIndex({ key: '3' }), 2);
  eq(lib.getNumberHotkeyIndex({ key: '3', ctrlKey: true }), -1);
  eq(lib.getNumberHotkeyIndex({ key: '3', altKey: true }, { allowModifiers: true }), 2);
  eq(lib.getNumberHotkeyIndex({ key: 'a' }), -1);
});

test('shuffleArray returns a permutation without mutating the input', () => {
  const input = [1, 2, 3, 4, 5];
  const shuffled = lib.shuffleArray(input);
  eq([...shuffled].sort(), [1, 2, 3, 4, 5]);
  eq(input, [1, 2, 3, 4, 5]);
  eq(lib.shuffleArray(null), []);
});

test('applyHeartRegen regenerates hearts from the tick', () => {
  const now = 1_700_000_000_000;
  const full = lib.applyHeartRegen({ hearts: 5, maxHearts: 5, heartTick: null });
  eq(full.heartTick, null);
  const two = lib.applyHeartRegen({ hearts: 3, maxHearts: 5, heartTick: now - 2 * lib.HEART_REGEN_MS }, now);
  eq(two.hearts, 5);
  eq(two.heartTick, null);
  const one = lib.applyHeartRegen({ hearts: 3, maxHearts: 5, heartTick: now - lib.HEART_REGEN_MS - 1000 }, now);
  eq(one.hearts, 4);
  eq(one.heartTick, now - 1000);
});

test('normalizePersistedState sanitizes malformed backups', () => {
  const state = lib.normalizePersistedState({
    totalXp: 'abc',
    maxHearts: 99,
    hearts: 3,
    onboarded: 'yes',
    completedLessonIds: ['a', 5, null],
    mistakes: { good: { mistakeCount: 2, srLatin: 'zdravo', enAnswer: 'hello' }, bad: { mistakeCount: 'x' }, empty: { mistakeCount: 1 } },
    customExercises: ['junk', { srLatin: 'hvala', enAnswer: 'thanks' }],
    achievements: { 'first-lesson': true, junk: 0, 'xp-100': 1 }
  });
  eq(state.totalXp, 0);
  eq(state.maxHearts, 5);
  eq(state.onboarded, true);
  eq(state.completedLessonIds, ['a']);
  eq(Object.keys(state.mistakes), ['good']);
  eq(state.customExercises.length, 1);
  eq(state.achievements, { 'first-lesson': true, 'xp-100': true });
});

test('sanitizeResumeSession keeps only usable sessions', () => {
  eq(lib.sanitizeResumeSession(null), null);
  eq(lib.sanitizeResumeSession([]), null);
  eq(lib.sanitizeResumeSession({ exercises: [] }), null);
  const clean = lib.sanitizeResumeSession({
    title: 'X',
    courseMode: 'en',
    exercises: [{ id: 'a', type: 'multiple-choice', junk: true }, { id: 'b' }, 'junk']
  });
  eq(clean.title, 'X');
  eq(clean.courseMode, 'en');
  eq(clean.exercises.length, 1);
  eq(clean.exercises[0].junk, true);
  eq(lib.normalizePersistedState({ resumeSession: { title: 'T', exercises: [{ id: 'a', type: 'word-bank' }] } }).resumeSession.exercises.length, 1);
});
test('save/load round-trips progress', () => {  const state = lib.getDefaultAppState();
  state.totalXp = 42;
  assert.strictEqual(lib.savePersistedState(state), true);
  eq(lib.loadPersistedState().totalXp, 42);
});

test('parseProgressBackup rejects junk and accepts progress objects', () => {
  eq(lib.parseProgressBackup('nope').ok, false);
  eq(lib.parseProgressBackup('[]').ok, false);
  eq(lib.parseProgressBackup('{"foo":1}').ok, false);
  eq(lib.parseProgressBackup('{"hearts":4}').ok, true);
});

test('applyDailyRollover resets stale XP and streak', () => {
  const base = { ...lib.getDefaultAppState(), todayXp: 40, lastXpDate: '2000-01-01', streak: 9, lastActiveDate: '2000-01-01' };
  const rolled = lib.applyDailyRollover(base);
  eq(rolled.todayXp, 0);
  eq(rolled.streak, 0);
  const fresh = lib.getDefaultAppState();
  assert.strictEqual(lib.applyDailyRollover(fresh), fresh);
});

if (process.exitCode) {
  console.error('test-lib: FAILED');
} else {
  console.log(`test-lib: OK (${passed} tests passed)`);
}
