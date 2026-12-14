/* ======================================================================
 * Main application shell: state, handlers, sidebar/nav and screens
 * File: js/app.js
 * ====================================================================== */
/* TEMPORARY theme preview — remove this list, the picker state/effects and
 * the picker modal once a theme has been chosen. */
const THEME_PREVIEW_OPTIONS = [{
  id: 'default',
  name: 'Duolingo Blue',
  note: 'Current default — chunky blue',
  srNote: 'Trenutni podrazumevani izgled — puna plava',
  colors: ['#1CB0F6', '#FFC800', '#4B4B4B']
}, {
  id: 'spotify',
  name: 'Spotify',
  note: 'Near-black + neon green',
  srNote: 'Skoro crna + neonska zelena',
  colors: ['#1DB954', '#121212', '#A855F7']
}, {
  id: 'airbnb',
  name: 'Airbnb',
  note: 'White + coral + soft cards',
  srNote: 'Bela + koral + mekane kartice',
  colors: ['#FF385C', '#008489', '#FFB400']
}, {
  id: 'linear',
  name: 'Linear',
  note: 'Midnight indigo + crisp type',
  srNote: 'Ponoćno indigo + oštra tipografija',
  colors: ['#5E6AD2', '#8B5CF6', '#22D3EE']
}, {
  id: 'headspace',
  name: 'Headspace',
  note: 'Warm cream + orange + serif',
  srNote: 'Topla krem + narandžasta + serif',
  colors: ['#FF7A00', '#FFC93C', '#7BAE7F']
}, {
  id: 'calm',
  name: 'Calm',
  note: 'Navy night + lavender + serif',
  srNote: 'Noćno plava + lavanda + serif',
  colors: ['#7DA9FF', '#C9B6FF', '#74C7C0']
}];
// Google Fonts families each preview theme needs. Loaded on demand so the
// default theme only downloads Nunito.
const THEME_FONT_FAMILIES = {
  default: [],
  spotify: ['DM+Sans:wght@400;500;700'],
  airbnb: ['Plus+Jakarta+Sans:wght@400;500;600;700;800'],
  linear: ['Inter:wght@400;500;600;700;800'],
  headspace: ['DM+Sans:wght@400;500;700', 'Fraunces:wght@500;700'],
  calm: ['Inter:wght@400;500;600;700;800', 'Lora:wght@500;600;700']
};
const UNIT_THEMES = {
  blue: {
    header: 'unit-header unit-header-blue text-cream',
    edge: 'bg-brand/50',
    node: 'bg-brand-strong border-brand-strong text-cream',
    ping: 'bg-brand/50',
    soft: 'bg-brand-soft text-brand-ink',
    bar: 'bg-accent',
    badge: 'bg-black/20',
    body: 'bg-brand-soft/50'
  },
  purple: {
    header: 'unit-header unit-header-purple text-cream',
    edge: 'bg-secondary/50',
    node: 'bg-secondary border-secondary-strong text-cream',
    ping: 'bg-secondary/50',
    soft: 'bg-secondary-soft text-secondary-ink',
    bar: 'bg-cream',
    badge: 'bg-black/20',
    body: 'bg-secondary-soft/60'
  },
  red: {
    header: 'unit-header unit-header-red text-cream',
    edge: 'bg-danger/50',
    node: 'bg-danger border-danger-ink text-cream',
    ping: 'bg-danger/40',
    soft: 'bg-danger-soft text-danger-ink',
    bar: 'bg-cream',
    badge: 'bg-black/20',
    body: 'bg-danger-soft/50'
  },
  gold: {
    header: 'unit-header unit-header-gold text-on-accent',
    edge: 'bg-accent/60',
    node: 'bg-accent border-accent-strong text-on-accent',
    ping: 'bg-brand/40',
    soft: 'bg-accent-soft text-accent-ink',
    bar: 'bg-brand',
    badge: 'bg-white/40',
    body: 'bg-accent-soft/60'
  }
};
// Mistakes belong to the course that recorded them; legacy entries are Serbian.
const mistakeCourse = m => m.courseMode || (String(m.exerciseId || '').startsWith('en-') ? 'en' : 'sr');
const UNIT_THEME_ALIASES = {
  emerald: 'blue',
  teal: 'blue',
  cyan: 'purple',
  amber: 'gold',
  orange: 'gold',
  sky: 'blue',
  violet: 'purple',
  rose: 'red',
  indigo: 'blue'
};
// Single source of truth for navigation: sidebar, mobile tab bar and hotkeys.
const APP_NAV_ITEMS = [{
  id: 'learn',
  icon: 'home',
  label: 'Learn',
  mobileLabel: 'Learn',
  srLabel: 'Nauči',
  srMobileLabel: 'Nauči'
}, {
  id: 'stories',
  icon: 'chat',
  label: 'Stories',
  mobileLabel: 'Stories',
  srLabel: 'Priče',
  srMobileLabel: 'Priče'
}, {
  id: 'grammar',
  icon: 'book',
  label: 'Grammar',
  mobileLabel: 'Grammar',
  srLabel: 'Gramatika',
  srMobileLabel: 'Gramatika'
}, {
  id: 'tables',
  icon: 'grid',
  label: 'Verbs & Cases',
  mobileLabel: 'Tables',
  srLabel: 'Glagoli i padeži',
  srMobileLabel: 'Padeži'
}, {
  id: 'recnik',
  icon: 'search',
  label: 'Dictionary',
  mobileLabel: 'Dictionary',
  srLabel: 'Rečnik',
  srMobileLabel: 'Rečnik'
}, {
  id: 'flashcards',
  icon: 'cards',
  label: 'Flashcards',
  mobileLabel: 'Cards',
  srLabel: 'Kartice',
  srMobileLabel: 'Kartice'
}, {
  id: 'alphabet',
  icon: 'type',
  label: 'Alphabet',
  mobileLabel: 'Alphabet',
  srLabel: 'Azbuka',
  srMobileLabel: 'Azbuka'
}, {
  id: 'practice',
  icon: 'target',
  label: 'Practice',
  mobileLabel: 'Drill',
  srLabel: 'Vežba',
  srMobileLabel: 'Vežba'
}, {
  id: 'profile',
  icon: 'user',
  label: 'Profile',
  mobileLabel: 'Me',
  srLabel: 'Profil',
  srMobileLabel: 'Ja'
}];

