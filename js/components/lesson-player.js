/* ======================================================================
 * View: exercise runner (multiple-choice, word bank, listening, matching)
 * File: js/components/lesson-player.js
 * ====================================================================== */
const DEFAULT_LESSON_UI = {
  exit: 'Exit lesson',
  tip: 'Tip:',
  sourceSentence: 'English Sentence',
  tapTiles: 'Tap word tiles below to build your answer...',
  typeMissing: 'Or type the missing word directly (diacritics optional):',
  typePlaceholder: 'Type missing word...',
  matched: 'Matched',
  miss: 'miss',
  misses: 'misses',
  playAudio: 'Play Audio',
  listen: 'Listen',
  slowOn: 'Slow ON',
  slowSpeed: 'Slow Speed',
  listenPrompt: 'Listen carefully and pick the English meaning',
  fallback: 'Text fallback:',
  check: 'Check',
  hotkeyHint: 'Press 1–4 to pick or Enter to check',
  continue: 'Continue',
  totalXp: 'Total XP',
  accuracy: 'Accuracy',
  hearts: 'Hearts',
  right: 'right',
  combo: 'combo',
  continuePath: 'Continue on Path',
  noExercises: 'No exercises available in this session.',
  returnHome: 'Return Home',
  outOfHearts: 'You are out of hearts!',
  practiceHearts: 'Practice to Earn Hearts',
  correct: 'Correct!',
  wrong: 'Not quite right',
  complete: 'Complete!',
  translateTo: 'Translate to Serbian',
  cyrillicPrompt: 'Cyrillic Prompt',
  correctTip: 'Great job keeping your Serbian skills sharp.',
  tipFallback: 'Remember: "{sr}" ({cyr}) means "{en}".',
  cantListen: "Can't listen right now",
  listenHidden: 'Listening questions are hidden for 15 minutes.',
  dismissNotice: 'Dismiss notice'
};

