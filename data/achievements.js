/* ======================================================================
 * Data: achievement definitions
 * File: data/achievements.js
 *
 * Each achievement has a stable id (what is stored in saved progress), an
 * icon from the inline icon set, English/Serbian copy, and a `check(context)`
 * predicate evaluated by <App> whenever progress changes.
 * ====================================================================== */
const ACHIEVEMENTS = [{
  id: 'first-lesson',
  icon: 'check',
  title: 'First Step',
  titleSr: 'Prvi korak',
  description: 'Complete your first lesson.',
  descriptionSr: 'Završite prvu lekciju.',
  check: ctx => ctx.completedLessonIds.length >= 1
}, {
  id: 'five-lessons',
  icon: 'star',
  title: 'On a Roll',
  titleSr: 'U zamahu',
  description: 'Complete five lessons.',
  descriptionSr: 'Završite pet lekcija.',
  check: ctx => ctx.completedLessonIds.length >= 5
}, {
  id: 'xp-100',
  icon: 'bolt',
  title: '100 XP',
  titleSr: '100 XP',
  description: 'Earn your first 100 XP.',
  descriptionSr: 'Zaradite prvih 100 XP.',
  check: ctx => ctx.totalXp >= 100
}, {
  id: 'xp-500',
  icon: 'award',
  title: '500 XP',
  titleSr: '500 XP',
  description: 'Earn 500 XP.',
  descriptionSr: 'Zaradite 500 XP.',
  check: ctx => ctx.totalXp >= 500
}, {
  id: 'streak-7',
  icon: 'flame',
  title: '7-Day Streak',
  titleSr: 'Niz od 7 dana',
  description: 'Learn seven days in a row.',
  descriptionSr: 'Učite sedam dana uzastopno.',
  check: ctx => ctx.streak >= 7
}, {
  id: 'unit-mastered',
  icon: 'grid',
  title: 'Unit Mastered',
  titleSr: 'Jedinica savladana',
  description: 'Finish every lesson in a unit.',
  descriptionSr: 'Završite sve lekcije u jednoj jedinici.',
  check: ctx => ctx.masteredUnits >= 1
}, {
  id: 'story-teller',
  icon: 'chat',
  title: 'Storyteller',
  titleSr: 'Pripovedač',
  description: 'Complete three stories.',
  descriptionSr: 'Završite tri priče.',
  check: ctx => ctx.completedScenarioIds.length >= 3
}];
