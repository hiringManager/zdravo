/* ======================================================================
 * Data integrity checks for the Zdravo content modules.
 * File: tools/check-data.js
 *
 * The app is plain classic scripts, so this harness loads the same files
 * into a Node function scope and asserts the invariants the UI relies on:
 * counts, unique ids, answers present in their options, word-bank tiles
 * covering the answer, fill-in-the-blank reconstruction and roleplay links.
 *
 * Run from the project root:  node tools/check-data.js
 * ====================================================================== */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const read = file => fs.readFileSync(path.join(ROOT, file), 'utf8');

const failures = [];
const check = (condition, message) => {
  if (!condition) failures.push(message);
};

// Classic scripts declare top-level consts, which an eval keeps in its own
// scope. Ending the evaluated code with an expression captures what we need.
const evaluate = (code, expression) => eval(`${code}\n; (${expression})`);

const { buildCurriculum, buildInverseCourse } = evaluate(
  [read('js/lib/utils.js'), read('js/lib/text.js'), read('data/curriculum.js'), read('data/inverse-course.js')].join('\n'),
  '{ buildCurriculum, buildInverseCourse }'
);
const roleplayScenarios = evaluate(read('data/roleplay-scenarios.js'), 'ROLEPLAY_SCENARIOS');

const normalize = value => String(value || '')
  .toLowerCase()
  .replace(/[.,!?;:„“"'()\-—…]/g, ' ')
  .replace(/\s+/g, ' ')
  .trim();

const serbianUnits = buildCurriculum();
const englishUnits = buildInverseCourse(serbianUnits);

// ------------------------------------------------------------------ counts
const stats = units => {
  let lessons = 0;
  let exercises = 0;
  units.forEach(unit => unit.lessons.forEach(lesson => {
    lessons += 1;
    exercises += lesson.exercises.length;
  }));
  return { units: units.length, lessons, exercises };
};
const expectCounts = (label, units) => {
  const s = stats(units);
  check(s.units === 55, `${label}: expected 55 units, got ${s.units}`);
  check(s.lessons === 440, `${label}: expected 440 lessons, got ${s.lessons}`);
  check(s.exercises === 6631, `${label}: expected 6631 exercises, got ${s.exercises}`);
  units.forEach((unit, index) => {
    check(unit.level, `${label}: unit ${index + 1} has no level`);
    check(unit.lessons.length === 8, `${label}: unit ${index + 1} has ${unit.lessons.length} lessons, expected 8`);
  });
};
expectCounts('Serbian course', serbianUnits);
expectCounts('English course', englishUnits);
check(JSON.stringify(englishUnits) === JSON.stringify(buildInverseCourse(buildCurriculum())), 'English course build is not deterministic');

// ------------------------------------------------- ids, fields and options
const lessonIds = new Set();
const exerciseIds = new Set();
[serbianUnits, englishUnits].forEach(units => units.forEach(unit => unit.lessons.forEach(lesson => {
  check(!lessonIds.has(lesson.id), `duplicate lesson id: ${lesson.id}`);
  lessonIds.add(lesson.id);
  lesson.exercises.forEach(exercise => {
    const where = `${lesson.id}/${exercise.id}`;
    check(!exerciseIds.has(exercise.id), `duplicate exercise id: ${exercise.id}`);
    exerciseIds.add(exercise.id);
    check(Boolean(exercise.type && exercise.srLatin && exercise.enAnswer && exercise.prompt), `${where}: missing required fields`);

    if (exercise.type === 'multiple-choice' || exercise.type === 'listen-and-tap') {
      const options = exercise.options || [];
      check(options.some(option => normalize(option) === normalize(exercise.enAnswer)), `${where}: answer not among options`);
      check(new Set(options.map(normalize)).size === options.length, `${where}: duplicate options ${JSON.stringify(options)}`);
    }
    if (exercise.type === 'script-recognition') {
      check((exercise.options || []).some(option => normalize(option) === normalize(exercise.srLatin)), `${where}: Latinica answer not among options`);
    }
    if (exercise.type === 'fill-in-the-blank') {
      check((exercise.optionsLatin || []).some(option => normalize(option) === normalize(exercise.answerLatin)), `${where}: fill answer not among options`);
      const rebuilt = normalize([exercise.sentenceBeforeLatin, exercise.answerLatin, exercise.sentenceAfterLatin].join(' '));
      check(rebuilt === normalize(exercise.srLatin), `${where}: fill does not reconstruct the phrase ("${rebuilt}" vs "${normalize(exercise.srLatin)}")`);
    }
    if (exercise.type === 'word-bank') {
      const tiles = (exercise.bankLatin || []).flatMap(word => normalize(word).split(' '));
      const missing = normalize(exercise.srLatin).split(' ').find(word => !tiles.includes(word));
      check(!missing, `${where}: word bank is missing "${missing}" (${JSON.stringify(exercise.bankLatin)})`);
    }
    if (exercise.type === 'match-pairs') {
      check((exercise.pairs || []).length >= 2, `${where}: match-pairs needs at least 2 pairs`);
    }
  });
})));

// ------------------------------------------ pair consistency (Serbian course)
// Within one lesson the same English text must not map to two different
// Serbian texts (or vice versa); that would mean a mislabeled pair.
serbianUnits.forEach(unit => unit.lessons.forEach(lesson => {
  const byEnglish = new Map();
  const bySerbian = new Map();
  lesson.exercises.forEach(exercise => {
    if (!exercise.enText || !exercise.srLatin) return;
    const en = normalize(exercise.enText);
    const sr = normalize(exercise.srLatin);
    if (byEnglish.has(en) && byEnglish.get(en) !== sr) {
      failures.push(`${lesson.id}: "${exercise.enText}" maps to both "${byEnglish.get(en)}" and "${sr}"`);
    }
    if (bySerbian.has(sr) && bySerbian.get(sr) !== en) {
      failures.push(`${lesson.id}: "${exercise.srLatin}" maps to both "${bySerbian.get(sr)}" and "${en}"`);
    }
    byEnglish.set(en, sr);
    bySerbian.set(sr, en);
  });
}));

// ------------------------------------------------------------ inverse titles
const titleData = evaluate(read('data/inverse-course.js'), '{ INVERSE_UNIT_TITLES, INVERSE_LESSON_TITLES }');
check(titleData.INVERSE_UNIT_TITLES.length === serbianUnits.length, `inverse unit titles: expected ${serbianUnits.length}, got ${titleData.INVERSE_UNIT_TITLES.length}`);
titleData.INVERSE_LESSON_TITLES.forEach((row, index) => {
  check(row.length === 8, `inverse lesson titles for unit ${index + 1}: expected 8, got ${row.length}`);
});

// ---------------------------------------------------------------- roleplay
const scenarioIds = new Set();
roleplayScenarios.forEach(scenario => {
  check(!scenarioIds.has(scenario.id), `duplicate scenario id: ${scenario.id}`);
  scenarioIds.add(scenario.id);
  const turns = scenario.turns || [];
  turns.forEach((turn, turnIndex) => {
    (turn.choices || []).forEach((choice, choiceIndex) => {
      if (choice.next == null || typeof choice.next === 'number') return;
      check(turns.some(candidate => candidate.id === choice.next), `${scenario.id} turn ${turnIndex} choice ${choiceIndex}: next "${choice.next}" does not exist`);
    });
    if (turn.ending) check(typeof turn.ending.id === 'string' && turn.ending.id.length > 0, `${scenario.id} turn ${turnIndex}: ending without an id`);
  });
});

// ------------------------------------------------------------------ report
if (failures.length > 0) {
  console.error(`check-data: ${failures.length} problem(s) found`);
  failures.forEach(failure => console.error(`  - ${failure}`));
  process.exit(1);
}
console.log(`check-data: OK (Serbian ${stats(serbianUnits).exercises} exercises, English ${stats(englishUnits).exercises} exercises, ${roleplayScenarios.length} roleplay scenarios)`);