function LessonPlayer({
  modeTitle,
  subtitle,
  exercises,
  scriptMode,
  hearts,
  unlockedAll,
  speech,
  mode = 'sr',
  ui = null,
  isPractice = false,
  isResumed = false,
  listenPausedUntil = 0,
  hotkeysDisabled = false,
  onPauseListening,
  onResumeListening,
  onDeductHeart,
  onRecordMistake,
  onClearMistake,
  onCompleteSession,
  onRetryMissed,
  onExit,
  onOpenHeartRecovery
}) {
  const isInverse = mode === 'inverse';
  const L = ui || DEFAULT_LESSON_UI;
  const initiallyPaused = listenPausedUntil > Date.now();
  const initialSkippedListenIds = useMemo(() => {
    if (!initiallyPaused) return new Set();
    return new Set(exercises.filter(ex => ex.type === 'listen-and-tap').map(ex => ex.id));
  }, []);
  const initialPlayableIndex = (() => {
    if (!initiallyPaused) return 0;
    for (let i = 0; i < exercises.length; i++) {
      if (!initialSkippedListenIds.has(exercises[i].id)) return i;
    }
    return 0;
  })();
  const [currentIdx, setCurrentIdx] = useState(initialPlayableIndex);
  const [selectedOption, setSelectedOption] = useState(null);
  const [bankSelected, setBankSelected] = useState([]);
  const [typedAnswer, setTypedAnswer] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [totalAttempts, setTotalAttempts] = useState(0);
  const [combo, setCombo] = useState(0);
  const [bestCombo, setBestCombo] = useState(0);
  const [missedExercises, setMissedExercises] = useState([]);
  const [exitConfirm, setExitConfirm] = useState(false);
  const exitDialogRef = useRef(null);
  const [slowAudio, setSlowAudio] = useState(false);
  const [audioNotice, setAudioNotice] = useState('');
  const [finished, setFinished] = useState(false);
  const [matchPicked, setMatchPicked] = useState(null);
  const [matchDone, setMatchDone] = useState([]);
  const [matchMisses, setMatchMisses] = useState(0);
  const [matchFlash, setMatchFlash] = useState(null);
  const [sessionXpSummary, setSessionXpSummary] = useState(null);
  const [skippedListenIds, setSkippedListenIds] = useState(initialSkippedListenIds);
  const [listenNotice, setListenNotice] = useState(() => initiallyPaused && exercises.some(ex => ex.type === 'listen-and-tap') ? L.listenHidden : '');
  const submittingRef = useRef(false);
  const advancingRef = useRef(false);
  const endedRef = useRef(false);
  const promptRef = useRef(null);
  const matchFlashTimerRef = useRef(null);
  const exercise = exercises[currentIdx];
  const totalPlayable = exercises.filter(ex => !skippedListenIds.has(ex.id)).length;
  const completedPlayable = exercises.slice(0, currentIdx + (feedback ? 1 : 0)).filter(ex => !skippedListenIds.has(ex.id)).length;
  const progressPct = totalPlayable > 0 ? Math.round(completedPlayable / totalPlayable * 100) : 0;
  const playablePosition = exercises.slice(0, currentIdx + 1).filter(ex => !skippedListenIds.has(ex.id)).length;
  const sourceSpeechText = exercise ? exercise.srCyrillic || exercise.srLatin : '';
  const targetSpeechText = exercise
    ? exercise.speechText || (isInverse ? exercise.feedbackTarget || exercise.srLatin : sourceSpeechText)
    : '';
  const promptIsTarget = Boolean(isInverse && exercise && exercise.type === 'listen-and-tap');
  const exerciseSpeechText = promptIsTarget ? targetSpeechText : sourceSpeechText;
  const speakPrompt = useCallback(
    (text, opts = {}) => (promptIsTarget ? speech.speakEnglish(text, opts) : speech.speak(text, opts)),
    [promptIsTarget, speech]
  );
  const typeLabel = isInverse
    ? {
        'listen-and-tap': 'Slušanje i izbor',
        'multiple-choice': 'Izbor',
        'word-bank': 'Sastavljanje',
        'fill-in-the-blank': 'Dopuna',
        'match-pairs': 'Povezivanje',
        'script-recognition': 'Pismo'
      }[exercise ? exercise.type : ''] || ''
    : exercise
      ? exercise.type.replace(/-/g, ' ')
      : '';
  const resetExerciseInputs = useCallback(() => {
    setSelectedOption(null);
    setBankSelected([]);
    setTypedAnswer('');
    setFeedback(null);
    setAudioNotice('');
    setMatchPicked(null);
    setMatchDone([]);
    setMatchMisses(0);
    if (matchFlashTimerRef.current) clearTimeout(matchFlashTimerRef.current);
    setMatchFlash(null);
    submittingRef.current = false;
    advancingRef.current = false;
  }, []);
  useEffect(() => () => {
    if (matchFlashTimerRef.current) clearTimeout(matchFlashTimerRef.current);
  }, []);
  const findPlayableIndex = useCallback((from, skipped = skippedListenIds) => {
    for (let i = from; i < exercises.length; i++) {
      if (!skipped.has(exercises[i].id)) return i;
    }
    return -1;
  }, [exercises, skippedListenIds]);
  useEffect(() => {
    // Move keyboard focus to the new prompt so screen readers announce it and
    // keyboard users do not have to tab back into the exercise each time.
    // Typing exercises focus their input instead, ready to type.
    if (finished) return;
    if (exercise && exercise.type === 'fill-in-the-blank') {
      const input = document.getElementById('fill-blank-input');
      if (input) {
        input.focus();
        return;
      }
    }
    if (promptRef.current) promptRef.current.focus();
  }, [exercise && exercise.id, finished]);
  useEffect(() => {
    if (!exercise || finished || feedback || skippedListenIds.has(exercise.id)) return;
    if (exercise.type === 'listen-and-tap') {
      const textToSpeak = exerciseSpeechText;
      const timer = setTimeout(() => {
        speakPrompt(textToSpeak, {
          slow: slowAudio,
          onUnavailable: msg => setAudioNotice(msg)
        });
      }, 220);
      return () => {
        clearTimeout(timer);
        if (typeof window !== 'undefined' && window.speechSynthesis) {
          window.speechSynthesis.cancel();
        }
      };
    }
  }, [exercise?.id, finished, feedback, slowAudio, speakPrompt, exerciseSpeechText, skippedListenIds]);
  const bankItems = useMemo(() => {
    if (!exercise || exercise.type !== 'word-bank') return [];
    const raw = isInverse
      ? exercise.bankLatin || exercise.bankCyrillic || exercise.srLatin.split(/\s+/)
      : scriptMode === 'cyrillic'
        ? exercise.bankCyrillic || exercise.srCyrillic.split(/\s+/)
        : exercise.bankLatin || exercise.srLatin.split(/\s+/);
    return shuffleArray(raw);
  }, [exercise, scriptMode, isInverse]);
  const shuffledOptions = useMemo(() => {
    if (!exercise || !Array.isArray(exercise.options)) return [];
    return shuffleArray(exercise.options);
  }, [exercise]);
  const fillOptions = useMemo(() => {
    if (!exercise || exercise.type !== 'fill-in-the-blank') return [];
    const raw = isInverse
      ? exercise.optionsLatin || [exercise.answerLatin]
      : scriptMode === 'cyrillic'
        ? exercise.optionsCyrillic || [exercise.answerCyrillic]
        : exercise.optionsLatin || [exercise.answerLatin];
    return shuffleArray(raw);
  }, [exercise, scriptMode, isInverse]);
  const matchLayout = useMemo(() => {
    if (!exercise || exercise.type !== 'match-pairs') return {
      left: [],
      right: []
    };
    const idx = exercise.pairs.map((_, i) => i);
    return {
      left: shuffleArray(idx),
      right: shuffleArray(idx)
    };
  }, [exercise]);
  const handleMatchLeft = li => {
    if (feedback || matchDone.includes(li)) return;
    setMatchPicked(li);
    const p = exercise.pairs[li];
    speech.speak(p.cyr || p.lat, {
      slow: false
    });
  };
  const handleMatchRight = ri => {
    if (feedback || matchPicked === null || matchDone.includes(ri)) return;
    if (ri === matchPicked) {
      setMatchDone(d => [...d, ri]);
    } else {
      setMatchMisses(m => m + 1);
      setMatchFlash({
        l: matchPicked,
        r: ri
      });
      if (matchFlashTimerRef.current) clearTimeout(matchFlashTimerRef.current);
      matchFlashTimerRef.current = setTimeout(() => setMatchFlash(null), 650);
    }
    setMatchPicked(null);
  };
  const hasAnswer = useMemo(() => {
    if (!exercise) return false;
    if (exercise.type === 'multiple-choice' || exercise.type === 'script-recognition' || exercise.type === 'listen-and-tap') {
      return Boolean(selectedOption);
    }
    if (exercise.type === 'word-bank') {
      return bankSelected.length > 0;
    }
    if (exercise.type === 'fill-in-the-blank') {
      return Boolean(selectedOption) || typedAnswer.trim().length > 0;
    }
    if (exercise.type === 'match-pairs') {
      return matchDone.length === exercise.pairs.length;
    }
    return false;
  }, [exercise, selectedOption, bankSelected, typedAnswer, matchDone]);
  const handleCheckAnswer = useCallback(() => {
    if (!exercise || feedback || !hasAnswer || submittingRef.current) return;
    submittingRef.current = true;
    setTotalAttempts(a => a + 1);
    let isCorrect = false;
    if (exercise.type === 'multiple-choice' || exercise.type === 'listen-and-tap') {
      isCorrect = selectedOption === exercise.enAnswer;
    } else if (exercise.type === 'script-recognition') {
      isCorrect = answersMatch(selectedOption, exercise.srLatin);
    } else if (exercise.type === 'word-bank') {
      const built = bankSelected.map(i => bankItems[i]).join(' ');
      isCorrect = answersMatch(built, exercise.srLatin) || answersMatch(built, exercise.srCyrillic);
    } else if (exercise.type === 'match-pairs') {
      isCorrect = matchDone.length === exercise.pairs.length;
    } else if (exercise.type === 'fill-in-the-blank') {
      const candidate = typedAnswer.trim() ? typedAnswer.trim() : selectedOption || '';
      const validTargets = [exercise.answerLatin, exercise.answerCyrillic].filter(Boolean);
      isCorrect = validTargets.some(t => answersMatch(candidate, t));
    }
    const feedbackData = isInverse
      ? {
          srLatin: exercise.feedbackTarget || exercise.srLatin,
          srCyrillic: exercise.feedbackSourceCyr || exercise.srCyrillic || '',
          enAnswer: exercise.feedbackSource || exercise.enText || '',
          speechText: exercise.feedbackSpeech || exercise.feedbackTarget || exercise.srLatin
        }
      : {
          srLatin: exercise.srLatin,
          srCyrillic: exercise.srCyrillic,
          enAnswer: exercise.enText || exercise.enAnswer
        };
    const fallbackTip = isInverse
      ? // In the English course the Serbian side is the prompt and English is
        // the target, so the placeholders are filled the other way round:
        // „Laku noć” („Лаку ноћ”) na engleskom znači „Good night”.
        L.tipFallback
          .replace('{sr}', feedbackData.enAnswer || '')
          .replace('{cyr}', feedbackData.srCyrillic || '')
          .replace('{en}', feedbackData.srLatin || '')
      : `Remember: "${exercise.srLatin}" (${exercise.srCyrillic}) means "${exercise.enAnswer}".`;
    if (isCorrect) {
      setCorrectCount(c => c + 1);
      const nextCombo = combo + 1;
      setCombo(nextCombo);
      setBestCombo(best => Math.max(best, nextCombo));
      onClearMistake(exercise.id);
      setFeedback({
        isCorrect: true,
        headline: L.correct,
        ...feedbackData,
        tip: exercise.grammarTip || (isInverse ? L.correctTip : DEFAULT_LESSON_UI.correctTip)
      });
    } else {
      setCombo(0);
      setMissedExercises(prev => prev.some(item => item.id === exercise.id) ? prev : [...prev, exercise]);
      onDeductHeart();
      onRecordMistake(exercise);
      setFeedback({
        isCorrect: false,
        headline: L.wrong,
        ...feedbackData,
        tip: exercise.grammarTip || fallbackTip
      });
    }
    if (exercise.type !== 'match-pairs') {
      // Replay the answer side, not the prompt: a listening exercise answers
      // in English in the Serbian course and in Serbian in the English course.
      // It also plays after a mistake so learners hear the correct form.
      const answerText = exercise.type === 'listen-and-tap' ? exercise.enAnswer : targetSpeechText;
      const answerLang = exercise.type === 'listen-and-tap' ? (isInverse ? 'sr' : 'en') : isInverse ? 'en' : 'sr';
      if (answerLang === 'en') {
        speech.speakEnglish(answerText, {
          slow: false
        });
      } else {
        speech.speak(answerText, {
          slow: false
        });
      }
    }
    setTimeout(() => {
      submittingRef.current = false;
    }, 120);
  }, [exercise, feedback, hasAnswer, selectedOption, bankSelected, bankItems, typedAnswer, matchMisses, matchDone, isInverse, L, targetSpeechText, speech, combo, onClearMistake, onDeductHeart, onRecordMistake]);
  const finishSession = useCallback(() => {
    if (endedRef.current) return;
    endedRef.current = true;
    // A session where every remaining exercise was skipped (e.g. all listening
    // items hidden) must not count as completed or earn XP.
    const hasAttempts = totalAttempts > 0;
    const accuracy = hasAttempts ? Math.round(correctCount / totalAttempts * 100) : 0;
    const baseXp = hasAttempts ? (isPractice ? 5 : 15) : 0;
    const bonusXp = hasAttempts && !isPractice && accuracy >= 80 ? 5 : 0;
    const summary = {
      xpEarned: baseXp + bonusXp,
      baseXp,
      bonusXp,
      accuracy
    };
    setSessionXpSummary(summary);
    setFinished(true);
    if (hasAttempts) onCompleteSession(summary);
  }, [totalAttempts, correctCount, onCompleteSession, isPractice]);
  // Leaving mid-lesson throws the session away, so ask for confirmation once
  // the learner has actually done something.
  const requestExit = useCallback(() => {
    if (finished || (totalAttempts === 0 && !isResumed)) {
      onExit();
      return;
    }
    setExitConfirm(true);
  }, [finished, totalAttempts, isResumed, onExit]);
  // Keep the unfinished part of the session so the path can offer it again.
  const leaveLesson = useCallback(() => {
    onExit(exercises.slice(currentIdx));
  }, [onExit, exercises, currentIdx]);
  const handleContinue = useCallback(() => {
    if (!feedback || advancingRef.current) return;
    if (!unlockedAll && hearts === 0 && !feedback.isCorrect) return;
    advancingRef.current = true;
    const nextIdx = findPlayableIndex(currentIdx + 1);
    if (nextIdx >= 0) {
      setCurrentIdx(nextIdx);
      resetExerciseInputs();
    } else {
      finishSession();
    }
  }, [feedback, currentIdx, findPlayableIndex, resetExerciseInputs, finishSession, hearts, unlockedAll]);
  const handleCantListenNow = useCallback(() => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    if (onPauseListening) onPauseListening();
    setSkippedListenIds(new Set(exercises.filter(ex => ex.type === 'listen-and-tap').map(ex => ex.id)));
    setListenNotice(L.listenHidden);
  }, [exercises, onPauseListening, L]);
  const handleResumeListening = useCallback(() => {
    // Listening exercises already behind us stay skipped; the rest come back.
    setSkippedListenIds(prev => {
      const keep = new Set();
      exercises.forEach((ex, idx) => {
        if (idx < currentIdx && prev.has(ex.id)) keep.add(ex.id);
      });
      return keep;
    });
    setListenNotice('');
    if (onResumeListening) onResumeListening();
  }, [exercises, currentIdx, onResumeListening]);
  useEffect(() => {
    if (finished || !exercise) return;
    if (!skippedListenIds.has(exercise.id)) return;
    const nextIdx = findPlayableIndex(currentIdx, skippedListenIds);
    if (nextIdx >= 0) {
      setCurrentIdx(nextIdx);
      resetExerciseInputs();
    } else {
      finishSession();
    }
  }, [exercise, currentIdx, skippedListenIds, finished, findPlayableIndex, resetExerciseInputs, finishSession]);
  useEffect(() => {
    if (finished || !exercise || hotkeysDisabled || exitConfirm) return;
    const onKeyDown = e => {
      const activeTag = document.activeElement ? document.activeElement.tagName.toLowerCase() : '';
      const isTypingInInput = activeTag === 'input' || activeTag === 'textarea';
      if (e.key === 'Escape') {
        e.preventDefault();
        requestExit();
        return;
      }
      if (e.key === 'Enter') {
        if (feedback) {
          e.preventDefault();
          handleContinue();
        } else if (hasAnswer) {
          e.preventDefault();
          handleCheckAnswer();
        }
        return;
      }
      if (isTypingInInput || feedback) return;
      if (e.key.toLowerCase() === 'r' && !e.ctrlKey && !e.metaKey && !e.altKey && exerciseSpeechText) {
        e.preventDefault();
        speakPrompt(exerciseSpeechText);
        return;
      }
      const optionIndex = getNumberHotkeyIndex(e);
      if (optionIndex >= 0) {
        if (exercise.type === 'multiple-choice' || exercise.type === 'listen-and-tap' || exercise.type === 'script-recognition') {
          if (shuffledOptions[optionIndex]) {
            setSelectedOption(shuffledOptions[optionIndex]);
          }
        } else if (exercise.type === 'fill-in-the-blank') {
          if (fillOptions[optionIndex]) {
            setSelectedOption(fillOptions[optionIndex]);
            setTypedAnswer('');
          }
        } else if (exercise.type === 'word-bank') {
          if (bankItems[optionIndex] && !bankSelected.includes(optionIndex)) {
            setBankSelected(prev => [...prev, optionIndex]);
          }
        }
      } else if (e.key === 'Backspace' && exercise.type === 'word-bank' && bankSelected.length > 0) {
        e.preventDefault();
        setBankSelected(prev => prev.slice(0, -1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [finished, exercise, feedback, hasAnswer, handleCheckAnswer, handleContinue, shuffledOptions, fillOptions, bankItems, bankSelected, exerciseSpeechText, speakPrompt, requestExit, hotkeysDisabled, exitConfirm]);
  useEffect(() => {
    if (!exitConfirm) return;
    const onKeyDown = e => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setExitConfirm(false);
        return;
      }
      trapTabKey(e, exitDialogRef.current);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [exitConfirm]);
  // Matching is complete once every pair is connected - no extra Check needed.
  useEffect(() => {
    if (!exercise || exercise.type !== 'match-pairs' || feedback) return;
    if (matchDone.length !== exercise.pairs.length) return;
    handleCheckAnswer();
  }, [exercise, feedback, matchDone.length, handleCheckAnswer]);
  if (finished) {
    const accuracy = sessionXpSummary ? sessionXpSummary.accuracy : 100;
    const baseXp = sessionXpSummary ? sessionXpSummary.baseXp : 15;
    const bonusXp = sessionXpSummary ? sessionXpSummary.bonusXp : 0;
    const stars = accuracy >= 90 ? 3 : accuracy >= 70 ? 2 : accuracy >= 50 ? 1 : 0;
    return /*#__PURE__*/React.createElement("div", {
      className: "max-w-xl w-full mx-auto px-4 py-8 flex-1 flex flex-col justify-center"
    }, /*#__PURE__*/React.createElement("div", {
      className: "bg-surface rounded-3xl border border-line p-6 sm:p-8 text-center space-y-6"
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex justify-center"
    }, /*#__PURE__*/React.createElement(ZdravoMascot, {
      size: 88,
      mood: "happy",
      className: "animate-float-bounce"
    })), /*#__PURE__*/React.createElement("div", {
      className: "space-y-1"
    }, /*#__PURE__*/React.createElement("h2", {
      className: "text-2xl sm:text-3xl font-bold text-accent-ink"
    }, modeTitle, " ", L.complete), /*#__PURE__*/React.createElement("p", {
      className: "text-ink-muted font-bold text-sm sm:text-base"
    }, subtitle)), /*#__PURE__*/React.createElement("div", {
      className: "flex justify-center gap-2 text-3xl leading-none",
      role: "img",
      "aria-label": pick(`${stars} of 3 stars`, `${stars} od 3 zvezdice`)
    }, [0, 1, 2].map(i => /*#__PURE__*/React.createElement("span", {
      key: i,
      "aria-hidden": "true",
      className: i < stars ? 'text-accent-ink' : 'text-line'
    }, '\u2605'))), bestCombo >= 2 && /*#__PURE__*/React.createElement("p", {
      className: "text-xs font-extrabold text-ink-muted"
    }, "\uD83D\uDD25 ", pick(`Best combo: ${bestCombo}`, `Najbolji niz: ${bestCombo}`)), /*#__PURE__*/React.createElement("div", {
      className: "grid grid-cols-3 gap-3 pt-2"
    }, /*#__PURE__*/React.createElement("div", {
      className: "bg-accent-soft border border-accent/40 rounded-2xl p-3"
    }, /*#__PURE__*/React.createElement("div", {
      className: "text-[11px] font-bold uppercase text-accent-ink"
    }, L.totalXp), /*#__PURE__*/React.createElement("div", {
      className: "text-2xl font-bold text-accent-ink mt-1"
    }, "+", baseXp + bonusXp), bonusXp > 0 && /*#__PURE__*/React.createElement("div", {
      className: "text-[11px] font-bold text-accent-ink mt-0.5"
    }, "+", bonusXp, " ", L.combo)), /*#__PURE__*/React.createElement("div", {
      className: "bg-success-soft border border-success/40 rounded-2xl p-3"
    }, /*#__PURE__*/React.createElement("div", {
      className: "text-[11px] font-bold uppercase text-success-ink"
    }, L.accuracy), /*#__PURE__*/React.createElement("div", {
      className: "text-2xl font-bold text-success-ink mt-1"
    }, accuracy, "%"), /*#__PURE__*/React.createElement("div", {
      className: "text-[11px] font-bold text-success-ink mt-0.5"
    }, correctCount, "/", totalAttempts || exercises.length, " ", L.right)), /*#__PURE__*/React.createElement("div", {
      className: "bg-danger-soft border border-danger/40 rounded-2xl p-3"
    }, /*#__PURE__*/React.createElement("div", {
      className: "text-[11px] font-bold uppercase text-danger-ink"
    }, L.hearts), /*#__PURE__*/React.createElement("div", {
      className: "text-2xl font-bold text-danger-ink mt-1"
    }, React.createElement("span", { className: "inline-flex items-center gap-1" }, unlockedAll ? '∞' : hearts, React.createElement(Icon, {
      name: 'heart',
      size: 15
    }))), /*#__PURE__*/React.createElement("div", {
      className: "text-[11px] font-bold text-danger-ink mt-0.5"
    }, "Zdravo"))), missedExercises.length > 0 && /*#__PURE__*/React.createElement("div", {
      className: "text-left rounded-2xl border border-line bg-surface-2 p-3 space-y-1"
    }, /*#__PURE__*/React.createElement("div", {
      className: "text-[10px] font-bold uppercase tracking-wider text-ink-muted"
    }, pick('Missed in this lesson', 'Promašeno u ovoj lekciji')), missedExercises.slice(0, 5).map(item => {
      const pair = isInverse ? {
        from: item.feedbackSource || item.srLatin,
        to: item.feedbackTarget || item.enText || ''
      } : {
        from: item.srLatin,
        to: item.enText || item.enAnswer || ''
      };
      return /*#__PURE__*/React.createElement("div", {
        key: item.id,
        className: "text-xs font-bold text-ink"
      }, pair.from, " \u2192 ", pair.to);
    }), missedExercises.length > 5 && /*#__PURE__*/React.createElement("div", {
      className: "text-[11px] font-bold text-ink-muted"
    }, "+", missedExercises.length - 5, " ", pick('more', 'više'))), missedExercises.length > 0 && onRetryMissed && /*#__PURE__*/React.createElement("button", {
      type: "button",
      onClick: () => onRetryMissed(missedExercises),
      className: "btn-3d btn-blue w-full font-extrabold text-sm uppercase tracking-wide py-3.5 rounded-2xl"
    }, "\u21BB ", pick(`Review missed (${missedExercises.length})`, `Ponovi promašeno (${missedExercises.length})`)), /*#__PURE__*/React.createElement("button", {
      type: "button",
      onClick: onExit,
      className: "btn-3d btn-green w-full text-white font-extrabold text-sm uppercase tracking-wide py-3.5 rounded-2xl"
    }, L.continuePath)));
  }
  if (!exercise) {
    return /*#__PURE__*/React.createElement("div", {
      className: "max-w-xl w-full mx-auto px-4 py-12 text-center space-y-4"
    }, /*#__PURE__*/React.createElement("p", {
      className: "text-ink font-bold"
    }, L.noExercises), /*#__PURE__*/React.createElement("button", {
      type: "button",
      onClick: onExit,
      className: "btn-3d btn-blue text-white font-extrabold text-xs uppercase tracking-wide px-5 py-3 rounded-2xl"
    }, L.returnHome));
  }
  if (exitConfirm) {
    return /*#__PURE__*/React.createElement("div", {
      className: "fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-ink/60 p-4 backdrop-blur-sm",
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": "exit-confirm-title"
    }, /*#__PURE__*/React.createElement("div", {
      ref: exitDialogRef,
      className: "w-full max-w-sm rounded-3xl border-2 border-line bg-surface p-6 text-center space-y-4 shadow-card"
    }, /*#__PURE__*/React.createElement(ZdravoMascot, {
      size: 64,
      mood: "thinking",
      className: "mx-auto"
    }), /*#__PURE__*/React.createElement("h2", {
      id: "exit-confirm-title",
      className: "text-lg font-bold text-ink"
    }, pick('Leave this lesson?', 'Napuštate lekciju?')), /*#__PURE__*/React.createElement("p", {
      className: "text-xs font-bold text-ink-muted"
    }, pick('You can pick this lesson up again from the path. Mistakes are saved for practice.', 'Možete je nastaviti kasnije sa puta. Greške ostaju sačuvane za vežbu.')), /*#__PURE__*/React.createElement("div", {
      className: "grid grid-cols-1 gap-2 pt-1"
    }, /*#__PURE__*/React.createElement("button", {
      type: "button",
      autoFocus: true,
      onClick: () => setExitConfirm(false),
      className: "btn-3d btn-green text-white font-extrabold text-xs uppercase tracking-wide px-5 py-3 rounded-2xl"
    }, pick('Keep learning', 'Nastavi učenje')), /*#__PURE__*/React.createElement("button", {
      type: "button",
      onClick: leaveLesson,
      className: "btn-3d btn-neutral font-extrabold text-xs uppercase tracking-wide px-5 py-3 rounded-2xl text-danger-ink"
    }, pick('Leave lesson', 'Izađi iz lekcije')))));
  }
  return /*#__PURE__*/React.createElement("div", {
    className: "flex-1 flex flex-col justify-between bg-surface"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sticky top-0 z-20 bg-surface border-b border-line"
  }, /*#__PURE__*/React.createElement("div", {
    className: "max-w-3xl mx-auto px-4 py-4 flex items-center gap-3 sm:gap-4"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: requestExit,
    "aria-label": L.exit,
    className: "text-ink-muted hover:text-ink font-bold text-xl p-1.5 rounded-xl hover:bg-surface-2"
  }, React.createElement(Icon, {
    name: 'x',
    size: 20
  })), /*#__PURE__*/React.createElement("div", {
    className: "flex-1 bg-line h-4 rounded-full overflow-hidden p-0.5",
    role: "progressbar",
    "aria-valuemin": 0,
    "aria-valuemax": 100,
    "aria-valuenow": progressPct,
    "aria-label": pick('Lesson progress', 'Napredak lekcije')
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-success h-full rounded-full transition-all duration-300",
    style: {
      width: `${progressPct}%`
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-1.5 px-2.5 py-1 rounded-2xl shrink-0"
  }, React.createElement(Icon, {
    name: 'heart',
    size: 18,
    className: 'text-danger-ink'
  }), /*#__PURE__*/React.createElement("span", {
    className: "font-bold text-base text-danger-ink"
  }, unlockedAll ? '∞' : hearts)))), /*#__PURE__*/React.createElement("main", {
    className: "max-w-2xl w-full mx-auto px-4 py-6 sm:py-8 flex-1 flex flex-col justify-center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sr-only",
    role: "status",
    "aria-live": "polite"
  }, feedback ? `${feedback.headline}. ${feedback.srLatin}. ${feedback.enAnswer}. ${feedback.tip}` : audioNotice), /*#__PURE__*/React.createElement("div", {
    className: "space-y-5"
  }, listenNotice && /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between gap-2 rounded-2xl border-2 border-brand/30 bg-brand-soft px-4 py-2 text-xs font-bold text-brand-ink",
    role: "status",
    "aria-live": "polite"
  }, /*#__PURE__*/React.createElement("span", {
    className: "flex items-center gap-2"
  }, React.createElement(Icon, {
    name: 'volume-x',
    size: 15
  }), listenNotice), exercises.slice(currentIdx).some(ex => ex.type === 'listen-and-tap') && /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: handleResumeListening,
    className: "shrink-0 rounded-lg border border-brand/40 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide text-brand-ink hover:bg-brand/15"
  }, pick('Show again', 'Prikaži ponovo')), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setListenNotice(''),
    "aria-label": L.dismissNotice,
    className: "rounded-lg p-1 hover:bg-brand/15"
  }, React.createElement(Icon, {
    name: 'x',
    size: 14
  }))), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center justify-between gap-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-xl bg-surface-2 border border-line text-ink-muted"
  }, modeTitle, " \u2022 ", typeLabel), combo >= 2 && /*#__PURE__*/React.createElement("span", {
    className: "inline-flex items-center gap-1 rounded-xl border border-accent/40 bg-accent-soft px-2.5 py-1 text-[11px] font-extrabold text-accent-ink",
    "aria-label": pick(`Combo: ${combo} correct in a row`, `Niz: ${combo} tačnih zaredom`)
  }, "\uD83D\uDD25", " x", combo), /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-extrabold text-ink-muted"
  }, playablePosition, " / ", totalPlayable)), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-3.5"
  }, /*#__PURE__*/React.createElement(ZdravoMascot, {
    size: 54,
    mood: feedback ? feedback.isCorrect ? 'happy' : 'thinking' : 'happy'
  }), /*#__PURE__*/React.createElement("div", {
    className: "relative bg-surface border border-line rounded-2xl px-4 py-3 flex-1 focus:outline-none",
    ref: promptRef,
    tabIndex: -1
  }, /*#__PURE__*/React.createElement("h2", {
    className: "text-lg sm:text-2xl font-bold text-ink"
  }, exercise.prompt))), exercise.hint && /*#__PURE__*/React.createElement("p", {
    className: "text-xs sm:text-sm font-bold text-ink-muted bg-surface-2 border border-line rounded-2xl px-4 py-2.5"
  }, React.createElement(Icon, {
    name: 'bulb',
    size: 15,
    className: 'inline align-[-2px]'
  }), " ", /*#__PURE__*/React.createElement("span", {
    className: "font-bold text-ink"
  }, L.tip), " ", exercise.hint), exercise.type === 'multiple-choice' && /*#__PURE__*/React.createElement("div", {
    className: "space-y-4"
  }, exercise.direction === 'sr-to-en' ? /*#__PURE__*/React.createElement("div", {
    className: "bg-surface-2 border border-line rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-4"
  }, /*#__PURE__*/React.createElement(SerbianText, {
    latin: exercise.srLatin,
    cyrillic: exercise.srCyrillic,
    scriptMode: scriptMode,
    size: "lg"
  }), /*#__PURE__*/React.createElement(SpeakButton, {
    text: exerciseSpeechText,
    speech: speech,
    lang: "sr",
    label: L.listen,
    onNotice: setAudioNotice
  })) : /*#__PURE__*/React.createElement("div", {
    className: "bg-brand-soft/70 border border-brand/30 rounded-2xl p-4 sm:p-5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-[11px] font-bold uppercase tracking-wider text-brand-ink mb-1"
  }, L.translateTo), /*#__PURE__*/React.createElement("div", {
    className: "text-xl sm:text-2xl font-bold text-ink"
  }, exercise.enPrompt || exercise.enAnswer)), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 sm:grid-cols-2 gap-3"
  }, shuffledOptions.map((opt, idx) => {
    const isPicked = selectedOption === opt;
    const isRight = Boolean(feedback) && opt === exercise.enAnswer;
    const isWrongPick = Boolean(feedback) && isPicked && !isRight;
    const isCyrOption = exercise.direction === 'en-to-sr' && scriptMode === 'cyrillic';
    const displayLabel = isCyrOption ? latinToCyrillic(opt) : opt;
    return /*#__PURE__*/React.createElement("button", {
      key: `${opt}-${idx}`,
      type: "button",
      disabled: Boolean(feedback),
      onClick: () => setSelectedOption(opt),
      className: `btn-3d text-left p-4 rounded-2xl border font-bold flex items-center gap-3 ${isRight ? 'bg-success-soft border-success text-ink' : isWrongPick ? 'bg-danger-soft border-danger text-ink' : isPicked ? 'bg-brand-soft border-brand text-ink' : 'bg-surface border-line hover:bg-surface-2 text-ink'}`
    }, /*#__PURE__*/React.createElement("span", {
      className: `w-6 h-6 rounded-lg border text-xs font-bold flex items-center justify-center shrink-0 ${isRight ? 'bg-success border-success text-white' : isWrongPick ? 'bg-danger border-danger text-white' : 'border-line text-ink-muted'}`
    }, idx + 1), /*#__PURE__*/React.createElement("span", {
      className: "flex-1",
      lang: exercise.direction === 'en-to-sr' ? isCyrOption ? 'sr-Cyrl' : 'sr-Latn' : 'en'
    }, displayLabel));
  }))), exercise.type === 'word-bank' && /*#__PURE__*/React.createElement("div", {
    className: "space-y-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-surface-2 border border-line rounded-2xl p-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-[11px] font-bold uppercase tracking-wider text-ink-muted mb-1"
  }, L.sourceSentence), /*#__PURE__*/React.createElement("div", {
    className: "text-lg sm:text-xl font-bold text-ink"
  }, exercise.enPrompt || exercise.enAnswer)), /*#__PURE__*/React.createElement("div", {
    className: `min-h-[84px] p-3.5 rounded-2xl border-b border-t flex flex-wrap items-center gap-2 ${feedback ? feedback.isCorrect ? 'border-success bg-success-soft/40' : 'border-danger bg-danger-soft/40' : 'border-line bg-canvas'}`
  }, bankSelected.length === 0 ? /*#__PURE__*/React.createElement("span", {
    className: "text-sm text-ink-muted font-bold"
  }, L.tapTiles) : bankSelected.map((tileIdx, pos) => /*#__PURE__*/React.createElement("button", {
    key: `placed-${tileIdx}-${pos}`,
    type: "button",
    disabled: Boolean(feedback),
    onClick: () => setBankSelected(prev => prev.filter((_, i) => i !== pos)),
    lang: isInverse ? 'en' : scriptMode === 'cyrillic' ? 'sr-Cyrl' : 'sr-Latn',
    className: "btn-3d bg-surface border border-line border-b text-ink font-extrabold px-3.5 py-2 rounded-2xl hover:bg-danger-soft hover:border-danger/40"
  }, bankItems[tileIdx]))), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap justify-center gap-2.5 pt-1"
  }, bankItems.map((word, idx) => {
    const used = bankSelected.includes(idx);
    return /*#__PURE__*/React.createElement("button", {
      key: `bank-${word}-${idx}`,
      type: "button",
      disabled: used || Boolean(feedback),
      onClick: () => setBankSelected(prev => [...prev, idx]),
      lang: isInverse ? 'en' : scriptMode === 'cyrillic' ? 'sr-Cyrl' : 'sr-Latn',
      className: `btn-3d px-4 py-2.5 rounded-2xl border border-b font-extrabold text-sm sm:text-base ${used ? 'bg-line border-line text-line cursor-not-allowed' : 'bg-surface border-line hover:bg-surface-2 text-ink'}`
    }, word);
  }))), exercise.type === 'fill-in-the-blank' && /*#__PURE__*/React.createElement("div", {
    className: "space-y-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-surface-2 border border-line rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-lg sm:text-xl font-bold text-ink flex flex-wrap items-center gap-2",
    lang: isInverse ? 'en' : scriptMode === 'cyrillic' ? 'sr-Cyrl' : 'sr-Latn'
  }, /*#__PURE__*/React.createElement("span", null, !isInverse && scriptMode === 'cyrillic' ? exercise.sentenceBeforeCyrillic || latinToCyrillic(exercise.sentenceBeforeLatin || '') : exercise.sentenceBeforeLatin), /*#__PURE__*/React.createElement("span", {
    className: `px-3 py-1 rounded-xl border-b min-w-[84px] text-center ${feedback ? feedback.isCorrect ? 'bg-success-soft border-success text-success-ink' : 'bg-danger-soft border-danger text-danger-ink' : 'bg-brand-soft border-brand text-brand-ink'}`
  }, feedback ? feedback.isCorrect ? typedAnswer.trim() || selectedOption || (!isInverse && scriptMode === 'cyrillic' ? exercise.answerCyrillic : exercise.answerLatin) : !isInverse && scriptMode === 'cyrillic' ? exercise.answerCyrillic : exercise.answerLatin : typedAnswer.trim() || selectedOption || '_____'), /*#__PURE__*/React.createElement("span", null, !isInverse && scriptMode === 'cyrillic' ? exercise.sentenceAfterCyrillic || latinToCyrillic(exercise.sentenceAfterLatin || '') : exercise.sentenceAfterLatin)), /*#__PURE__*/React.createElement(SpeakButton, {
    text: exerciseSpeechText,
    speech: speech,
    compact: true,
    lang: isInverse ? 'en' : 'sr',
    label: L.listen,
    onNotice: setAudioNotice
  })), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 sm:grid-cols-4 gap-2.5"
  }, fillOptions.map((opt, idx) => {
    const active = !typedAnswer.trim() && selectedOption === opt;
    const isRight = Boolean(feedback) && (answersMatch(opt, exercise.answerLatin) || answersMatch(opt, exercise.answerCyrillic));
    const isWrongPick = Boolean(feedback) && selectedOption === opt && !isRight;
    return /*#__PURE__*/React.createElement("button", {
      key: `${opt}-${idx}`,
      type: "button",
      disabled: Boolean(feedback),
      onClick: () => {
        setSelectedOption(opt);
        setTypedAnswer('');
      },
      lang: isInverse ? 'en' : scriptMode === 'cyrillic' ? 'sr-Cyrl' : 'sr-Latn',
      className: `btn-3d py-2.5 px-3 rounded-2xl border border-b font-extrabold text-sm sm:text-base ${isRight ? 'bg-success-soft border-success text-ink' : isWrongPick ? 'bg-danger-soft border-danger text-ink' : active ? 'bg-brand-soft border-brand text-ink' : 'bg-surface border-line hover:bg-surface-2 text-ink'}`
    }, opt);
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    htmlFor: "fill-blank-input",
    className: "block text-xs font-extrabold text-ink-muted mb-1.5"
  }, L.typeMissing), /*#__PURE__*/React.createElement("input", {
    id: "fill-blank-input",
    type: "text",
    disabled: Boolean(feedback),
    value: typedAnswer,
    onChange: e => {
      setTypedAnswer(e.target.value);
      if (e.target.value.trim()) setSelectedOption(null);
    },
    placeholder: L.typePlaceholder,
    autoComplete: "off",
    autoCorrect: "off",
    autoCapitalize: "none",
    spellCheck: false,
    enterKeyHint: "done",
    className: `w-full px-4 py-3 rounded-2xl border focus:outline-none font-bold text-ink ${feedback ? feedback.isCorrect ? 'border-success' : 'border-danger' : 'border-line focus:border-brand'}`
  }))), exercise.type === 'match-pairs' && /*#__PURE__*/React.createElement("div", {
    className: "space-y-3"
  }, /*#__PURE__*/React.createElement("p", {
    className: "text-xs font-extrabold text-ink-muted"
  }, L.matched, " ", matchDone.length, "/", exercise.pairs.length, matchMisses > 0 ? ` • ${matchMisses} ${matchMisses > 1 ? L.misses : L.miss}` : ''), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 gap-3"
  }, [{
    side: 'l',
    order: matchLayout.left
  }, {
    side: 'r',
    order: matchLayout.right
  }].map(({
    side,
    order
  }) => /*#__PURE__*/React.createElement("div", {
    key: side,
    className: "space-y-2.5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-[10px] font-bold uppercase tracking-wider text-ink-muted text-center"
  }, side === 'l' ? pick('Serbian', 'Srpski') : exercise.rightMode === 'cyrillic' ? 'Ćirilica' : pick('English', 'Engleski')), order.map(pi => {
    const p = exercise.pairs[pi];
    const done = matchDone.includes(pi);
    const picked = side === 'l' && matchPicked === pi;
    const wrong = matchFlash && matchFlash[side] === pi;
    const label = side === 'l' ? exercise.rightMode === 'cyrillic' || scriptMode !== 'cyrillic' ? p.lat : p.cyr : exercise.rightMode === 'cyrillic' ? p.cyr : p.en;
    return /*#__PURE__*/React.createElement("button", {
      key: `${side}-${pi}`,
      type: "button",
      disabled: Boolean(feedback) || done,
      onClick: () => side === 'l' ? handleMatchLeft(pi) : handleMatchRight(pi),
      lang: side === 'l' ? exercise.rightMode === 'cyrillic' || scriptMode !== 'cyrillic' ? 'sr-Latn' : 'sr-Cyrl' : exercise.rightMode === 'cyrillic' ? 'sr-Cyrl' : 'en',
      className: `btn-3d w-full min-h-[56px] text-left px-3.5 py-2.5 rounded-2xl border border-b font-extrabold text-sm transition ${done ? 'bg-success-soft/70 border-success text-ink-muted cursor-default' : wrong ? 'bg-danger-soft border-danger text-ink' : picked ? 'bg-brand-soft border-brand text-ink' : 'bg-surface border-line hover:bg-surface-2 text-ink'}`
    }, label);
  }))))), exercise.type === 'listen-and-tap' && /*#__PURE__*/React.createElement("div", {
    className: "space-y-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-brand-soft/70 border border-brand/30 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-3"
  }, /*#__PURE__*/React.createElement(SpeakButton, {
    text: exerciseSpeechText,
    speech: speech,
    slow: slowAudio,
    label: L.playAudio,
    lang: isInverse ? 'en' : 'sr',
    onNotice: setAudioNotice
  }), /*#__PURE__*/React.createElement("button", {
    type: "button",
    "aria-pressed": slowAudio,
    onClick: () => {
      const nextSlow = !slowAudio;
      setSlowAudio(nextSlow);
      speakPrompt(exerciseSpeechText, {
        slow: nextSlow,
        onUnavailable: setAudioNotice
      });
    },
    className: `btn-3d px-3.5 py-2 rounded-2xl border text-xs font-extrabold uppercase tracking-wide ${slowAudio ? 'bg-accent-strong border-accent-ink text-on-accent' : 'bg-surface border-line text-ink-muted'}`
  }, React.createElement(Icon, {
    name: 'slow',
    size: 15
  }), " ", slowAudio ? L.slowOn : L.slowSpeed)), /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-bold text-brand-ink text-center sm:text-right"
  }, audioNotice ? /*#__PURE__*/React.createElement(React.Fragment, null, L.fallback, " ", /*#__PURE__*/React.createElement("strong", {
    className: "font-bold"
  }, exercise.feedbackTarget || exercise.srLatin), isInverse ? null : ` (${exercise.srCyrillic})`) : /*#__PURE__*/React.createElement("span", null, L.listenPrompt))), !feedback && /*#__PURE__*/React.createElement("div", {
    className: "flex justify-end"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: handleCantListenNow,
    title: L.listenHidden,
    className: "inline-flex items-center gap-1.5 rounded-xl border-2 border-line bg-surface px-3 py-1.5 text-[11px] font-extrabold text-brand-ink transition hover:border-brand/40 hover:bg-brand-soft"
  }, React.createElement(Icon, {
    name: 'volume-x',
    size: 14
  }), L.cantListen)), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 sm:grid-cols-2 gap-3"
  }, shuffledOptions.map((opt, idx) => {
    const isPicked = selectedOption === opt;
    const isRight = Boolean(feedback) && opt === exercise.enAnswer;
    const isWrongPick = Boolean(feedback) && isPicked && !isRight;
    return /*#__PURE__*/React.createElement("button", {
      key: `${opt}-${idx}`,
      type: "button",
      disabled: Boolean(feedback),
      onClick: () => setSelectedOption(opt),
      lang: isInverse ? 'sr-Latn' : 'en',
      className: `btn-3d text-left p-4 rounded-2xl border font-bold flex items-center gap-3 ${isRight ? 'bg-success-soft border-success text-ink' : isWrongPick ? 'bg-danger-soft border-danger text-ink' : isPicked ? 'bg-brand-soft border-brand text-ink' : 'bg-surface border-line hover:bg-surface-2 text-ink'}`
    }, /*#__PURE__*/React.createElement("span", {
      className: `w-6 h-6 rounded-lg border text-xs font-bold flex items-center justify-center shrink-0 ${isRight ? 'bg-success border-success text-white' : isWrongPick ? 'bg-danger border-danger text-white' : 'border-line text-ink-muted'}`
    }, idx + 1), /*#__PURE__*/React.createElement("span", {
      className: "flex-1"
    }, opt));
  }))), exercise.type === 'script-recognition' && /*#__PURE__*/React.createElement("div", {
    className: "space-y-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-surface-2 border border-line rounded-2xl p-6 text-center space-y-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-[11px] font-bold uppercase tracking-wider text-ink-muted"
  }, L.cyrillicPrompt), /*#__PURE__*/React.createElement("div", {
    className: "text-3xl sm:text-4xl font-bold text-ink tracking-wide",
    lang: "sr-Cyrl"
  }, exercise.srCyrillic), /*#__PURE__*/React.createElement("div", {
    className: "pt-1"
  }, /*#__PURE__*/React.createElement(SpeakButton, {
    text: exerciseSpeechText,
    speech: speech,
    compact: true,
    lang: "sr",
    onNotice: setAudioNotice
  }))), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 sm:grid-cols-2 gap-3"
  }, shuffledOptions.map((opt, idx) => {
    const isPicked = selectedOption === opt;
    const isRight = Boolean(feedback) && opt === exercise.srLatin;
    const isWrongPick = Boolean(feedback) && isPicked && !isRight;
    return /*#__PURE__*/React.createElement("button", {
      key: `${opt}-${idx}`,
      type: "button",
      disabled: Boolean(feedback),
      onClick: () => setSelectedOption(opt),
      lang: "sr-Latn",
      className: `btn-3d text-left p-4 rounded-2xl border font-bold flex items-center gap-3 ${isRight ? 'bg-success-soft border-success text-ink' : isWrongPick ? 'bg-danger-soft border-danger text-ink' : isPicked ? 'bg-brand-soft border-brand text-ink' : 'bg-surface border-line hover:bg-surface-2 text-ink'}`
    }, /*#__PURE__*/React.createElement("span", {
      className: `w-6 h-6 rounded-lg border text-xs font-bold flex items-center justify-center shrink-0 ${isRight ? 'bg-success border-success text-white' : isWrongPick ? 'bg-danger border-danger text-white' : 'border-line text-ink-muted'}`
    }, idx + 1), /*#__PURE__*/React.createElement("span", {
      className: "flex-1"
    }, opt));
  }))))), /*#__PURE__*/React.createElement("footer", {
    className: `border-t transition-colors ${!feedback ? 'bg-surface border-line' : feedback.isCorrect ? 'bg-success-soft border-success/30' : 'bg-danger-soft border-danger/30'}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "max-w-3xl mx-auto px-4 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
  }, !feedback ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-bold text-ink-muted hidden sm:block"
  }, L.hotkeyHint), /*#__PURE__*/React.createElement("button", {
    type: "button",
    disabled: !hasAnswer,
    onClick: handleCheckAnswer,
    className: "btn-3d btn-green disabled:opacity-40 disabled:cursor-not-allowed text-white font-extrabold text-sm uppercase tracking-wider px-8 py-3.5 rounded-2xl sm:ml-auto"
  }, L.check)) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "space-y-1.5 flex-1"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: `w-7 h-7 rounded-full flex items-center justify-center text-white font-bold text-sm ${feedback.isCorrect ? 'bg-success' : 'bg-danger'}`
  }, React.createElement(Icon, {
    name: feedback.isCorrect ? 'check' : 'x',
    size: 15,
    strokeWidth: 2.4
  })), /*#__PURE__*/React.createElement("span", {
    className: `text-lg font-bold ${feedback.isCorrect ? 'text-success-ink' : 'text-danger-ink'}`
  }, feedback.headline), /*#__PURE__*/React.createElement(SpeakButton, {
    text: isInverse ? feedback.speechText || feedback.srLatin : feedback.srCyrillic,
    speech: speech,
    lang: isInverse ? 'en' : 'sr',
    compact: true
  })), /*#__PURE__*/React.createElement("div", {
    className: "text-sm font-extrabold text-ink"
  }, /*#__PURE__*/React.createElement("span", {
    lang: isInverse ? 'en' : 'sr-Latn'
  }, feedback.srLatin), " \u2022 ", /*#__PURE__*/React.createElement("span", {
    lang: "sr-Cyrl"
  }, feedback.srCyrillic), " \u2014", ' ', /*#__PURE__*/React.createElement("span", {
    className: "font-bold text-ink",
    lang: isInverse ? 'sr-Latn' : 'en'
  }, feedback.enAnswer)), /*#__PURE__*/React.createElement("p", {
    className: "text-xs sm:text-sm font-bold text-ink"
  }, feedback.tip), !unlockedAll && hearts === 0 && !feedback.isCorrect && /*#__PURE__*/React.createElement("div", {
    className: "pt-1 flex flex-wrap items-center gap-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-bold text-danger-ink"
  }, L.outOfHearts), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onOpenHeartRecovery,
    className: "btn-3d btn-red text-white text-xs font-extrabold uppercase px-3 py-1.5 rounded-xl"
  }, L.practiceHearts))), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: handleContinue,
    disabled: !unlockedAll && hearts === 0 && !feedback.isCorrect,
    className: `btn-3d text-white font-extrabold text-sm uppercase tracking-wider rounded-2xl shrink-0 disabled:opacity-40 disabled:cursor-not-allowed px-8 py-3.5 ${feedback.isCorrect ? 'btn-green' : 'btn-red'}`
  }, L.continue)))));
}
