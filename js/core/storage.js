/* ======================================================================
 * Persistence, daily XP/streak helpers and heart regeneration
 * File: js/core/storage.js
 * ====================================================================== */
const STORAGE_KEY = 'zdravo_state_v1';
const LEGACY_STORAGE_KEY = 'srpskilingo_state_v1';
function getTodayKey() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}
function getYesterdayKey() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
/**
 * Refreshes day-scoped XP/streak while the app stays open across midnight.
 * Returns the same object when nothing changed so React can bail out.
 */
function applyDailyRollover(st) {
  const today = getTodayKey();
  const yesterday = getYesterdayKey();
  const todayXp = st.lastXpDate === today ? st.todayXp : 0;
  const streak = st.lastActiveDate && st.lastActiveDate !== today && st.lastActiveDate !== yesterday ? 0 : st.streak;
  if (todayXp === st.todayXp && streak === st.streak && st.lastXpDate === today) return st;
  return {
    ...st,
    todayXp,
    streak,
    lastXpDate: today
  };
}
const HEART_REGEN_MS = 20 * 60 * 1000;
const LISTEN_PAUSE_MS = 15 * 60 * 1000;
function applyHeartRegen(st, now = Date.now()) {
  const max = st.maxHearts || 5;
  if (st.hearts >= max) return st.heartTick === null ? st : {
    ...st,
    hearts: max,
    heartTick: null
  };
  const tick = typeof st.heartTick === 'number' ? st.heartTick : now;
  const gained = Math.floor((now - tick) / HEART_REGEN_MS);
  if (gained <= 0) return st.heartTick === tick ? st : {
    ...st,
    heartTick: tick
  };
  const hearts = Math.min(max, st.hearts + gained);
  return {
    ...st,
    hearts,
    heartTick: hearts >= max ? null : tick + gained * HEART_REGEN_MS
  };
}
function getDefaultAppState() {
  return {
    scriptMode: 'both',
    courseMode: 'sr',
    darkMode: false,
    dailyGoal: 20,
    todayXp: 0,
    lastXpDate: getTodayKey(),
    totalXp: 0,
    streak: 0,
    lastActiveDate: null,
    hearts: 5,
    maxHearts: 5,
    heartTick: null,
    completedBackup: null,
    unlockedAll: false,
    completedLessonIds: [],
    completedScenarioIds: [],
    discoveredEndings: {},
    mistakes: {},
    customExercises: [],
    listenPausedUntil: 0,
    levelFilter: 'all',
    collapsedUnits: {},
    onboarded: false,
    resumeSession: null,
    achievements: {}
  };
}
function savePersistedState(stateToSave) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stateToSave));
    return true;
  } catch {
    return false;
  }
}
function sanitizeIdList(raw) {
  return Array.isArray(raw) ? raw.filter(id => typeof id === 'string') : [];
}
function sanitizeMistakes(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const out = {};
  Object.entries(raw).forEach(([key, m]) => {
    if (!m || typeof m !== 'object' || Array.isArray(m)) return;
    const count = Number(m.mistakeCount);
    const srLatin = typeof m.srLatin === 'string' ? m.srLatin : '';
    const enAnswer = typeof m.enAnswer === 'string' ? m.enAnswer : '';
    if (!Number.isFinite(count) || count <= 0 || !srLatin || !enAnswer) return;
    out[key] = {
      exerciseId: typeof m.exerciseId === 'string' ? m.exerciseId : key,
      courseMode: m.courseMode === 'en' || m.courseMode === 'sr' ? m.courseMode : undefined,
      srLatin,
      srCyrillic: typeof m.srCyrillic === 'string' ? m.srCyrillic : '',
      enAnswer,
      grammarTip: typeof m.grammarTip === 'string' ? m.grammarTip : '',
      mistakeCount: Math.floor(count),
      lastMissedAt: Number.isFinite(m.lastMissedAt) ? m.lastMissedAt : 0
    };
  });
  return out;
}
function sanitizeCustomExercises(raw) {
  if (!Array.isArray(raw)) return [];
  return raw.filter(item => item && typeof item === 'object' && typeof item.srLatin === 'string' && typeof item.enAnswer === 'string').map((item, index) => ({
    id: typeof item.id === 'string' ? item.id : `custom-imported-${index}`,
    srLatin: item.srLatin,
    srCyrillic: typeof item.srCyrillic === 'string' ? item.srCyrillic : '',
    enAnswer: item.enAnswer,
    grammarTip: typeof item.grammarTip === 'string' ? item.grammarTip : ''
  }));
}
function sanitizeEndingMap(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const out = {};
  Object.entries(raw).forEach(([key, value]) => {
    if (!Array.isArray(value)) return;
    out[key] = value.filter(id => typeof id === 'string');
  });
  return out;
}
function sanitizeAchievements(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const out = {};
  Object.entries(raw).forEach(([id, value]) => {
    if (typeof id === 'string' && value) out[id] = true;
  });
  return out;
}
function sanitizeResumeSession(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const exercises = Array.isArray(raw.exercises) ? raw.exercises.filter(ex => ex && typeof ex === 'object' && !Array.isArray(ex) && typeof ex.id === 'string' && typeof ex.type === 'string') : [];
  if (exercises.length === 0) return null;
  return {
    title: typeof raw.title === 'string' ? raw.title : '',
    subtitle: typeof raw.subtitle === 'string' ? raw.subtitle : '',
    lessonId: typeof raw.lessonId === 'string' ? raw.lessonId : null,
    isInverse: Boolean(raw.isInverse),
    isPractice: Boolean(raw.isPractice),
    courseMode: raw.courseMode === 'en' ? 'en' : 'sr',
    exercises
  };
}
function normalizePersistedState(parsed) {
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return getDefaultAppState();
  const defaults = getDefaultAppState();
  const today = getTodayKey();
  const yesterday = getYesterdayKey();
  let todayXp = typeof parsed.todayXp === 'number' && !Number.isNaN(parsed.todayXp) ? parsed.todayXp : 0;
  if (parsed.lastXpDate !== today) {
    todayXp = 0;
  }
  let streak = typeof parsed.streak === 'number' && !Number.isNaN(parsed.streak) ? parsed.streak : 0;
  if (parsed.lastActiveDate && parsed.lastActiveDate !== today && parsed.lastActiveDate !== yesterday) {
    streak = 0;
  }
  const scriptMode = ['latin', 'cyrillic', 'both'].includes(parsed.scriptMode) ? parsed.scriptMode : 'both';
  const courseMode = parsed.courseMode === 'en' ? 'en' : 'sr';
  const darkMode = Boolean(parsed.darkMode);
  const dailyGoal = [10, 20, 50].includes(parsed.dailyGoal) ? parsed.dailyGoal : 20;
  const maxHearts = Number.isInteger(parsed.maxHearts) && parsed.maxHearts > 0 && parsed.maxHearts <= 5 ? parsed.maxHearts : 5;
  const hearts = typeof parsed.hearts === 'number' && !Number.isNaN(parsed.hearts) ? Math.max(0, Math.min(maxHearts, Math.floor(parsed.hearts))) : maxHearts;
  return applyHeartRegen({
    ...defaults,
    ...parsed,
    scriptMode,
    courseMode,
    darkMode,
    dailyGoal,
    todayXp,
    lastXpDate: today,
    totalXp: Number.isFinite(parsed.totalXp) ? Math.max(0, parsed.totalXp) : 0,
    streak,
    lastActiveDate: typeof parsed.lastActiveDate === 'string' ? parsed.lastActiveDate : null,
    hearts,
    maxHearts,
    heartTick: typeof parsed.heartTick === 'number' && Number.isFinite(parsed.heartTick) ? parsed.heartTick : null,
    completedBackup: Array.isArray(parsed.completedBackup) ? sanitizeIdList(parsed.completedBackup) : null,
    unlockedAll: Boolean(parsed.unlockedAll),
    completedLessonIds: sanitizeIdList(parsed.completedLessonIds),
    completedScenarioIds: sanitizeIdList(parsed.completedScenarioIds),
    discoveredEndings: sanitizeEndingMap(parsed.discoveredEndings),
    mistakes: sanitizeMistakes(parsed.mistakes),
    customExercises: sanitizeCustomExercises(parsed.customExercises),
    listenPausedUntil: typeof parsed.listenPausedUntil === 'number' && Number.isFinite(parsed.listenPausedUntil) ? parsed.listenPausedUntil : 0,
    levelFilter: ['all', 'A1', 'A2', 'B', 'C'].includes(parsed.levelFilter) ? parsed.levelFilter : 'all',
    collapsedUnits: parsed.collapsedUnits && typeof parsed.collapsedUnits === 'object' && !Array.isArray(parsed.collapsedUnits) ? parsed.collapsedUnits : {},
    // Older saved states predate onboarding; do not interrupt existing learners.
    onboarded: typeof parsed.onboarded === 'boolean' ? parsed.onboarded : true,
    resumeSession: sanitizeResumeSession(parsed.resumeSession),
    achievements: sanitizeAchievements(parsed.achievements)
  });
}
function loadPersistedState() {
  try {
    let raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      raw = localStorage.getItem(LEGACY_STORAGE_KEY);
    }
    if (!raw) return getDefaultAppState();
    return normalizePersistedState(JSON.parse(raw));
  } catch {
    return getDefaultAppState();
  }
}
function parseProgressBackup(rawText) {
  try {
    const parsed = JSON.parse(rawText);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return { ok: false, error: pick('That file does not contain a Zdravo progress object.', 'Ta datoteka ne sadrži Zdravo napredak.') };
    }
    const knownKeys = ['completedLessonIds', 'completedScenarioIds', 'totalXp', 'streak', 'hearts', 'scriptMode', 'courseMode', 'dailyGoal', 'todayXp', 'mistakes', 'customExercises', 'discoveredEndings'];
    if (!knownKeys.some(key => Object.prototype.hasOwnProperty.call(parsed, key))) {
      return { ok: false, error: pick('That JSON file does not look like a Zdravo progress backup.', 'Ta JSON datoteka ne izgleda kao Zdravo rezervna kopija.') };
    }
    return { ok: true, state: normalizePersistedState(parsed) };
  } catch {
    return { ok: false, error: pick('That file is not valid JSON.', 'Ta datoteka nije ispravan JSON.') };
  }
}
