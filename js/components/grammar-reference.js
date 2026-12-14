/* ======================================================================
 * View: Grammar reference
 * File: js/components/grammar-reference.js
 * ====================================================================== */
// Display the Serbian variant of a data field when the interface is Serbian.
const grammarText = (item, field) => pick(item[field], item[field + 'Sr'] || item[field]);
function GrammarReferenceView({
  scriptMode,
  speech,
  onNotice
}) {
  const [section, setSection] = useState('cases');
  const [quizIndex, setQuizIndex] = useState(0);
  const [pickedOption, setPickedOption] = useState(null);
  const [revealed, setRevealed] = useState(false);
  const [score, setScore] = useState(0);
  const [completedQuiz, setCompletedQuiz] = useState(false);
  const currentQ = GRAMMAR_CHECK_QUESTIONS[quizIndex];
  const handleCheckQuiz = () => {
    if (!pickedOption || revealed || !currentQ) return;
    setRevealed(true);
    if (pickedOption === currentQ.answer) {
      setScore(s => s + 1);
    }
  };
  const handleNextQuiz = () => {
    if (quizIndex + 1 < GRAMMAR_CHECK_QUESTIONS.length) {
      setQuizIndex(i => i + 1);
      setPickedOption(null);
      setRevealed(false);
    } else {
      setCompletedQuiz(true);
    }
  };
  const handleResetQuiz = () => {
    setQuizIndex(0);
    setPickedOption(null);
    setRevealed(false);
    setScore(0);
    setCompletedQuiz(false);
  };

  // Hotkeys while the Quick Check tab is open: 1-3 pick, Enter check/next
  useEffect(() => {
    if (section !== 'quiz' || completedQuiz) return;
    const onKeyDown = e => {
      if (shouldIgnoreHotkey(e) || e.altKey) return;
      if (e.key === 'Enter') {
        e.preventDefault();
        if (revealed) handleNextQuiz();else handleCheckQuiz();
        return;
      }
      const idx = getNumberHotkeyIndex(e);
      if (!revealed && currentQ && idx >= 0 && currentQ.options[idx]) {
        e.preventDefault();
        setPickedOption(currentQ.options[idx]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [section, completedQuiz, revealed, currentQ, pickedOption]);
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
  }, pick('Serbian Grammar Guide', 'Vodič kroz srpsku gramatiku')), /*#__PURE__*/React.createElement("p", {
    className: "text-sm font-bold text-ink-muted"
  }, pick('The 7 cases, tenses & imperatives, gender agreement, verb aspect, clitics, and quick checks', 'Sedam padeža, vremena i imperativi, rod, glagolski vid, enklitike i brze provere')))), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap rounded-2xl bg-surface-2 p-1 border border-line self-start gap-1"
  }, [{
    id: 'cases',
    label: pick('7 Cases', '7 padeža')
  }, {
    id: 'tenses',
    label: pick('Tenses', 'Vremena')
  }, {
    id: 'gender',
    label: pick('Gender', 'Rod')
  }, {
    id: 'aspect',
    label: pick('Verb Aspect', 'Glagolski vid')
  }, {
    id: 'clitics',
    label: pick('Clitics', 'Enklitike')
  }, {
    id: 'quiz',
    label: pick('Quick Check', 'Brza provera')
  }].map(tab => /*#__PURE__*/React.createElement("button", {
    key: tab.id,
    type: "button",
    onClick: () => setSection(tab.id),
    className: `px-3 py-1.5 rounded-xl text-xs font-bold transition ${section === tab.id ? 'bg-surface text-brand-ink shadow-sm' : 'text-ink-muted hover:text-ink'}`
  }, tab.label)))), section === 'cases' && /*#__PURE__*/React.createElement("div", {
    className: "space-y-3.5"
  }, SERBIAN_CASES.map(item => {
    const cyr = latinToCyrillic(item.exampleLat);
    return /*#__PURE__*/React.createElement("div", {
      key: grammarText(item, 'caseName'),
      className: "bg-surface rounded-3xl border border-line p-5 space-y-2.5"
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex flex-wrap items-center justify-between gap-2"
    }, /*#__PURE__*/React.createElement("h2", {
      className: "text-lg font-bold text-ink"
    }, grammarText(item, 'caseName')), /*#__PURE__*/React.createElement("span", {
      className: "px-3 py-1 rounded-full bg-brand-soft text-brand-ink text-xs font-bold"
    }, grammarText(item, 'questions'))), /*#__PURE__*/React.createElement("p", {
      className: "text-xs sm:text-sm font-bold text-ink-muted"
    }, grammarText(item, 'role')), /*#__PURE__*/React.createElement("div", {
      className: "bg-surface-2 border border-line rounded-2xl p-3.5 flex items-center justify-between gap-3"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(SerbianText, {
      latin: item.exampleLat,
      cyrillic: cyr,
      scriptMode: scriptMode,
      size: "sm"
    }), /*#__PURE__*/React.createElement("div", {
      className: "text-xs font-bold text-ink-muted mt-0.5"
    }, grammarText(item, 'exampleEn'))), /*#__PURE__*/React.createElement(SpeakButton, {
      text: cyr,
      speech: speech,
      compact: true,
      onNotice: onNotice
    })), /*#__PURE__*/React.createElement("p", {
      className: "text-xs font-bold text-ink-muted"
    }, React.createElement(Icon, {
      name: 'bulb',
      size: 14,
      className: 'inline align-[-2px] mr-1'
    }), grammarText(item, 'note')));
  })), section === 'tenses' && /*#__PURE__*/React.createElement("div", {
    className: "space-y-3.5"
  }, TENSE_CONJUGATION_CARDS.map(card => {
    const cyr = latinToCyrillic(card.exampleLat);
    return /*#__PURE__*/React.createElement("div", {
      key: grammarText(card, 'title'),
      className: "bg-surface rounded-3xl border border-line p-5 space-y-2.5"
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex flex-wrap items-center justify-between gap-2"
    }, /*#__PURE__*/React.createElement("h2", {
      className: "text-lg font-bold text-ink"
    }, grammarText(card, 'title')), /*#__PURE__*/React.createElement("span", {
      className: "px-3 py-1 rounded-full bg-success-soft text-success-ink text-xs font-bold"
    }, pick('Tense & Mood', 'Vreme i način'))), /*#__PURE__*/React.createElement("div", {
      className: "text-xs font-extrabold text-brand-ink bg-brand-soft border border-brand/30 rounded-xl px-3 py-2"
    }, pick('Pattern: ', 'Obrazac: '), grammarText(card, 'formula')), /*#__PURE__*/React.createElement("p", {
      className: "text-xs sm:text-sm font-bold text-ink-muted"
    }, grammarText(card, 'summary')), /*#__PURE__*/React.createElement("div", {
      className: "bg-surface-2 border border-line rounded-2xl p-3.5 flex items-center justify-between gap-3"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(SerbianText, {
      latin: card.exampleLat,
      cyrillic: cyr,
      scriptMode: scriptMode,
      size: "sm"
    }), /*#__PURE__*/React.createElement("div", {
      className: "text-xs font-bold text-ink-muted mt-0.5"
    }, grammarText(card, 'exampleEn'))), /*#__PURE__*/React.createElement(SpeakButton, {
      text: cyr,
      speech: speech,
      compact: true,
      onNotice: onNotice
    })), /*#__PURE__*/React.createElement("p", {
      className: "text-xs font-bold text-ink-muted"
    }, React.createElement(Icon, {
      name: 'bulb',
      size: 14,
      className: 'inline align-[-2px] mr-1'
    }), grammarText(card, 'tip')));
  })), section === 'gender' && /*#__PURE__*/React.createElement("div", {
    className: "space-y-3.5"
  }, GENDER_AGREEMENT_CARDS.map(card => {
    const cyr = latinToCyrillic(card.exampleLat);
    return /*#__PURE__*/React.createElement("div", {
      key: grammarText(card, 'category'),
      className: "bg-surface rounded-3xl border border-line p-5 space-y-2.5"
    }, /*#__PURE__*/React.createElement("h2", {
      className: "text-lg font-bold text-ink"
    }, grammarText(card, 'category')), /*#__PURE__*/React.createElement("p", {
      className: "text-xs sm:text-sm font-bold text-ink-muted"
    }, grammarText(card, 'pattern')), /*#__PURE__*/React.createElement("div", {
      className: "bg-surface-2 border border-line rounded-2xl p-3.5 flex items-center justify-between gap-3"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(SerbianText, {
      latin: card.exampleLat,
      cyrillic: cyr,
      scriptMode: scriptMode,
      size: "sm"
    }), /*#__PURE__*/React.createElement("div", {
      className: "text-xs font-bold text-ink-muted mt-0.5"
    }, grammarText(card, 'exampleEn'))), /*#__PURE__*/React.createElement(SpeakButton, {
      text: cyr,
      speech: speech,
      compact: true,
      onNotice: onNotice
    })), /*#__PURE__*/React.createElement("p", {
      className: "text-xs font-bold text-ink-muted"
    }, React.createElement(Icon, {
      name: 'bulb',
      size: 14,
      className: 'inline align-[-2px] mr-1'
    }), grammarText(card, 'tip')));
  })), section === 'aspect' && /*#__PURE__*/React.createElement("div", {
    className: "space-y-3.5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-brand-soft border border-brand/30 rounded-2xl p-4 text-xs sm:text-sm font-bold text-brand-ink"
  }, "Serbian verbs usually come in ", /*#__PURE__*/React.createElement("span", {
    className: "font-bold"
  }, "imperfective"), " (ongoing/habitual action) and", ' ', /*#__PURE__*/React.createElement("span", {
    className: "font-bold"
  }, "perfective"), " (completed/single whole event) pairs."), VERBAL_ASPECT_PAIRS.map(pair => /*#__PURE__*/React.createElement("div", {
    key: pair.impLat,
    className: "bg-surface rounded-3xl border border-line p-5 grid grid-cols-1 sm:grid-cols-2 gap-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-surface-2 rounded-2xl p-3.5 border border-line space-y-1"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-[11px] font-bold uppercase tracking-wider text-brand-ink"
  }, pick('Imperfective (Ongoing)', 'Nesvršeni (u toku)')), /*#__PURE__*/React.createElement(SerbianText, {
    latin: pair.impLat,
    cyrillic: latinToCyrillic(pair.impLat),
    scriptMode: scriptMode,
    size: "sm"
  }), /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-bold text-ink-muted"
  }, grammarText(pair, 'impEn'))), /*#__PURE__*/React.createElement("div", {
    className: "bg-success-soft/70 rounded-2xl p-3.5 border border-success/30 space-y-1"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-[11px] font-bold uppercase tracking-wider text-success-ink"
  }, pick('Perfective (Completed)', 'Svršeni (završeno)')), /*#__PURE__*/React.createElement(SerbianText, {
    latin: pair.perfLat,
    cyrillic: latinToCyrillic(pair.perfLat),
    scriptMode: scriptMode,
    size: "sm"
  }), /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-bold text-ink-muted"
  }, grammarText(pair, 'perfEn')))))), section === 'clitics' && /*#__PURE__*/React.createElement("div", {
    className: "space-y-3.5"
  }, CLITIC_RULES.map(item => {
    const cyr = latinToCyrillic(item.exampleLat);
    return /*#__PURE__*/React.createElement("div", {
      key: grammarText(item, 'rule'),
      className: "bg-surface rounded-3xl border border-line p-5 space-y-2.5"
    }, /*#__PURE__*/React.createElement("h2", {
      className: "text-lg font-bold text-ink"
    }, grammarText(item, 'rule')), /*#__PURE__*/React.createElement("p", {
      className: "text-xs sm:text-sm font-bold text-ink-muted"
    }, grammarText(item, 'detail')), /*#__PURE__*/React.createElement("div", {
      className: "bg-surface-2 border border-line rounded-2xl p-3.5 flex items-center justify-between gap-3"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(SerbianText, {
      latin: item.exampleLat,
      cyrillic: cyr,
      scriptMode: scriptMode,
      size: "sm"
    }), /*#__PURE__*/React.createElement("div", {
      className: "text-xs font-bold text-ink-muted mt-0.5"
    }, grammarText(item, 'exampleEn'))), /*#__PURE__*/React.createElement(SpeakButton, {
      text: cyr,
      speech: speech,
      compact: true,
      onNotice: onNotice
    })));
  })), section === 'quiz' && /*#__PURE__*/React.createElement("div", {
    className: "bg-surface rounded-3xl border border-line p-5 sm:p-6 space-y-5"
  }, completedQuiz ? /*#__PURE__*/React.createElement("div", {
    className: "text-center space-y-4 py-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-2xl font-bold text-ink"
  }, pick('Grammar Quick Check Score: ', 'Rezultat brze provere: '), score, " / ", GRAMMAR_CHECK_QUESTIONS.length), /*#__PURE__*/React.createElement("p", {
    className: "text-xs sm:text-sm font-bold text-ink-muted"
  }, pick('Review any of the grammar tabs above and try again anytime.', 'Pregledajte neku od kartica gramatike gore i pokušajte ponovo.')), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: handleResetQuiz,
    className: "btn-3d btn-green text-white font-extrabold text-xs uppercase tracking-wide px-6 py-3 rounded-2xl"
  }, pick('Restart Quick Check', 'Počni proveru ponovo'))) : currentQ && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between text-xs font-bold uppercase tracking-wider text-ink-muted"
  }, /*#__PURE__*/React.createElement("span", null, pick('Question ', 'Pitanje '), quizIndex + 1, pick(' of ', ' od '), GRAMMAR_CHECK_QUESTIONS.length), /*#__PURE__*/React.createElement("span", null, pick('Score: ', 'Poeni: '), score)), /*#__PURE__*/React.createElement("h2", {
    className: "text-lg sm:text-xl font-bold text-ink"
  }, grammarText(currentQ, 'prompt')), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 gap-2.5"
  }, currentQ.options.map((opt, optIndex) => {
    const selected = pickedOption === opt;
    const rightOpt = revealed && opt === currentQ.answer;
    const wrongOpt = revealed && selected && opt !== currentQ.answer;
    const display = pick(opt, (currentQ.optionsSr || [])[optIndex] || opt);
    return /*#__PURE__*/React.createElement("button", {
      key: opt,
      type: "button",
      disabled: revealed,
      onClick: () => setPickedOption(opt),
      className: `btn-3d w-full text-left px-4 py-3 rounded-2xl border font-extrabold text-sm transition ${rightOpt ? 'bg-success-soft border-success text-ink' : wrongOpt ? 'bg-danger-soft border-danger text-ink' : selected ? 'bg-brand-soft border-brand text-ink' : 'bg-surface border-line hover:bg-surface-2 text-ink'}`
    }, display);
  })), revealed && /*#__PURE__*/React.createElement("div", {
    className: "bg-surface-2 border border-line rounded-2xl p-3.5 text-xs sm:text-sm font-bold text-ink"
  }, React.createElement(Icon, {
    name: 'bulb',
    size: 14,
    className: 'inline align-[-2px] mr-1'
  }), grammarText(currentQ, 'explanation')), /*#__PURE__*/React.createElement("div", {
    className: "flex justify-end"
  }, !revealed ? /*#__PURE__*/React.createElement("button", {
    type: "button",
    disabled: !pickedOption,
    onClick: handleCheckQuiz,
    className: "btn-3d btn-green disabled:opacity-40 text-white font-extrabold text-xs uppercase tracking-wide px-6 py-3 rounded-2xl"
  }, pick('Check Answer', 'Proveri odgovor')) : /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: handleNextQuiz,
    className: "btn-3d btn-blue text-white font-extrabold text-xs uppercase tracking-wide px-6 py-3 rounded-2xl"
  }, quizIndex + 1 < GRAMMAR_CHECK_QUESTIONS.length ? pick('Next Question', 'Sledeće pitanje') : pick('See Summary', 'Vidi rezultat'))))));
}