function App() {
  const [appState, setAppState] = useState(() => loadPersistedState());
  const [activeTab, setActiveTab] = useState('learn');
  const [activeSession, setActiveSession] = useState(null);
  const [showHeartModal, setShowHeartModal] = useState(false);
  const [bannerNotice, setBannerNotice] = useState('');
  const [storageError, setStorageError] = useState(false);
  const [voicesReady, setVoicesReady] = useState(false);
  const goalReachedRef = useRef(null);
  const wasInSessionRef = useRef(false);
  useEffect(() => {
    if (activeSession) {
      wasInSessionRef.current = true;
      return;
    }
    if (!wasInSessionRef.current) return;
    wasInSessionRef.current = false;
    // Return focus to the page after a full-screen lesson closes.
    const main = document.querySelector('main');
    if (main) {
      main.setAttribute('tabindex', '-1');
      main.focus();
    }
  }, [activeSession]);
  // TEMPORARY theme preview state — safe to remove with the picker.
  const [themePreview, setThemePreview] = useState(() => {
    try {
      return localStorage.getItem('zdravo_theme_preview') || 'default';
    } catch {
      return 'default';
    }
  });
  const [showThemePicker, setShowThemePicker] = useState(false);
  const themeOpenerRef = useRef(null);
  const themeDialogRef = useRef(null);
  const openThemePicker = () => {
    themeOpenerRef.current = document.activeElement;
    setShowThemePicker(true);
  };
  const units = useMemo(() => buildCurriculum(), []);
  const isEnCourse = appState.courseMode === 'en';
  // Serbian course -> English interface; English course -> Serbian interface.
  setUiLang(isEnCourse ? 'sr' : 'en');
  const inverseUnits = useMemo(() => (isEnCourse ? buildInverseCourse(units) : []), [isEnCourse, units]);
  const learnUnits = useMemo(() => (isEnCourse ? inverseUnits : units), [isEnCourse, inverseUnits, units]);
  const speech = useMemo(() => createSerbianSpeechController(), [voicesReady]);
  useEffect(() => {
    setStorageError(!savePersistedState(appState));
  }, [appState]);
  useEffect(() => {
    const rootEl = document.documentElement;
    if (themePreview === 'default') {
      rootEl.removeAttribute('data-theme');
    } else {
      rootEl.setAttribute('data-theme', themePreview);
    }
    // Load the fonts of the selected preview theme on demand.
    const families = THEME_FONT_FAMILIES[themePreview] || [];
    const existing = document.getElementById('zdravo-theme-fonts');
    if (families.length === 0) {
      if (existing) existing.remove();
    } else {
      const href = `https://fonts.googleapis.com/css2?${families.map(f => `family=${f}`).join('&')}&display=swap`;
      const link = existing || document.createElement('link');
      link.id = 'zdravo-theme-fonts';
      link.rel = 'stylesheet';
      if (link.getAttribute('href') !== href) link.setAttribute('href', href);
      if (!existing) document.head.appendChild(link);
    }
    try {
      localStorage.setItem('zdravo_theme_preview', themePreview);
    } catch {
      // Theme preview is optional; ignore storage failures.
    }
  }, [themePreview]);
  useEffect(() => {
    if (!showThemePicker) return;
    const opener = themeOpenerRef.current;
    const onKeyDown = e => {
      if (e.key === 'Escape') setShowThemePicker(false);
      trapTabKey(e, themeDialogRef.current);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (opener && typeof opener.focus === 'function') opener.focus();
    };
  }, [showThemePicker]);
  useEffect(() => {
    const rootEl = document.documentElement;
    if (appState.darkMode) {
      rootEl.classList.add('dark');
    } else {
      rootEl.classList.remove('dark');
    }
  }, [appState.darkMode]);
  useEffect(() => {
    // The interface is English in the Serbian course and Serbian in the
    // English course; keep the document language in sync for screen readers.
    document.documentElement.lang = isEnCourse ? 'sr' : 'en';
    document.title = isEnCourse ? 'Zdravo — Engleski kurs' : 'Zdravo — Learn Serbian (Latinica & Ćirilica)';
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute('content', isEnCourse ? 'Zdravo — učite engleski kroz srpski interfejs: lekcije, gramatika, priče, rečnik i kartice.' : 'Zdravo — learn Serbian in Latinica and Ćirilica with lessons, grammar, stories, vocabulary and flashcards.');
    }
  }, [isEnCourse]);
  useEffect(() => {
    const id = setInterval(() => setAppState(prev => applyHeartRegen(applyDailyRollover(prev))), 30000);
    return () => clearInterval(id);
  }, []);
  // Unlock achievements whenever progress changes.
  useEffect(() => {
    const context = {
      completedLessonIds: appState.completedLessonIds,
      completedScenarioIds: appState.completedScenarioIds,
      totalXp: appState.totalXp,
      streak: appState.streak,
      masteredUnits: learnUnits.filter(u => u.lessons.length > 0 && u.lessons.every(l => appState.completedLessonIds.includes(l.id))).length
    };
    const unlocked = appState.achievements || {};
    const newly = ACHIEVEMENTS.filter(a => !unlocked[a.id] && a.check(context));
    if (newly.length === 0) return;
    setAppState(prev => {
      const next = {
        ...prev.achievements
      };
      newly.forEach(a => {
        next[a.id] = true;
      });
      return {
        ...prev,
        achievements: next
      };
    });
    setBannerNotice('\uD83C\uDFC6 ' + pick('Unlocked: ', 'Otključano: ') + newly.map(a => pick(a.title, a.titleSr)).join(' \u2022 '));
  }, [appState.completedLessonIds, appState.completedScenarioIds, appState.totalXp, appState.streak, appState.achievements, learnUnits]);
  useEffect(() => {
    if (!speech.supported) return;
    const handleVoicesChanged = () => setVoicesReady(v => !v);
    window.speechSynthesis.addEventListener('voiceschanged', handleVoicesChanged);
    return () => window.speechSynthesis.removeEventListener('voiceschanged', handleVoicesChanged);
  }, [speech]);
  const serbianVoiceAvailable = useMemo(() => Boolean(speech.findSerbianVoice()), [speech, voicesReady]);
  const englishVoiceAvailable = useMemo(() => Boolean(speech.findEnglishVoice()), [speech, voicesReady]);
  // Mobile engines expose an empty voice list until the first utterance, so
  // only warn about a missing voice when the device reports voices at all.
  const anyVoiceAvailable = useMemo(() => speech.getVoices().length > 0, [speech, voicesReady]);

  // Global tab shortcuts: Alt+1..9 (ignored while a lesson or modal is open)
  useEffect(() => {
    if (activeSession || showHeartModal || !appState.onboarded) return;
    const tabIds = APP_NAV_ITEMS.map(nav => nav.id);
    const onKeyDown = (e) => {
      if (shouldIgnoreHotkey(e) || !e.altKey) return;
      const idx = getNumberHotkeyIndex(e, { allowModifiers: true });
      if (idx >= 0 && tabIds[idx]) {
        e.preventDefault();
        setActiveTab(tabIds[idx]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeSession, showHeartModal]);

  const allBuiltInLessons = useMemo(() => {
    const list = [];
    learnUnits.forEach((u, uIdx) => {
      u.lessons.forEach((l, lIdx) => {
        list.push({
          ...l,
          unitId: u.id,
          unitTitle: u.title,
          unitNumber: uIdx + 1,
          lessonNumber: lIdx + 1
        });
      });
    });
    return list;
  }, [learnUnits]);
  const reviewPool = useMemo(() => {
    const list = [];
    units.forEach(u => {
      u.lessons.forEach(l => {
        l.exercises.forEach(ex => {
          if (ex.type !== 'match-pairs') list.push({
            ...ex,
            unitId: u.id,
            level: u.level
          });
        });
      });
    });
    return list;
  }, [units]);
  const focusPool = useMemo(() => {
    const doneSet = new Set(appState.completedLessonIds);
    const list = [];
    units.forEach(u => {
      u.lessons.forEach(l => {
        if (!doneSet.has(l.id)) return;
        l.exercises.forEach(ex => {
          if (ex.type !== 'match-pairs') list.push({
            ...ex,
            unitId: u.id,
            level: u.level
          });
        });
      });
    });
    return list;
  }, [units, appState.completedLessonIds]);
  const vocabularyEntries = useMemo(() => {
    const seen = new Set();
    const entries = [];
    // In the Serbian course `srLatin` is the Serbian headword and `enText` is
    // the English meaning. Inverse exercises store both languages under
    // different fields per exercise type, but feedbackTarget/feedbackSource
    // always hold the English/Serbian pair.
    learnUnits.forEach((u, uIdx) => {
      u.lessons.forEach(l => {
        l.exercises.forEach(ex => {
          if (ex.type === 'match-pairs') return;
          // Inverse exercises expose a reliable English/Serbian pair in
          // feedbackTarget/feedbackSource regardless of exercise type.
          const headword = isEnCourse
            ? (ex.feedbackTarget || ex.srLatin || '').trim()
            : (ex.srLatin || '').trim();
          const meaning = isEnCourse
            ? (ex.feedbackSource || ex.enText || ex.enAnswer || '').trim()
            : (ex.enText || ex.enAnswer || '').trim();
          if (!headword || !meaning) return;
          const dedupeKey = `${headword.toLowerCase()}|${meaning.toLowerCase()}`;
          if (seen.has(dedupeKey)) return;
          seen.add(dedupeKey);
          entries.push({
            key: ex.id,
            headword,
            headwordCyrillic: isEnCourse ? '' : ex.srCyrillic || latinToCyrillic(headword),
            meaning,
            lang: isEnCourse ? 'en' : 'sr',
            unitId: u.id,
            unitNumber: uIdx + 1,
            unitTitle: u.title,
            level: u.level || 'A1',
            pos: inferPartOfSpeech(isEnCourse ? meaning : headword, isEnCourse ? headword : meaning)
          });
        });
      });
    });
    return entries;
  }, [learnUnits, isEnCourse]);
  const handleReviewFlashcard = useCallback((card, rating) => {
    setAppState(prev => {
      const nextMistakes = {
        ...prev.mistakes
      };
      if (rating === 'again') {
        const existing = nextMistakes[card.id];
        nextMistakes[card.id] = {
          exerciseId: card.id,
          courseMode: card.courseMode === 'en' ? 'en' : 'sr',
          srLatin: card.srLatin || card.front,
          srCyrillic: card.srCyrillic || card.frontCyrillic,
          enAnswer: card.enAnswer || card.back,
          grammarTip: card.grammarTip || '',
          mistakeCount: existing ? existing.mistakeCount + 1 : 1,
          lastMissedAt: Date.now()
        };
      } else if (nextMistakes[card.id]) {
        const updatedCount = nextMistakes[card.id].mistakeCount - (rating === 'easy' ? 2 : 1);
        if (updatedCount <= 0) {
          delete nextMistakes[card.id];
        } else {
          nextMistakes[card.id] = {
            ...nextMistakes[card.id],
            mistakeCount: updatedCount
          };
        }
      }
      return {
        ...prev,
        mistakes: nextMistakes
      };
    });
  }, []);
  const activeMistakes = useMemo(() => {
    const course = isEnCourse ? 'en' : 'sr';
    return Object.values(appState.mistakes || {}).filter(m => m && m.mistakeCount > 0 && mistakeCourse(m) === course).sort((a, b) => (b.lastMissedAt || 0) - (a.lastMissedAt || 0));
  }, [appState.mistakes, isEnCourse]);
  const unlockedLessonSet = useMemo(() => {
    const set = new Set();
    allBuiltInLessons.forEach((lesson, idx) => {
      if (idx === 0 || appState.unlockedAll || appState.completedLessonIds.includes(lesson.id)) {
        set.add(lesson.id);
      }
      if (idx > 0 && appState.completedLessonIds.includes(allBuiltInLessons[idx - 1].id)) {
        set.add(lesson.id);
      }
    });
    return set;
  }, [allBuiltInLessons, appState.completedLessonIds, appState.unlockedAll]);
  const nextRecommendedLesson = useMemo(() => {
    return allBuiltInLessons.find(l => !l.comingSoon && unlockedLessonSet.has(l.id) && !appState.completedLessonIds.includes(l.id)) || null;
  }, [allBuiltInLessons, unlockedLessonSet, appState.completedLessonIds]);
  const courseLessons = useMemo(() => allBuiltInLessons.filter(l => !l.comingSoon), [allBuiltInLessons]);
  const completedInCourse = useMemo(
    () => courseLessons.filter(l => appState.completedLessonIds.includes(l.id)).length,
    [courseLessons, appState.completedLessonIds]
  );
  const handleStartLesson = lessonObj => {
    if (lessonObj.comingSoon) {
      setBannerNotice(pick('This lesson is still being prepared.', 'Ova lekcija je još u pripremi.'));
      return;
    }
    if (!unlockedLessonSet.has(lessonObj.id)) {
      setBannerNotice(pick('Complete the previous lesson first to unlock this step on your Zdravo path.', 'Završite prethodnu lekciju da biste otključali ovaj korak na Zdravo putu.'));
      return;
    }
    if (!isEnCourse && !appState.unlockedAll && appState.hearts <= 0) {
      setShowHeartModal(true);
      return;
    }
    setBannerNotice('');
    setAppState(prev => prev.resumeSession ? { ...prev, resumeSession: null } : prev);
    setActiveSession({
      kind: 'lesson',
      lessonId: lessonObj.id,
      title: lessonObj.title,
      subtitle: isEnCourse
        ? `Engleski • Jedinica ${lessonObj.unitNumber}: ${lessonObj.unitTitle}`
        : `Unit ${lessonObj.unitNumber}: ${lessonObj.unitTitle}`,
      exercises: shuffleArray(lessonObj.exercises),
      isInverse: Boolean(lessonObj.isInverse),
      isPractice: appState.completedLessonIds.includes(lessonObj.id)
    });
  };
  const handleStartMistakeDrill = () => {
    if (activeMistakes.length === 0) return;
    const generated = activeMistakes.slice(0, 6).map((m, idx) => {
      const distractors = shuffleArray(reviewPool.filter(ex => ex.enAnswer !== m.enAnswer).map(ex => ex.enAnswer));
      const uniqueDistractors = Array.from(new Set(distractors)).slice(0, 3);
      return {
        id: m.exerciseId,
        type: idx % 2 === 0 ? 'multiple-choice' : 'script-recognition',
        direction: 'sr-to-en',
        prompt: idx % 2 === 0 ? pick('Mistake Review: What does this Serbian phrase mean?', 'Vežba grešaka: Šta znači ova srpska fraza?') : pick('Mistake Review: Choose the Latinica match for this Ćirilica text:', 'Vežba grešaka: Izaberite latinični oblik za ovaj ćirilični tekst:'),
        srLatin: m.srLatin,
        srCyrillic: m.srCyrillic,
        enAnswer: idx % 2 === 0 ? m.enAnswer : m.srLatin,
        enText: m.enAnswer,
        options: idx % 2 === 0 ? [m.enAnswer, ...uniqueDistractors] : [m.srLatin, ...Array.from(new Set(reviewPool.filter(ex => ex.srLatin !== m.srLatin).map(ex => ex.srLatin))).slice(0, 3)],
        grammarTip: m.grammarTip || pick(`Review: "${m.srLatin}" (${m.srCyrillic}) means "${m.enAnswer}".`, `Ponavljanje: „${m.srLatin}” (${m.srCyrillic}) znači „${m.enAnswer}”.`)
      };
    });
    setAppState(prev => prev.resumeSession ? { ...prev, resumeSession: null } : prev);
    setActiveSession({
      kind: 'mistake-drill',
      lessonId: null,
      title: pick('Mistake Review Drill', 'Vežba grešaka'),
      subtitle: pick('Master your weak spots', 'Savladajte slabe tačke'),
      exercises: generated
    });
  };
  const handleStartCustomDrill = () => {
    if (appState.customExercises.length === 0) return;
    const generated = shuffleArray(appState.customExercises).map(item => {
      const distractors = Array.from(new Set(reviewPool.filter(ex => ex.enAnswer !== item.enAnswer).map(ex => ex.enAnswer))).slice(0, 3);
      return {
        id: item.id,
        type: 'multiple-choice',
        direction: 'sr-to-en',
        prompt: pick('Custom Card: What does this Serbian phrase mean?', 'Sopstvena kartica: Šta znači ova srpska fraza?'),
        srLatin: item.srLatin,
        srCyrillic: item.srCyrillic,
        enAnswer: item.enAnswer,
        enText: item.enAnswer,
        options: [item.enAnswer, ...distractors],
        grammarTip: item.grammarTip
      };
    });
    setAppState(prev => prev.resumeSession ? { ...prev, resumeSession: null } : prev);
    setActiveSession({
      kind: 'custom-drill',
      lessonId: null,
      title: pick('Custom Deck Practice', 'Vežba svog špila'),
      subtitle: pick('Your personalized Serbian cards', 'Vaše lične srpske kartice'),
      exercises: generated
    });
  };
  const handlePauseListening = useCallback(() => {
    const until = Date.now() + LISTEN_PAUSE_MS;
    setAppState(prev => ({
      ...prev,
      listenPausedUntil: until
    }));
    return until;
  }, []);
  const handleDeductHeart = useCallback(() => {
    if (isEnCourse) return;
    setAppState(prev => {
      if (prev.unlockedAll) return prev;
      const nextHearts = Math.max(0, prev.hearts - 1);
      return {
        ...prev,
        hearts: nextHearts,
        heartTick: nextHearts < prev.maxHearts ? prev.heartTick ?? Date.now() : null
      };
    });
  }, [isEnCourse]);
  const handleRecordMistake = useCallback(exercise => {
    // Inverse exercises store the Serbian prompt in srLatin/enText and the
    // English target in the feedback fields, so map them explicitly.
    const srLatin = isEnCourse ? exercise.feedbackSource || exercise.srLatin : exercise.srLatin;
    const srCyrillic = isEnCourse ? exercise.feedbackSourceCyr || exercise.srCyrillic : exercise.srCyrillic;
    const enAnswer = isEnCourse ? exercise.feedbackTarget || exercise.enText || exercise.enAnswer : exercise.enText || exercise.enAnswer;
    setAppState(prev => {
      const existing = prev.mistakes[exercise.id];
      return {
        ...prev,
        mistakes: {
          ...prev.mistakes,
          [exercise.id]: {
            exerciseId: exercise.id,
            courseMode: isEnCourse ? 'en' : 'sr',
            srLatin,
            srCyrillic,
            enAnswer,
            grammarTip: exercise.grammarTip || '',
            mistakeCount: existing ? existing.mistakeCount + 1 : 1,
            lastMissedAt: Date.now()
          }
        }
      };
    });
  }, [isEnCourse]);
  const handleClearMistake = useCallback(exerciseId => {
    setAppState(prev => {
      if (!prev.mistakes[exerciseId]) return prev;
      const nextMistakes = {
        ...prev.mistakes
      };
      const updatedCount = nextMistakes[exerciseId].mistakeCount - 1;
      if (updatedCount <= 0) {
        delete nextMistakes[exerciseId];
      } else {
        nextMistakes[exerciseId] = {
          ...nextMistakes[exerciseId],
          mistakeCount: updatedCount
        };
      }
      return {
        ...prev,
        mistakes: nextMistakes
      };
    });
  }, []);
  const handleCompleteSession = useCallback(({
    xpEarned
  }) => {
    const today = getTodayKey();
    const yesterday = getYesterdayKey();
    setAppState(prev => {
      const isSameDay = prev.lastActiveDate === today;
      const isConsecutive = prev.lastActiveDate === yesterday;
      const nextStreak = isSameDay ? Math.max(1, prev.streak) : isConsecutive ? prev.streak + 1 : 1;
      const baseTodayXp = prev.lastXpDate === today ? prev.todayXp : 0;
      const nextCompleted = activeSession && activeSession.kind === 'lesson' && activeSession.lessonId ? Array.from(new Set([...prev.completedLessonIds, activeSession.lessonId])) : prev.completedLessonIds;
      return {
        ...prev,
        todayXp: baseTodayXp + xpEarned,
        lastXpDate: today,
        totalXp: prev.totalXp + xpEarned,
        streak: nextStreak,
        lastActiveDate: today,
        completedLessonIds: nextCompleted
      };
    });
  }, [activeSession]);
  const handleCompleteScenario = useCallback(scenario => {
    const today = getTodayKey();
    const yesterday = getYesterdayKey();
    const xpEarned = scenario.xpReward || 15;
    setAppState(prev => {
      const isSameDay = prev.lastActiveDate === today;
      const isConsecutive = prev.lastActiveDate === yesterday;
      const nextStreak = isSameDay ? Math.max(1, prev.streak) : isConsecutive ? prev.streak + 1 : 1;
      const baseTodayXp = prev.lastXpDate === today ? prev.todayXp : 0;
      const alreadyCompleted = (prev.completedScenarioIds || []).includes(scenario.id);
      const earned = alreadyCompleted ? 0 : xpEarned;
      const nextScenarios = Array.from(new Set([...(prev.completedScenarioIds || []), scenario.id]));
      return {
        ...prev,
        todayXp: baseTodayXp + earned,
        lastXpDate: today,
        totalXp: prev.totalXp + earned,
        streak: nextStreak,
        lastActiveDate: today,
        completedScenarioIds: nextScenarios
      };
    });
  }, []);
  const handleDiscoverEnding = useCallback((scenarioId, endingId) => {
    if (!scenarioId || !endingId) return;
    setAppState(prev => {
      const current = prev.discoveredEndings || {};
      const seen = Array.isArray(current[scenarioId]) ? current[scenarioId] : [];
      if (seen.includes(endingId)) return prev;
      return {
        ...prev,
        discoveredEndings: {
          ...current,
          [scenarioId]: [...seen, endingId]
        }
      };
    });
  }, []);
  const dailyGoalPct = Math.min(100, Math.round(appState.todayXp / (appState.dailyGoal || 20) * 100));
  // Celebrate the first time the goal is reached in a session (not on load).
  useEffect(() => {
    if (dailyGoalPct < 100) {
      goalReachedRef.current = false;
      return;
    }
    if (goalReachedRef.current === null) {
      goalReachedRef.current = true;
      return;
    }
    if (goalReachedRef.current) return;
    goalReachedRef.current = true;
    setBannerNotice(pick('\uD83C\uDF89 Daily goal reached! Great job!', '\uD83C\uDF89 Dnevni cilj postignut! Odličan posao!'));
  }, [dailyGoalPct]);
  const filteredUnits = useMemo(() => {
    if (appState.levelFilter === 'all') return learnUnits;
    return learnUnits.filter(u => u.level === appState.levelFilter);
  }, [learnUnits, appState.levelFilter]);
  const toggleUnitCollapse = useCallback(unitId => {
    setAppState(prev => ({
      ...prev,
      collapsedUnits: {
        ...(prev.collapsedUnits || {}),
        [unitId]: !prev.collapsedUnits?.[unitId]
      }
    }));
  }, []);
  const setAllUnitsCollapsed = useCallback(collapsed => {
    const next = {};
    if (collapsed) {
      learnUnits.forEach(u => {
        next[u.id] = true;
      });
    }
    setAppState(prev => ({
      ...prev,
      collapsedUnits: next
    }));
  }, [learnUnits]);
  const handleResumeLesson = () => {
    const saved = appState.resumeSession;
    if (!saved) return;
    setAppState(prev => ({
      ...prev,
      resumeSession: null
    }));
    setActiveSession({
      kind: 'lesson',
      lessonId: saved.lessonId,
      title: saved.title,
      subtitle: saved.subtitle,
      exercises: saved.exercises,
      isInverse: saved.isInverse,
      isPractice: saved.isPractice,
      resumed: true,
      sessionKey: `resume-${Date.now()}`
    });
  };
  // Rendered in both layouts so earning hearts no longer discards a lesson.
  const heartRecoveryModal = showHeartModal ? /*#__PURE__*/React.createElement(HeartRecoveryModal, {
    reviewPool: reviewPool,
    focusPool: focusPool,
    hearts: appState.hearts,
    maxHearts: appState.maxHearts || 5,
    unlockedAll: appState.unlockedAll,
    scriptMode: appState.scriptMode,
    speech: speech,
    onEarnHeart: n => {
      setAppState(prev => {
        const max = prev.maxHearts || 5;
        const hearts = Math.min(max, prev.hearts + n);
        return {
          ...prev,
          hearts,
          heartTick: hearts >= max ? null : prev.heartTick
        };
      });
      setShowHeartModal(false);
    },
    onClose: () => setShowHeartModal(false)
  }) : null;
  if (activeSession) {
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(LessonPlayer, {
      key: activeSession.sessionKey ?? activeSession.lessonId ?? activeSession.kind,
      modeTitle: activeSession.title,
      subtitle: activeSession.subtitle,
      exercises: activeSession.exercises,
      scriptMode: appState.scriptMode,
      hearts: appState.hearts,
      unlockedAll: appState.unlockedAll || Boolean(activeSession.isInverse),
      speech: speech,
      mode: activeSession.isInverse ? 'inverse' : 'sr',
      ui: activeSession.isInverse ? SR_LESSON_UI : null,
      isPractice: Boolean(activeSession.isPractice),
      isResumed: Boolean(activeSession.resumed),
      listenPausedUntil: appState.listenPausedUntil || 0,
      hotkeysDisabled: showHeartModal,
      onPauseListening: handlePauseListening,
      onResumeListening: () => setAppState(prev => prev.listenPausedUntil ? { ...prev, listenPausedUntil: 0 } : prev),
      onDeductHeart: handleDeductHeart,
      onRecordMistake: handleRecordMistake,
      onClearMistake: handleClearMistake,
      onCompleteSession: handleCompleteSession,
      onRetryMissed: missed => {
        setAppState(prev => prev.resumeSession ? { ...prev, resumeSession: null } : prev);
        setActiveSession(prev => prev ? {
          ...prev,
          exercises: shuffleArray(missed),
          isPractice: true,
          sessionKey: (prev.sessionKey || 0) + 1
        } : prev);
      },
      onExit: remaining => {
        const left = Array.isArray(remaining) ? remaining : [];
        if (left.length > 0) {
          setAppState(prev => ({
            ...prev,
            resumeSession: {
              title: activeSession.title,
              subtitle: activeSession.subtitle || '',
              lessonId: activeSession.lessonId || null,
              isInverse: Boolean(activeSession.isInverse),
              isPractice: Boolean(activeSession.isPractice),
              courseMode: prev.courseMode === 'en' ? 'en' : 'sr',
              exercises: left
            }
          }));
        }
        setActiveSession(null);
      },
      onOpenHeartRecovery: () => setShowHeartModal(true)
    }), heartRecoveryModal);
  }
  return /*#__PURE__*/React.createElement("div", {
    className: "min-h-screen flex flex-col bg-canvas text-ink"
  }, /*#__PURE__*/React.createElement("header", {
    className: "app-header sticky top-0 z-30 border-b border-line bg-surface text-ink shadow-sm",
    style: {
      '--goal-pct': `${dailyGoalPct}%`
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "max-w-5xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setActiveTab('learn'),
    className: "flex items-center gap-2 text-left shrink-0 group"
  }, /*#__PURE__*/React.createElement("span", {
    className: "flex h-11 w-11 items-center justify-center rounded-full bg-brand-soft shadow-sm ring-2 ring-brand/20"
  }, /*#__PURE__*/React.createElement(ZdravoMascot, {
    size: 34,
    mood: "happy"
  })), /*#__PURE__*/React.createElement("span", {
    className: "hidden font-display text-xl font-extrabold tracking-tight text-brand-ink sm:block sm:text-2xl"
  }, "Zdravo")), /*#__PURE__*/React.createElement("div", {
    role: "group",
    "aria-label": pick('Serbian script mode', 'Izbor pisma'),
    className: "flex items-center bg-surface-2 p-1 rounded-2xl border border-line"
  }, [{
    id: 'latin',
    label: pick('Latin', 'Latinica')
  }, {
    id: 'cyrillic',
    label: pick('Cyrillic', 'Ћирилица')
  }, {
    id: 'both',
    label: pick('Both', 'Oba')
  }].map(mode => {
    const active = appState.scriptMode === mode.id;
    return /*#__PURE__*/React.createElement("button", {
      key: mode.id,
      type: "button",
      onClick: () => setAppState(prev => ({
        ...prev,
        scriptMode: mode.id
      })),
      "aria-pressed": active,
      className: `px-2 sm:px-3 py-1 rounded-xl text-xs font-extrabold transition ${active ? 'border border-line bg-surface text-brand-ink shadow-sm' : 'text-ink-muted hover:text-ink'}`
    }, mode.label);
  })), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-1.5 sm:gap-2.5"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: openThemePicker,
    "aria-label": pick('Preview themes', 'Pregled tema'),
    "aria-expanded": showThemePicker,
    title: pick('Preview themes (temporary)', 'Pregled tema (privremeno)'),
    className: "hidden sm:flex items-center justify-center rounded-xl border border-line bg-surface-2 p-1.5 text-ink-muted transition hover:bg-line/60 hover:text-ink"
  }, React.createElement(Icon, {
    name: 'palette',
    size: 18
  })), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setAppState(prev => ({
      ...prev,
      darkMode: !prev.darkMode
    })),
    "aria-label": pick('Toggle night mode', 'Uključi ili isključi noćni režim'),
    title: appState.darkMode ? pick('Switch to light mode', 'Pređi na svetli režim') : pick('Switch to night mode', 'Pređi na noćni režim'),
    className: "flex items-center justify-center rounded-xl border border-line bg-surface-2 p-2 text-ink-muted transition hover:bg-line/60 hover:text-ink"
  }, React.createElement(Icon, {
    name: appState.darkMode ? 'sun' : 'moon',
    size: 18
  })), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setActiveTab('profile'),
    title: pick('Daily Streak', 'Niz dana'),
    "aria-label": pick(`Daily streak: ${appState.streak} ${appState.streak === 1 ? 'day' : 'days'}`, `Niz dana: ${appState.streak} ${appState.streak === 1 ? 'dan' : 'dana'}`),
    className: "hidden sm:flex items-center gap-1 rounded-2xl border border-accent/30 bg-accent-soft px-2.5 py-1.5 font-bold text-sm text-accent-ink transition hover:bg-accent/25"
  }, React.createElement(Icon, {
    name: 'flame',
    size: 18
  }), /*#__PURE__*/React.createElement("span", null, appState.streak)), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setActiveTab('profile'),
    title: pick(`Daily Goal: ${appState.todayXp}/${appState.dailyGoal} XP`, `Dnevni cilj: ${appState.todayXp}/${appState.dailyGoal} XP`),
    "aria-label": pick(`Daily goal: ${appState.todayXp} of ${appState.dailyGoal} XP today`, `Dnevni cilj: ${appState.todayXp} od ${appState.dailyGoal} XP danas`),
    className: "hidden md:flex items-center gap-2 rounded-2xl border border-accent-strong bg-accent px-3 py-1.5 text-xs font-bold text-on-accent shadow-sm"
  }, React.createElement(Icon, {
    name: 'bolt',
    size: 15
  }), /*#__PURE__*/React.createElement("span", null, appState.todayXp, " XP"), /*#__PURE__*/React.createElement("span", {
    className: "h-2 w-14 overflow-hidden rounded-full bg-white/60"
  }, /*#__PURE__*/React.createElement("span", {
    className: "block h-full bg-brand",
    style: {
      width: `${dailyGoalPct}%`
    }
  }))), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => !isEnCourse && !appState.unlockedAll && setShowHeartModal(true),
    title: isEnCourse ? 'Engleski kurs: neograničena srca' : appState.unlockedAll ? 'Sandbox unlock: unlimited hearts' : 'Hearts — click to practice and refill',
    "aria-label": isEnCourse || appState.unlockedAll ? pick('Hearts: unlimited', 'Srca: neograničeno') : `Hearts: ${appState.hearts} of ${appState.maxHearts || 5}`,
    className: "flex items-center gap-1 rounded-2xl border border-danger/30 bg-danger-soft px-2.5 py-1.5 font-bold text-sm text-danger-ink transition hover:bg-danger/20"
  }, React.createElement(Icon, {
    name: 'heart',
    size: 18
  }), /*#__PURE__*/React.createElement("span", null, isEnCourse || appState.unlockedAll ? '∞' : appState.hearts))))), showThemePicker && /*#__PURE__*/React.createElement("div", {
    className: "fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/45 p-4 pt-20 backdrop-blur-sm",
    onClick: e => {
      if (e.target === e.currentTarget) setShowThemePicker(false);
    }
  }, /*#__PURE__*/React.createElement("div", {
    role: "dialog",
    ref: themeDialogRef,
    "aria-modal": "true",
    "aria-label": pick('Theme preview', 'Pregled tema'),
    className: "w-full max-w-md rounded-3xl border-2 border-line bg-surface p-4 shadow-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-start justify-between gap-3"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    className: "text-lg font-extrabold text-ink"
  }, pick('Preview themes', 'Pregled tema')), /*#__PURE__*/React.createElement("p", {
    className: "text-xs font-bold text-ink-muted"
  }, pick('Temporary \u2014 try each look, then pick one. Default stays Duolingo Blue.', 'Privremeno \u2014 isprobajte izglede pa izaberite jedan. Podrazumevano ostaje Duolingo plava.'))), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setShowThemePicker(false),
    autoFocus: true,
    "aria-label": pick('Close theme preview', 'Zatvori pregled tema'),
    className: "rounded-lg p-1.5 text-ink-muted hover:bg-surface-2"
  }, React.createElement(Icon, {
    name: 'x',
    size: 18
  }))), /*#__PURE__*/React.createElement("div", {
    className: "mt-4 space-y-2"
  }, THEME_PREVIEW_OPTIONS.map(option => {
    const active = themePreview === option.id;
    return /*#__PURE__*/React.createElement("button", {
      key: option.id,
      type: "button",
      onClick: () => {
        setThemePreview(option.id);
        setShowThemePicker(false);
      },
      className: `flex w-full items-center gap-3 rounded-2xl border-2 p-3 text-left transition ${active ? 'border-brand bg-brand-soft' : 'border-line bg-surface hover:bg-surface-2'}`,
      "aria-pressed": active
    }, /*#__PURE__*/React.createElement("span", {
      className: "h-9 w-9 shrink-0 rounded-full border border-black/10",
      style: {
        background: `conic-gradient(${option.colors[0]} 0 33%, ${option.colors[1]} 0 66%, ${option.colors[2]} 0 100%)`
      }
    }), /*#__PURE__*/React.createElement("span", {
      className: "min-w-0 flex-1"
    }, /*#__PURE__*/React.createElement("span", {
      className: "block text-sm font-extrabold text-ink"
    }, option.name), /*#__PURE__*/React.createElement("span", {
      className: "block text-[11px] font-bold text-ink-muted"
    }, pick(option.note, option.srNote))), active && React.createElement(Icon, {
      name: 'check',
      size: 18,
      className: 'text-brand-ink'
    }));
  })), /*#__PURE__*/React.createElement("p", {
    className: "mt-3 text-[11px] font-bold text-ink-muted"
  }, pick('Themes are stored separately from your progress. Night mode switches every theme\u2019s light/dark variant.', 'Teme se čuvaju odvojeno od napretka. Noćni režim prebacuje svetlu i tamnu varijantu svake teme.')))), !speech.supported && /*#__PURE__*/React.createElement("div", {
    className: "bg-accent-soft border-b border-accent/30 px-4 py-2 text-center text-xs font-bold text-accent-ink"
  }, isEnCourse ? 'Izgovor koristi govorni motor pregledača (nije dostupan); prikazan je ceo tekst.' : "Audio pronunciation uses your browser\u2019s speech engine (unavailable here); full Latinica & \u0106irilica text is shown."), speech.supported && anyVoiceAvailable && (isEnCourse && !englishVoiceAvailable || !isEnCourse && !serbianVoiceAvailable) && /*#__PURE__*/React.createElement("div", {
    className: "bg-brand-soft border-b border-brand/30 px-4 py-1.5 text-center text-xs font-bold text-brand-ink"
  }, isEnCourse ? 'Savet: Nema instaliranog engleskog glasa na ovom sistemu; koristi se podrazumevani glas pregledača.' : /*#__PURE__*/React.createElement(React.Fragment, null, "Tip: No dedicated ", /*#__PURE__*/React.createElement("code", {
    className: "font-mono"
  }, "sr-RS"), " voice is installed on this OS; Zdravo will use your browser\u2019s speech fallback.")), isEnCourse && activeTab === 'learn' && /*#__PURE__*/React.createElement("div", {
    className: "bg-success-soft border-b border-success/30 px-4 py-1.5 text-center text-xs font-bold text-success-ink"
  }, `Engleski kurs \u2022 Preveden je ceo kurs (${learnUnits.length} jedinica, ${courseLessons.length} lekcija).`), bannerNotice && /*#__PURE__*/React.createElement("div", {
    className: "max-w-3xl w-full mx-auto px-4 pt-4",
    role: "status",
    "aria-live": "polite"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-accent-soft border border-accent/40 text-accent-ink px-4 py-3 rounded-2xl flex items-center justify-between gap-3 text-xs sm:text-sm font-bold"
  }, /*#__PURE__*/React.createElement("span", null, bannerNotice), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setBannerNotice(''),
    className: "rounded-lg p-1 text-accent-ink hover:bg-accent/15"
  }, React.createElement(Icon, {
    name: 'x',
    size: 16
  })))), storageError && /*#__PURE__*/React.createElement("div", {
    className: "max-w-3xl w-full mx-auto px-4 pt-4",
    role: "alert"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-danger-soft border border-danger/40 text-danger-ink px-4 py-3 rounded-2xl text-xs sm:text-sm font-bold"
  }, isEnCourse ? 'Napredak ne može da se sačuva u ovom pregledaču. Izvezite rezervnu kopiju u Profilu pre zatvaranja.' : "Progress can't be saved in this browser. Export a backup from Profile before closing.")), /*#__PURE__*/React.createElement("div", {
    className: "max-w-5xl w-full mx-auto px-4 py-6 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
  }, /*#__PURE__*/React.createElement("aside", {
    className: "hidden lg:flex lg:col-span-3 flex-col gap-2 sticky top-24"
  }, APP_NAV_ITEMS.map(nav => {
    const active = activeTab === nav.id;
    const badge = nav.id === 'practice' ? activeMistakes.length : 0;
    return /*#__PURE__*/React.createElement("button", {
      key: nav.id,
      type: "button",
      onClick: () => setActiveTab(nav.id),
      "aria-current": active ? 'page' : undefined,
      className: `w-full flex items-center justify-between rounded-xl border px-4 py-2.5 text-sm font-bold tracking-wide transition ${active ? 'border-brand/30 bg-brand-soft text-brand-ink shadow-sm' : 'border-transparent text-ink-muted hover:bg-surface-2'}`
    }, /*#__PURE__*/React.createElement("span", {
      className: "flex items-center gap-3"
    }, React.createElement(Icon, {
      name: nav.icon,
      size: 19
    }), /*#__PURE__*/React.createElement("span", null, pick(nav.label, nav.srLabel))), badge > 0 && /*#__PURE__*/React.createElement("span", {
      className: "rounded-full bg-accent-strong px-2 py-0.5 text-xs font-bold text-on-accent"
    }, badge));
  }), /*#__PURE__*/React.createElement("div", {
    className: "daily-goal-card mt-4 rounded-3xl border-2 p-4 space-y-3 text-brand-ink shadow-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-extrabold uppercase tracking-wider text-brand-ink"
  }, isEnCourse ? 'Dnevni cilj' : 'Daily Goal'), /*#__PURE__*/React.createElement("span", {
    className: "rounded-full border border-accent-strong bg-accent px-2 py-0.5 text-xs font-extrabold text-on-accent"
  }, appState.todayXp, " / ", appState.dailyGoal, " XP")), /*#__PURE__*/React.createElement("div", {
    className: "w-full h-3 bg-brand/15 rounded-full overflow-hidden",
    role: "progressbar",
    "aria-valuemin": 0,
    "aria-valuemax": 100,
    "aria-valuenow": dailyGoalPct,
    "aria-label": pick('Daily goal progress', 'Napredak dnevnog cilja')
  }, /*#__PURE__*/React.createElement("div", {
    className: "h-full bg-brand rounded-full transition-all duration-300",
    style: {
      width: `${dailyGoalPct}%`
    }
  })), /*#__PURE__*/React.createElement("p", {
    className: "text-xs font-bold text-brand-ink"
  }, dailyGoalPct >= 100 ? isEnCourse ? 'Dnevni cilj je postignut! Odličan posao!' : 'Daily goal reached! Odličan posao!' : isEnCourse ? `Zaradite još ${Math.max(0, appState.dailyGoal - appState.todayXp)} XP danas.` : `Earn ${Math.max(0, appState.dailyGoal - appState.todayXp)} more XP today.`))), /*#__PURE__*/React.createElement("main", {
    className: "lg:col-span-9 pb-28 lg:pb-6"
  }, activeTab === 'learn' && /*#__PURE__*/React.createElement("div", {
    className: "space-y-8"
  }, appState.resumeSession && appState.resumeSession.courseMode === (isEnCourse ? 'en' : 'sr') && /*#__PURE__*/React.createElement("div", {
    className: "bg-surface rounded-3xl border border-line border-t-4 border-t-accent p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-3 min-w-0"
  }, /*#__PURE__*/React.createElement(ZdravoMascot, {
    size: 42,
    mood: "thinking"
  }), /*#__PURE__*/React.createElement("div", {
    className: "min-w-0"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-[11px] font-extrabold uppercase tracking-wider text-accent-ink"
  }, pick('Lesson in progress', 'Lekcija u toku')), /*#__PURE__*/React.createElement("div", {
    className: "text-sm sm:text-base font-bold text-ink truncate"
  }, appState.resumeSession.title), /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-bold text-ink-muted"
  }, appState.resumeSession.exercises.length, " ", pick('exercises left', 'vežbi do kraja')))), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2 shrink-0"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: handleResumeLesson,
    className: "btn-3d btn-green text-white font-extrabold text-xs uppercase tracking-wide px-4 py-2.5 rounded-2xl flex-1 sm:flex-none"
  }, pick('Continue lesson', 'Nastavi lekciju')), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setAppState(prev => ({
      ...prev,
      resumeSession: null
    })),
    "aria-label": pick('Discard saved lesson', 'Odbaci sačuvanu lekciju'),
    className: "btn-3d btn-neutral p-2.5 rounded-2xl text-ink-muted"
  }, React.createElement(Icon, {
    name: 'x',
    size: 16
  })))), /*#__PURE__*/React.createElement("div", {
    className: "lg:hidden bg-surface rounded-2xl border-2 border-line p-3 flex items-center gap-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-on-accent"
  }, React.createElement(Icon, {
    name: 'bolt',
    size: 19
  })), /*#__PURE__*/React.createElement("div", {
    className: "min-w-0 flex-1"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between gap-2 text-[11px] font-extrabold uppercase tracking-wide text-ink-muted"
  }, /*#__PURE__*/React.createElement("span", null, isEnCourse ? 'Dnevni cilj' : 'Daily Goal'), /*#__PURE__*/React.createElement("span", {
    className: "text-brand-ink"
  }, appState.todayXp, " / ", appState.dailyGoal, " XP")), /*#__PURE__*/React.createElement("div", {
    className: "mt-1 h-2.5 w-full overflow-hidden rounded-full bg-brand/15",
    role: "progressbar",
    "aria-valuemin": 0,
    "aria-valuemax": 100,
    "aria-valuenow": dailyGoalPct,
    "aria-label": pick('Daily goal progress', 'Napredak dnevnog cilja')
  }, /*#__PURE__*/React.createElement("div", {
    className: "h-full rounded-full bg-brand transition-all duration-300",
    style: {
      width: `${dailyGoalPct}%`
    }
  })))), /*#__PURE__*/React.createElement("div", {
    className: "bg-surface rounded-3xl border border-line border-t-4 border-t-brand p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-4"
  }, /*#__PURE__*/React.createElement(ZdravoMascot, {
    size: 64,
    mood: "happy"
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-extrabold uppercase tracking-wider text-brand-ink"
  }, isEnCourse ? 'Zdravo \u2022 Engleski kurs' : 'Zdravo \u2022 Serbian Path'), /*#__PURE__*/React.createElement("h1", {
    className: "text-xl sm:text-2xl font-bold text-ink"
  }, isEnCourse ? nextRecommendedLesson ? `Sledeće: ${nextRecommendedLesson.title}` : 'Sve prevedene lekcije su završene!' : nextRecommendedLesson ? `Up Next: ${nextRecommendedLesson.title}` : 'All Units Mastered!'), /*#__PURE__*/React.createElement("p", {
    className: "text-xs sm:text-sm font-bold text-ink-muted mt-0.5"
  }, isEnCourse ? `${completedInCourse} od ${courseLessons.length} ${courseLessons.length === 1 ? 'lekcije' : 'lekcija'} završeno` : `${completedInCourse} of ${allBuiltInLessons.length} lessons completed`))), nextRecommendedLesson && /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => handleStartLesson(nextRecommendedLesson),
    className: "btn-3d btn-green inline-flex items-center gap-2 text-white font-extrabold text-xs sm:text-sm uppercase tracking-wider px-5 py-3.5 rounded-2xl shrink-0"
  }, isEnCourse ? 'Počni lekciju' : 'Start Lesson', React.createElement(Icon, {
    name: 'arrow-right',
    size: 16
  }))), /*#__PURE__*/React.createElement("div", {
    className: "bg-surface rounded-3xl border border-line border-t-4 border-t-secondary p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center gap-1.5"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-[11px] font-bold uppercase tracking-wider text-accent-ink mr-1"
  }, isEnCourse ? 'Nivo:' : 'Level:'), [{
    id: 'all',
    label: isEnCourse ? `Sve (${learnUnits.length})` : `All (${learnUnits.length})`
  }, {
    id: 'A1',
    label: 'A1'
  }, {
    id: 'A2',
    label: 'A2'
  }, {
    id: 'B',
    label: 'B1–B2'
  }, {
    id: 'C',
    label: 'C1–C2'
  }].map(lvl => {
    const active = appState.levelFilter === lvl.id;
    return /*#__PURE__*/React.createElement("button", {
      key: lvl.id,
      type: "button",
      onClick: () => setAppState(prev => ({
        ...prev,
        levelFilter: lvl.id
      })),
      className: `px-3 py-1.5 rounded-xl text-xs font-extrabold transition ${active ? 'bg-brand-strong text-white shadow-sm' : 'bg-surface-2 text-ink-muted hover:bg-brand-soft'}`
    }, lvl.label);
  })), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2 self-start sm:self-center"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setAllUnitsCollapsed(true),
    className: "px-3 py-1.5 rounded-xl border border-line bg-surface-2 hover:bg-line/60 text-[11px] font-bold uppercase tracking-wide text-ink-muted"
  }, isEnCourse ? 'Skupi sve' : 'Collapse All'), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setAllUnitsCollapsed(false),
    className: "px-3 py-1.5 rounded-xl border border-line bg-surface-2 hover:bg-line/60 text-[11px] font-bold uppercase tracking-wide text-ink-muted"
  }, isEnCourse ? 'Otvori sve' : 'Expand All'))), filteredUnits.map((unit, filteredIndex) => {
    const unitIndex = learnUnits.findIndex(u => u.id === unit.id);
    const isCollapsed = Boolean(appState.collapsedUnits?.[unit.id]);
    const completedInUnit = unit.lessons.filter(l => appState.completedLessonIds.includes(l.id)).length;
    const unitPct = Math.round(completedInUnit / Math.max(1, unit.lessons.length) * 100);
    const theme = UNIT_THEMES[UNIT_THEME_ALIASES[unit.badgeColor]] || UNIT_THEMES.blue;
    return /*#__PURE__*/React.createElement("section", {
      key: unit.id,
      className: "group overflow-hidden rounded-3xl border border-line bg-surface shadow-card"
    }, /*#__PURE__*/React.createElement("div", {
      className: `relative overflow-hidden border-b border-black/10 ${theme.header}`
    }, /*#__PURE__*/React.createElement("div", {
      className: "pointer-events-none absolute -right-10 -top-12 h-36 w-36 rounded-full bg-white/15"
    }), /*#__PURE__*/React.createElement("div", {
      className: "pointer-events-none absolute -bottom-14 -left-8 h-28 w-28 rounded-full bg-black/10"
    }), /*#__PURE__*/React.createElement("div", {
      className: "relative px-5 py-4 sm:px-6 sm:py-5"
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex items-start justify-between gap-4"
    }, /*#__PURE__*/React.createElement("div", {
      className: "min-w-0"
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex flex-wrap items-center gap-1.5"
    }, /*#__PURE__*/React.createElement("span", {
      className: `rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest ${theme.badge}`
    }, isEnCourse ? 'Jedinica ' : 'Unit ', unitIndex + 1), /*#__PURE__*/React.createElement("span", {
      className: `rounded-full ${theme.badge} px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest`
    }, unit.level), /*#__PURE__*/React.createElement("span", {
      className: "text-[10px] font-bold uppercase tracking-widest"
    }, completedInUnit, "/", unit.lessons.length, isEnCourse ? ' lekcija' : ' skills')), /*#__PURE__*/React.createElement("h2", {
      className: "mt-1.5 font-display text-xl font-bold leading-tight sm:text-2xl"
    }, unit.title), /*#__PURE__*/React.createElement("p", {
      className: "mt-0.5 text-xs font-bold sm:text-sm"
    }, unit.subtitle)), /*#__PURE__*/React.createElement("div", {
      className: "flex shrink-0 items-center gap-2"
    }, /*#__PURE__*/React.createElement("div", {
      className: "relative h-12 w-12",
      title: isEnCourse ? `${unitPct}% završeno` : `${unitPct}% complete`
    }, /*#__PURE__*/React.createElement("svg", {
      viewBox: "0 0 40 40",
      className: "h-12 w-12 -rotate-90",
      "aria-hidden": "true"
    }, /*#__PURE__*/React.createElement("circle", {
      cx: "20",
      cy: "20",
      r: "16",
      fill: "none",
      stroke: "currentColor",
      opacity: "0.25",
      strokeWidth: "4"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "20",
      cy: "20",
      r: "16",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "4",
      strokeLinecap: "round",
      strokeDasharray: `${unitPct / 100 * 100.5} 100.5`
    })), /*#__PURE__*/React.createElement("span", {
      className: "absolute inset-0 flex items-center justify-center text-[10px] font-bold"
    }, unitPct, "%")), /*#__PURE__*/React.createElement("button", {
      type: "button",
      onClick: () => toggleUnitCollapse(unit.id),
      "aria-expanded": !isCollapsed,
      "aria-label": isCollapsed ? pick('Expand unit', 'Otvori jedinicu') : pick('Collapse unit', 'Zatvori jedinicu'),
      className: "flex h-10 w-10 items-center justify-center rounded-full bg-black/15 transition hover:bg-black/25"
    }, React.createElement(Icon, {
      name: isCollapsed ? 'chevron-right' : 'chevron-down',
      size: 18,
      strokeWidth: 2
    })))), /*#__PURE__*/React.createElement("div", {
      className: "mt-3 h-1.5 w-full overflow-hidden rounded-full bg-black/15"
    }, /*#__PURE__*/React.createElement("div", {
      className: `h-full rounded-full ${theme.bar} transition-all duration-500`,
      style: {
        width: `${unitPct}%`
      }
    })))), !isCollapsed && (() => {
      // Branching rows: 1 → 2 → 3 → 3 → ...
      const rowSizes = [1, 2, 3];
      const rows = [];
      let cursor = 0;
      while (cursor < unit.lessons.length) {
        const size = rowSizes[Math.min(rows.length, rowSizes.length - 1)];
        rows.push(unit.lessons.slice(cursor, cursor + size).map((lesson, k) => ({
          lesson,
          idx: cursor + k
        })));
        cursor += size;
      }
      return /*#__PURE__*/React.createElement("div", {
        className: `relative px-3 pb-8 pt-10 sm:px-6 ${theme.body}`
      }, /*#__PURE__*/React.createElement("div", {
        className: "motif-dots pointer-events-none absolute inset-0 opacity-60",
        "aria-hidden": "true"
      }), /*#__PURE__*/React.createElement("div", {
        className: "relative mx-auto flex max-w-2xl flex-col items-center"
      }, rows.map((row, rIdx) => /*#__PURE__*/React.createElement(React.Fragment, {
        key: rIdx
      }, rIdx > 0 && /*#__PURE__*/React.createElement("div", {
        className: "relative flex h-7 items-center justify-center",
        "aria-hidden": "true"
      }, /*#__PURE__*/React.createElement("div", {
        className: `h-7 w-1 rounded-full ${theme.edge}`
      })), rIdx === 2 && filteredIndex === 0 && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
        className: "my-2 flex w-full items-center gap-3 rounded-2xl border border-line bg-surface/95 px-4 py-3 shadow-sm"
      }, /*#__PURE__*/React.createElement("div", {
        className: `flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${theme.soft}`
      }, /*#__PURE__*/React.createElement(ZdravoMascot, {
        size: 38,
        mood: "happy"
      })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
        className: "text-[10px] font-bold uppercase tracking-widest text-ink-muted"
      }, isEnCourse ? 'Savet na putu' : 'Path tip'), /*#__PURE__*/React.createElement("p", {
        className: "text-sm font-bold text-ink"
      }, isEnCourse ? 'Svaka čast! Engleski pozdravi se najbolje uče u kontekstu.' : "Svaka \u010Dast! Branching skills build real Serbian fluency."))), /*#__PURE__*/React.createElement("div", {
        className: "relative flex h-7 items-center justify-center",
        "aria-hidden": "true"
      }, /*#__PURE__*/React.createElement("div", {
        className: `h-7 w-1 rounded-full ${theme.edge}`
      }))), /*#__PURE__*/React.createElement("div", {
        className: "relative flex w-full items-start justify-center gap-1 sm:gap-3",
        style: {
          maxWidth: row.length * 160 + 24
        }
      }, row.length > 1 && /*#__PURE__*/React.createElement("div", {
        className: `absolute top-[38px] h-1 rounded-full ${theme.edge}`,
        style: {
          left: `${100 / (2 * row.length)}%`,
          right: `${100 / (2 * row.length)}%`
        },
        "aria-hidden": "true"
      }), row.map(({
        lesson,
        idx
      }) => {
        const enrichedLesson = {
          ...lesson,
          unitId: unit.id,
          unitTitle: unit.title,
          unitNumber: unitIndex + 1,
          lessonNumber: idx + 1
        };
        const isCompleted = appState.completedLessonIds.includes(lesson.id);
        const isUnlocked = unlockedLessonSet.has(lesson.id) && !lesson.comingSoon;
        const isCurrent = nextRecommendedLesson && nextRecommendedLesson.id === lesson.id && !isCompleted;
        let nodeStyle = 'bg-surface-2 border-line text-ink cursor-not-allowed';
        let nodeIcon = 'lock';
        if (isCompleted) {
          nodeStyle = 'bg-accent border-accent-strong text-on-accent shadow-sm';
          nodeIcon = 'check';
        } else if (isUnlocked) {
          nodeStyle = `${theme.node} shadow-sm`;
          nodeIcon = isCurrent ? 'play' : 'star';
        }
        const statusStyle = isCompleted ? 'bg-accent-soft text-accent-ink' : isUnlocked ? theme.soft : 'bg-surface-2 text-ink-muted';
        const nodeBadgeStyle = isCompleted ? 'bg-white/40' : isUnlocked ? theme.badge : 'bg-black/10 text-ink';
        return /*#__PURE__*/React.createElement("div", {
          key: lesson.id,
          className: "relative flex min-w-0 flex-1 flex-col items-center px-1"
        }, isCurrent && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", {
          className: `absolute top-0 h-[76px] w-[76px] animate-ping rounded-full opacity-25 ${theme.ping}`,
          "aria-hidden": "true"
        }), /*#__PURE__*/React.createElement("div", {
          className: "absolute -top-10 z-20 animate-float-bounce rounded-xl border-2 border-accent-strong bg-accent px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-on-accent shadow-sm"
        }, isEnCourse ? 'Počni ovde' : 'Start here')), /*#__PURE__*/React.createElement("button", {
          type: "button",
          onClick: () => handleStartLesson(enrichedLesson),
          "aria-label": `${lesson.title}, ${pick('step', 'korak')} ${idx + 1} (${isCompleted ? pick('Completed', 'Završeno') : isUnlocked ? pick('Unlocked', 'Otključano') : pick('Locked', 'Zaključano')})`,
          className: `btn-3d relative z-10 flex h-[76px] w-[76px] flex-col items-center justify-center rounded-full border-2 leading-none font-bold transition ${nodeStyle} ${isCurrent ? 'ring-2 ring-offset-2 ring-offset-canvas ring-brand/70' : ''}`
        }, /*#__PURE__*/React.createElement(Icon, {
          name: nodeIcon,
          size: 26,
          strokeWidth: 2
        }), /*#__PURE__*/React.createElement("span", {
          className: `mt-0.5 rounded-full ${nodeBadgeStyle} px-1.5 py-0.5 text-[9px] font-bold`
        }, "#", idx + 1)), /*#__PURE__*/React.createElement("div", {
          className: "mt-3 max-w-[132px] text-center"
        }, /*#__PURE__*/React.createElement("div", {
          className: `text-[13px] font-bold leading-tight ${isUnlocked || isCompleted ? 'text-ink' : 'text-ink-muted'}`
        }, lesson.title), (lesson.comingSoon || isCompleted || !isUnlocked) && /*#__PURE__*/React.createElement("div", {
          className: `mt-1 inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${statusStyle}`
        }, lesson.comingSoon ? pick('Coming soon', 'Uskoro') : isCompleted ? isEnCourse ? 'Savladano' : 'Mastered' : isEnCourse ? 'Zaključano' : 'Locked')));
      })))), unitPct === 100 && /*#__PURE__*/React.createElement("div", {
        className: "mt-6 flex w-full items-center gap-3 rounded-2xl border border-success/30 bg-success-soft px-4 py-3"
      }, /*#__PURE__*/React.createElement("span", {
        className: "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-success/15 text-success-ink"
      }, React.createElement(Icon, {
        name: 'award',
        size: 18
      })), /*#__PURE__*/React.createElement("p", {
        className: "text-sm font-bold text-success-ink"
      }, isEnCourse ? 'Jedinica savladana! Sve veštine u ovom stablu su završene.' : 'Unit mastered! Every skill in this tree is complete.'))));
    })());
  })), activeTab === 'stories' && /*#__PURE__*/React.createElement(StoriesRoleplayView, {
    scriptMode: appState.scriptMode,
    speech: speech,
    completedScenarioIds: appState.completedScenarioIds || [],
    discoveredEndings: appState.discoveredEndings || {},
    onCompleteScenario: handleCompleteScenario,
    onDiscoverEnding: handleDiscoverEnding,
    onNotice: setBannerNotice
  }), activeTab === 'grammar' && /*#__PURE__*/React.createElement(GrammarReferenceView, {
    scriptMode: appState.scriptMode,
    speech: speech,
    onNotice: setBannerNotice
  }), activeTab === 'tables' && /*#__PURE__*/React.createElement(VerbCaseTablesView, {
    scriptMode: appState.scriptMode,
    speech: speech,
    onNotice: setBannerNotice
  }), activeTab === 'recnik' && /*#__PURE__*/React.createElement(RecnikSearchView, {
    entries: vocabularyEntries,
    units: learnUnits,
    courseMode: isEnCourse ? 'en' : 'sr',
    scriptMode: appState.scriptMode,
    speech: speech,
    onNotice: setBannerNotice
  }), activeTab === 'flashcards' && /*#__PURE__*/React.createElement(SpacedFlashcardsView, {
    completedLessonIds: appState.completedLessonIds,
    activeMistakes: activeMistakes,
    units: learnUnits,
    courseMode: isEnCourse ? 'en' : 'sr',
    scriptMode: appState.scriptMode,
    speech: speech,
    onReviewFlashcard: handleReviewFlashcard,
    onNotice: setBannerNotice
  }), activeTab === 'alphabet' && /*#__PURE__*/React.createElement(AlphabetTab, {
    scriptMode: appState.scriptMode,
    speech: speech,
    onNotice: setBannerNotice
  }), activeTab === 'practice' && /*#__PURE__*/React.createElement(PracticeHubTab, {
    activeMistakes: activeMistakes,
    customExercises: appState.customExercises,
    scriptMode: appState.scriptMode,
    onStartMistakeDrill: handleStartMistakeDrill,
    onStartCustomDrill: handleStartCustomDrill,
    onAddCustomExercise: item => {
      setAppState(prev => ({
        ...prev,
        customExercises: [{
          id: `custom-${Date.now()}`,
          ...item
        }, ...prev.customExercises]
      }));
    },
    onDeleteCustomExercise: id => {
      setAppState(prev => ({
        ...prev,
        customExercises: prev.customExercises.filter(x => x.id !== id)
      }));
    }
  }), activeTab === 'profile' && /*#__PURE__*/React.createElement(ProfileTab, {
    appState: appState,
    courseMode: appState.courseMode || 'sr',
    units: learnUnits,
    totalLessonsCount: courseLessons.length,
    completedCount: completedInCourse,
    activeMistakesCount: activeMistakes.length,
    onChangeCourseMode: mode => {
      setActiveSession(null);
      // A new course starts with a fresh path view.
      setAppState(prev => ({ ...prev, courseMode: mode, collapsedUnits: {}, levelFilter: 'all' }));
      setActiveTab('learn');
      setBannerNotice('');
    },
    onUpdateDailyGoal: xp => setAppState(prev => ({
      ...prev,
      dailyGoal: xp
    })),
    onToggleDarkMode: () => setAppState(prev => ({
      ...prev,
      darkMode: !prev.darkMode
    })),
    onOpenThemePicker: openThemePicker,
    onToggleUnlockAll: () => setAppState(prev => {
      const next = !prev.unlockedAll;
      if (next) {
        return {
          ...prev,
          unlockedAll: true,
          completedBackup: [...prev.completedLessonIds]
        };
      }
      return {
        ...prev,
        unlockedAll: false,
        completedLessonIds: Array.isArray(prev.completedBackup) ? prev.completedBackup : prev.completedLessonIds,
        completedBackup: null
      };
    }),
    onImportProgress: imported => {
      setActiveSession(null);
      setAppState(imported);
    },
    onResetProgress: () => {
      const fresh = getDefaultAppState();
      setAppState({
        ...fresh,
        onboarded: true,
        scriptMode: appState.scriptMode,
        courseMode: appState.courseMode,
        darkMode: appState.darkMode
      });
    }
  }))), /*#__PURE__*/React.createElement("nav", {
    "aria-label": pick('Primary mobile navigation', 'Glavna navigacija'),
    className: "app-tabbar lg:hidden fixed bottom-0 inset-x-0 z-30 bg-surface border-t border-line px-1 pt-1.5 text-ink-muted",
    style: {
      paddingBottom: 'max(6px, env(safe-area-inset-bottom, 0px))'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "nav-scroll flex items-stretch gap-1 overflow-x-auto"
  }, APP_NAV_ITEMS.map(nav => {
    const active = activeTab === nav.id;
    const badge = nav.id === 'practice' ? activeMistakes.length : 0;
    return /*#__PURE__*/React.createElement("button", {
      key: nav.id,
      type: "button",
      onClick: () => setActiveTab(nav.id),
      "aria-current": active ? 'page' : undefined,
      ref: el => {
        if (active && el) el.scrollIntoView({
          inline: 'center',
          block: 'nearest'
        });
      },
      className: `relative shrink-0 min-w-[68px] flex flex-col items-center justify-center gap-0.5 px-2 py-1.5 rounded-xl text-[10px] leading-tight font-bold whitespace-nowrap transition ${active ? 'bg-brand-soft text-brand-ink shadow-sm' : 'text-ink-muted hover:text-ink'}`
    }, React.createElement(Icon, {
      name: nav.icon,
      size: 19
    }), /*#__PURE__*/React.createElement("span", null, pick(nav.mobileLabel, nav.srMobileLabel)), badge > 0 && /*#__PURE__*/React.createElement("span", {
      className: "absolute right-2 top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-accent-strong px-1 text-[9px] font-bold text-on-accent"
    }, badge));
  }))), heartRecoveryModal, !appState.onboarded && /*#__PURE__*/React.createElement(OnboardingModal, {
    onChoose: mode => setAppState(prev => ({
      ...prev,
      courseMode: mode,
      onboarded: true
    }))
  }));
}
