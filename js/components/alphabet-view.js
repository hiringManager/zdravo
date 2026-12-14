/* ======================================================================
 * View: alphabet chart and practice quiz
 * File: js/components/alphabet-view.js
 * ====================================================================== */
function AlphabetTab({
  scriptMode,
  speech,
  onNotice
}) {
  const [quizMode, setQuizMode] = useState(false);
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedLetter, setSelectedLetter] = useState(null);
  const [quizFeedback, setQuizFeedback] = useState(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const quizItems = useMemo(() => {
    const subset = shuffleArray(SERBIAN_ALPHABET).slice(0, 10);
    return subset.map(item => {
      const distractors = shuffleArray(SERBIAN_ALPHABET.filter(x => x.lat !== item.lat)).slice(0, 3).map(x => x.lat);
      return {
        ...item,
        options: shuffleArray([item.lat, ...distractors])
      };
    });
  }, [quizMode]);
  const currentQuiz = quizItems[quizIndex];
  const handleCheckLetter = () => {
    if (!selectedLetter || quizFeedback) return;
    const ok = selectedLetter === currentQuiz.lat;
    if (ok) setQuizScore(s => s + 1);
    setQuizFeedback({
      ok,
      message: ok ? pick(`Correct! ${currentQuiz.cyr} = ${currentQuiz.lat} (as in "${currentQuiz.wordLat}" — ${currentQuiz.wordEn}).`, `Tačno! ${currentQuiz.cyr} = ${currentQuiz.lat} (kao u „${currentQuiz.wordLat}” — ${currentQuiz.wordEn}).`) : pick(`Not quite. ${currentQuiz.cyr} corresponds to Latinica "${currentQuiz.lat}" (${currentQuiz.sound}).`, `Nije sasvim tačno. ${currentQuiz.cyr} odgovara latinici „${currentQuiz.lat}” (${currentQuiz.sound}).`)
    });
  };
  const handleNextLetter = () => {
    if (quizIndex + 1 < quizItems.length) {
      setQuizIndex(i => i + 1);
      setSelectedLetter(null);
      setQuizFeedback(null);
    } else {
      setQuizFinished(true);
    }
  };

  // Hotkeys during the alphabet drill: 1-4 pick, Enter check/next
  useEffect(() => {
    if (!quizMode || quizFinished) return;
    const onKeyDown = e => {
      if (shouldIgnoreHotkey(e) || e.altKey) return;
      if (e.key === 'Enter') {
        e.preventDefault();
        if (quizFeedback) handleNextLetter();else handleCheckLetter();
        return;
      }
      const idx = getNumberHotkeyIndex(e);
      if (!quizFeedback && currentQuiz && idx >= 0 && currentQuiz.options[idx]) {
        e.preventDefault();
        setSelectedLetter(currentQuiz.options[idx]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [quizMode, quizFinished, quizFeedback, currentQuiz, selectedLetter]);
  return /*#__PURE__*/React.createElement("div", {
    className: "space-y-6"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-surface rounded-3xl border border-line p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-4"
  }, /*#__PURE__*/React.createElement(ZdravoMascot, {
    size: 62,
    mood: "happy"
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h1", {
    className: "text-2xl font-bold text-ink"
  }, "Azbuka & Abeceda"), /*#__PURE__*/React.createElement("p", {
    className: "text-sm font-bold text-ink-muted"
  }, pick('30 letters, 1-to-1 phonetic correspondence • Tap any tile to hear it', '30 slova, 1-na-1 glasovna veza • Dodirnite pločicu da je čujete')))), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => {
      setQuizMode(m => !m);
      setQuizIndex(0);
      setSelectedLetter(null);
      setQuizFeedback(null);
      setQuizScore(0);
      setQuizFinished(false);
    },
    className: `btn-3d inline-flex items-center gap-1.5 text-white font-extrabold text-xs uppercase tracking-wider px-5 py-3 rounded-2xl shrink-0 ${quizMode ? 'btn-blue' : 'btn-green'}`
  }, quizMode ? pick('← Back to Chart', '← Nazad na tabelu') : React.createElement(React.Fragment, null, React.createElement(Icon, {
    name: 'target',
    size: 15
  }), pick(' Practice Letters', ' Vežba slova')))), quizMode && quizFinished ? /*#__PURE__*/React.createElement("div", {
    className: "bg-surface rounded-3xl border border-line p-6 space-y-5 text-center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent-soft text-accent-ink"
  }, React.createElement(Icon, {
    name: 'award',
    size: 30
  })), /*#__PURE__*/React.createElement("h2", {
    className: "font-display text-2xl font-bold text-ink"
  }, pick('Quiz Complete!', 'Kviz je završen!')), /*#__PURE__*/React.createElement("p", {
    className: "text-sm font-bold text-ink-muted"
  }, pick('You scored ', 'Osvojili ste '), quizScore, pick(' out of ', ' od '), quizItems.length, "."), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => {
      setQuizFinished(false);
      setQuizMode(false);
      setQuizIndex(0);
      setSelectedLetter(null);
      setQuizFeedback(null);
      setQuizScore(0);
    },
    className: "btn-3d btn-green text-white font-extrabold text-xs uppercase tracking-wider px-6 py-3 rounded-2xl"
  }, pick('Back to Chart', 'Nazad na tabelu'))) : quizMode && currentQuiz ? /*#__PURE__*/React.createElement("div", {
    className: "bg-surface rounded-3xl border border-line p-6 space-y-5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between text-xs font-bold uppercase tracking-wider text-ink-muted"
  }, /*#__PURE__*/React.createElement("span", null, pick('Letter ', 'Slovo '), quizIndex + 1, pick(' of ', ' od '), quizItems.length), /*#__PURE__*/React.createElement("span", null, pick('Score: ', 'Poeni: '), quizScore)), /*#__PURE__*/React.createElement("div", {
    className: "bg-surface-2 border border-line rounded-2xl p-6 text-center space-y-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-bold uppercase text-ink-muted"
  }, pick('Which Latinica letter matches?', 'Koje slovo latinice odgovara?')), /*#__PURE__*/React.createElement("div", {
    className: "text-6xl font-bold text-ink"
  }, currentQuiz.cyr), /*#__PURE__*/React.createElement("p", {
    className: "text-xs font-bold text-ink-muted"
  }, pick('Sound clue: ', 'Glasovni nagoveštaj: '), currentQuiz.sound)), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 sm:grid-cols-4 gap-3"
  }, currentQuiz.options.map(opt => {
    const picked = selectedLetter === opt;
    return /*#__PURE__*/React.createElement("button", {
      key: opt,
      type: "button",
      disabled: Boolean(quizFeedback),
      onClick: () => setSelectedLetter(opt),
      className: `btn-3d py-4 rounded-2xl border border-b text-2xl font-bold ${picked ? 'bg-brand-soft border-brand text-brand-ink' : 'bg-surface border-line hover:bg-surface-2 text-ink'}`
    }, opt);
  })), quizFeedback && /*#__PURE__*/React.createElement("div", {
    role: "status",
    "aria-live": "polite",
    className: `p-4 rounded-2xl border text-sm font-bold ${quizFeedback.ok ? 'bg-success-soft border-success/30 text-ink' : 'bg-danger-soft border-danger/30 text-ink'}`
  }, quizFeedback.message), /*#__PURE__*/React.createElement("div", {
    className: "flex justify-end"
  }, !quizFeedback ? /*#__PURE__*/React.createElement("button", {
    type: "button",
    disabled: !selectedLetter,
    onClick: handleCheckLetter,
    className: "btn-3d btn-green disabled:opacity-40 text-white font-extrabold text-xs uppercase tracking-wider px-6 py-3 rounded-2xl"
  }, pick('Check Letter', 'Proveri slovo')) : /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: handleNextLetter,
    className: "btn-3d btn-blue text-white font-extrabold text-xs uppercase tracking-wider px-6 py-3 rounded-2xl"
  }, quizIndex + 1 < quizItems.length ? pick('Next Letter', 'Sledeće slovo') : pick('Finish Quiz', 'Završi kviz')))) : /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3"
  }, SERBIAN_ALPHABET.map(item => {
    const wordCyr = latinToCyrillic(item.wordLat);
    return /*#__PURE__*/React.createElement("button", {
      key: item.cyr,
      type: "button",
      onClick: () => speech.speak(wordCyr, {
        slow: false,
        onUnavailable: onNotice
      }),
      className: "btn-3d bg-surface border border-line border-b hover:border-brand rounded-2xl p-3.5 text-left transition flex flex-col justify-between gap-2 group"
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex items-baseline justify-between"
    }, /*#__PURE__*/React.createElement("span", {
      className: "text-2xl font-bold text-ink group-hover:text-brand-ink"
    }, item.cyr), /*#__PURE__*/React.createElement("span", {
      className: "text-lg font-extrabold text-brand-ink"
    }, item.lat)), /*#__PURE__*/React.createElement("div", {
      className: "text-[11px] font-bold text-ink-muted leading-tight"
    }, item.sound), /*#__PURE__*/React.createElement("div", {
      className: "pt-1.5 border-t border-line text-xs font-extrabold text-ink"
    }, scriptMode === 'cyrillic' ? wordCyr : `${item.wordLat} (${wordCyr})`, /*#__PURE__*/React.createElement("div", {
      className: "text-[11px] font-bold text-ink-muted"
    }, item.wordEn)));
  })));
}
