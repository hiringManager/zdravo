/* ======================================================================
 * View: practice-to-earn-hearts modal
 * File: js/components/heart-recovery-modal.js
 * ====================================================================== */
function buildRecoveryQuestions(focusPool, fullPool, count) {
  const wc = t => (t || '').split(/\s+/).filter(Boolean).length;
  const seen = new Set();
  const picks = [];
  for (const e of shuffleArray(focusPool)) {
    const k = (e.srLatin || '').toLowerCase();
    if (!k || !e.enAnswer || seen.has(k)) continue;
    seen.add(k);
    picks.push(e);
    if (picks.length >= count) break;
  }
  return picks.map((item, i) => {
    const mode = i % 2 === 0 ? 'sr-en' : 'en-sr';
    const field = mode === 'sr-en' ? 'enAnswer' : 'srLatin';
    const correct = item[field];
    const taken = new Set([correct.toLowerCase()]);
    const ranked = fullPool.filter(c => c.id !== item.id && c.srLatin !== item.srLatin && c[field]).map(c => ({
      c,
      s: (c.unitId === item.unitId ? 0 : 2) + (c.level === item.level ? 0 : 1.5) + Math.abs(wc(c.srLatin) - wc(item.srLatin)) * 1.5 + Math.abs(c[field].length - correct.length) / 8 + Math.random() * 1.5
    })).sort((a, b) => a.s - b.s);
    const wrong = [];
    for (const {
      c
    } of ranked) {
      const k = c[field].toLowerCase();
      if (taken.has(k)) continue;
      taken.add(k);
      wrong.push(c[field]);
      if (wrong.length >= 3) break;
    }
    return {
      item,
      mode,
      correct,
      options: shuffleArray([correct, ...wrong])
    };
  });
}
function HeartRecoveryModal({
  reviewPool,
  focusPool,
  hearts,
  maxHearts,
  unlockedAll,
  scriptMode,
  speech,
  onEarnHeart,
  onClose
}) {
  const [round, setRound] = useState(0);
  const questions = useMemo(() => buildRecoveryQuestions(focusPool && focusPool.length >= 3 ? focusPool : reviewPool, reviewPool, 3), [round, focusPool, reviewPool]);
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [status, setStatus] = useState(null);
  const [solvedCount, setSolvedCount] = useState(0);
  const [done, setDone] = useState(false);
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const restoreFocusRef = useRef(null);
  useEffect(() => {
    restoreFocusRef.current = document.activeElement;
    if (closeButtonRef.current) closeButtonRef.current.focus();
    return () => {
      const previous = restoreFocusRef.current;
      if (previous && typeof previous.focus === 'function') previous.focus();
    };
  }, []);
  const current = questions[idx];
  const full = unlockedAll || hearts >= maxHearts;
  const room = Math.max(0, maxHearts - hearts);
  const handleCheck = () => {
    if (!selected || status) return;
    if (selected === current.correct) {
      setStatus('correct');
      setSolvedCount(c => c + 1);
    } else {
      setStatus('wrong');
    }
  };
  const handleNext = () => {
    if (idx + 1 < questions.length) {
      setIdx(i => i + 1);
      setSelected(null);
      setStatus(null);
    } else {
      setDone(true);
    }
  };
  const retry = () => {
    setRound(r => r + 1);
    setIdx(0);
    setSelected(null);
    setStatus(null);
    setSolvedCount(0);
    setDone(false);
  };

  // Hotkeys: 1-4 pick, Enter check/next, Escape closes
  useEffect(() => {
    const onKeyDown = e => {
      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
        if (focusable.length > 0) {
          const first = focusable[0];
          const last = focusable[focusable.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
        return;
      }
      if (shouldIgnoreHotkey(e)) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (full || done) return;
      if (e.key === 'Enter') {
        e.preventDefault();
        if (status) handleNext();else handleCheck();
        return;
      }
      const idx = getNumberHotkeyIndex(e);
      if (!status && current && idx >= 0 && current.options[idx]) {
        e.preventDefault();
        setSelected(current.options[idx]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [full, done, status, current, onClose, selected]);
  const label = (opt, mode) => mode === 'en-sr' ? /*#__PURE__*/React.createElement(SerbianText, {
    latin: opt,
    cyrillic: latinToCyrillic(opt),
    scriptMode: scriptMode,
    size: "sm"
  }) : opt;
  return /*#__PURE__*/React.createElement("div", {
    className: "fixed inset-0 z-50 overflow-y-auto bg-ink/60 backdrop-blur-sm flex items-start sm:items-center justify-center p-4",
    role: "dialog",
    "aria-modal": "true",
    "aria-labelledby": "heart-recovery-title",
    onClick: e => {
      if (e.target === e.currentTarget) onClose();
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-surface w-full max-w-lg rounded-3xl border border-line shadow-2xl overflow-hidden",
    ref: dialogRef
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-danger text-white px-6 py-4 flex items-center justify-between border-b border-danger-ink"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2.5"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-2xl",
    "aria-hidden": "true"
  }, React.createElement(Icon, {
    name: 'heart',
    size: 20,
    strokeWidth: 2
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    id: "heart-recovery-title",
    className: "text-lg font-bold"
  }, "Practice to Earn Hearts"), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-white/80 font-bold"
  }, "Each correct answer earns one heart (also +1 every 20 min)"))), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onClose,
    ref: closeButtonRef,
    "aria-label": "Close heart recovery",
    className: "text-white/90 hover:text-white font-bold px-2.5 py-1 rounded-xl bg-danger-ink"
  }, React.createElement(Icon, {
    name: 'x',
    size: 18
  }))), full ? /*#__PURE__*/React.createElement("div", {
    className: "p-6 text-center space-y-4"
  }, /*#__PURE__*/React.createElement("p", {
    className: "text-ink font-bold"
  }, "Your hearts are already full. Keep learning!"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onClose,
    className: "btn-3d btn-green text-white font-extrabold text-xs uppercase tracking-wide px-6 py-3 rounded-2xl"
  }, "Back to Zdravo")) : done ? /*#__PURE__*/React.createElement("div", {
    className: "p-6 text-center space-y-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-xl font-bold text-ink"
  }, solvedCount, " / ", questions.length, " correct"), /*#__PURE__*/React.createElement("p", {
    className: "text-ink font-bold"
  }, solvedCount > 0 ? `You earned ${Math.min(solvedCount, room)} heart${Math.min(solvedCount, room) > 1 ? 's' : ''}!` : 'No hearts earned this time. Try a fresh set!'), solvedCount > 0 ? /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => onEarnHeart(Math.min(solvedCount, room)),
    className: "btn-3d btn-green text-white font-extrabold text-xs uppercase tracking-wide px-6 py-3 rounded-2xl"
  }, "Claim Hearts") : /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: retry,
    className: "btn-3d btn-blue text-white font-extrabold text-xs uppercase tracking-wide px-6 py-3 rounded-2xl"
  }, "Try Again")) : current ? /*#__PURE__*/React.createElement("div", {
    className: "p-6 space-y-5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between text-xs font-bold uppercase tracking-wider text-ink-muted"
  }, /*#__PURE__*/React.createElement("span", null, "Review ", idx + 1, " of ", questions.length), /*#__PURE__*/React.createElement("span", null, "Correct: ", solvedCount)), current.mode === 'sr-en' ? /*#__PURE__*/React.createElement("div", {
    className: "bg-surface-2 border border-line rounded-2xl p-4 flex items-center justify-between gap-3"
  }, /*#__PURE__*/React.createElement(SerbianText, {
    latin: current.item.srLatin,
    cyrillic: current.item.srCyrillic,
    scriptMode: scriptMode,
    size: "md"
  }), /*#__PURE__*/React.createElement(SpeakButton, {
    text: current.item.srCyrillic || current.item.srLatin,
    speech: speech,
    compact: true
  })) : /*#__PURE__*/React.createElement("div", {
    className: "bg-brand-soft/70 border border-brand/30 rounded-2xl p-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-[11px] font-bold uppercase tracking-wider text-brand-ink mb-1"
  }, "Translate to Serbian"), /*#__PURE__*/React.createElement("div", {
    className: "text-xl font-bold text-ink"
  }, current.item.enAnswer)), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 gap-2.5"
  }, current.options.map(opt => {
    const isPicked = selected === opt;
    const isRight = status && opt === current.correct;
    const isWrongPick = status === 'wrong' && isPicked;
    return /*#__PURE__*/React.createElement("button", {
      key: opt,
      type: "button",
      disabled: Boolean(status),
      onClick: () => setSelected(opt),
      className: `btn-3d w-full text-left px-4 py-3 rounded-2xl border font-bold transition ${isRight ? 'bg-success-soft border-success text-ink' : isWrongPick ? 'bg-danger-soft border-danger text-ink' : isPicked ? 'bg-brand-soft border-brand text-ink' : 'bg-surface border-line hover:bg-surface-2 text-ink'}`
    }, label(opt, current.mode));
  })), status && /*#__PURE__*/React.createElement("div", {
    className: `p-3.5 rounded-2xl text-sm font-bold ${status === 'correct' ? 'bg-success-soft' : 'bg-danger-soft'} text-ink`,
    role: "status",
    "aria-live": "polite"
  }, status === 'correct' ? 'Correct! That earns a heart.' : `Answer: ${current.item.enAnswer} (${current.item.srLatin} / ${current.item.srCyrillic})`), /*#__PURE__*/React.createElement("div", {
    className: "flex justify-end gap-3 pt-2"
  }, !status ? /*#__PURE__*/React.createElement("button", {
    type: "button",
    disabled: !selected,
    onClick: handleCheck,
    className: "btn-3d btn-green disabled:opacity-40 text-white font-extrabold text-xs uppercase tracking-wide px-6 py-3 rounded-2xl"
  }, "Check") : /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: handleNext,
    className: "btn-3d btn-blue text-white font-extrabold text-xs uppercase tracking-wide px-6 py-3 rounded-2xl"
  }, idx + 1 < questions.length ? 'Continue' : 'See Result'))) : /*#__PURE__*/React.createElement("div", {
    className: "p-6 text-center space-y-4"
  }, /*#__PURE__*/React.createElement("p", {
    className: "text-ink font-bold"
  }, "Not enough practice material yet. Finish a lesson first!"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onClose,
    className: "btn-3d btn-blue text-white font-extrabold text-xs uppercase tracking-wide px-6 py-3 rounded-2xl"
  }, "Close"))));
}
