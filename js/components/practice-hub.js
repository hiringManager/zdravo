/* ======================================================================
 * View: practice hub, mistake drills and custom exercises
 * File: js/components/practice-hub.js
 * ====================================================================== */
function PracticeHubTab({
  activeMistakes,
  customExercises,
  scriptMode,
  onStartMistakeDrill,
  onStartCustomDrill,
  onAddCustomExercise,
  onDeleteCustomExercise
}) {
  const [newLatin, setNewLatin] = useState('');
  const [newEnglish, setNewEnglish] = useState('');
  const [newTip, setNewTip] = useState('');
  const [formError, setFormError] = useState('');
  const previewCyrillic = useMemo(() => latinToCyrillic(newLatin.trim()), [newLatin]);
  const handleCreateCustom = e => {
    e.preventDefault();
    const lat = newLatin.trim();
    const en = newEnglish.trim();
    if (!lat || !en) {
      setFormError(pick('Please enter both a Serbian phrase and its English meaning.', 'Unesite i srpsku frazu i njeno englesko značenje.'));
      return;
    }
    setFormError('');
    onAddCustomExercise({
      srLatin: lat,
      srCyrillic: latinToCyrillic(lat),
      enAnswer: en,
      grammarTip: newTip.trim() || `Custom Zdravo card: "${lat}" (${latinToCyrillic(lat)}) = "${en}".`
    });
    setNewLatin('');
    setNewEnglish('');
    setNewTip('');
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "space-y-6"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-surface rounded-3xl border border-line p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "space-y-1"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "font-display text-xl font-bold text-ink"
  }, pick('Practice Weak Spots', 'Vežbajte slabe tačke')), /*#__PURE__*/React.createElement("span", {
    className: "px-2.5 py-0.5 rounded-full text-xs font-bold bg-accent-soft text-accent-ink"
  }, activeMistakes.length, pick(' queued', ' na čekanju'))), /*#__PURE__*/React.createElement("p", {
    className: "text-xs sm:text-sm font-bold text-ink-muted"
  }, pick('Missed exercises appear here so you can master them and earn +15 XP.', 'Promašene vežbe se pojavljuju ovde da ih savladate i zaradite +15 XP.'))), /*#__PURE__*/React.createElement("button", {
    type: "button",
    disabled: activeMistakes.length === 0,
    onClick: onStartMistakeDrill,
    className: "btn-3d btn-amber inline-flex items-center gap-1.5 disabled:opacity-40 text-ink font-extrabold text-xs uppercase tracking-wider px-5 py-3 rounded-2xl shrink-0"
  }, React.createElement(Icon, {
    name: 'target',
    size: 15
  }), pick(' Drill Mistakes (', ' Vežba grešaka ('), activeMistakes.length, ")")), activeMistakes.length > 0 && /*#__PURE__*/React.createElement("div", {
    className: "bg-surface rounded-3xl border border-line divide-y divide-line overflow-hidden"
  }, activeMistakes.slice(0, 8).map(m => /*#__PURE__*/React.createElement("div", {
    key: m.exerciseId,
    className: "p-4 flex items-center justify-between gap-3"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(SerbianText, {
    latin: m.srLatin,
    cyrillic: m.srCyrillic,
    scriptMode: scriptMode,
    size: "sm"
  }), /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-bold text-ink-muted mt-0.5"
  }, m.enAnswer)), /*#__PURE__*/React.createElement("span", {
    className: "px-2.5 py-1 rounded-xl bg-danger-soft border border-danger/30 text-danger-ink text-xs font-bold"
  }, pick('Missed ×', 'Promašeno ×'), m.mistakeCount)))), /*#__PURE__*/React.createElement("div", {
    className: "bg-surface rounded-3xl border border-line p-5 sm:p-6 space-y-5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    className: "font-display text-xl font-bold text-ink"
  }, pick('Custom Phrase Deck', 'Špil sopstvenih fraza')), /*#__PURE__*/React.createElement("p", {
    className: "text-xs sm:text-sm font-bold text-ink-muted"
  }, pick('Add your own Serbian phrases — Ćirilica is generated automatically.', 'Dodajte svoje srpske fraze — Ćirilica se pravi automatski.'))), customExercises.length > 0 && /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onStartCustomDrill,
    className: "btn-3d btn-blue text-white font-extrabold text-xs uppercase tracking-wider px-5 py-3 rounded-2xl shrink-0"
  }, pick('▶ Practice Custom (', '▶ Vežbaj sopstveno ('), customExercises.length, ")")), /*#__PURE__*/React.createElement("form", {
    onSubmit: handleCreateCustom,
    className: "grid grid-cols-1 sm:grid-cols-2 gap-3"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    htmlFor: "custom-sr-input",
    className: "block text-xs font-bold uppercase text-ink-muted mb-1"
  }, pick('Serbian (Latinica)', 'Srpski (latinica)')), /*#__PURE__*/React.createElement("input", {
    id: "custom-sr-input",
    type: "text",
    value: newLatin,
    onChange: e => setNewLatin(e.target.value),
    placeholder: "e.g., Vidimo se sutra",
    className: "w-full px-3.5 py-2.5 rounded-2xl border border-line focus:border-brand focus:outline-none text-sm font-bold"
  }), previewCyrillic && /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-bold text-brand-ink mt-1"
  }, "\u0106irilica: ", previewCyrillic)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    htmlFor: "custom-en-input",
    className: "block text-xs font-bold uppercase text-ink-muted mb-1"
  }, pick('English Meaning', 'Englesko značenje')), /*#__PURE__*/React.createElement("input", {
    id: "custom-en-input",
    type: "text",
    value: newEnglish,
    onChange: e => setNewEnglish(e.target.value),
    placeholder: "e.g., See you tomorrow",
    className: "w-full px-3.5 py-2.5 rounded-2xl border border-line focus:border-brand focus:outline-none text-sm font-bold"
  })), /*#__PURE__*/React.createElement("div", {
    className: "sm:col-span-2"
  }, /*#__PURE__*/React.createElement("label", {
    htmlFor: "custom-tip-input",
    className: "block text-xs font-bold uppercase text-ink-muted mb-1"
  }, pick('Optional Grammar / Context Note', 'Opciona napomena o gramatici ili kontekstu')), /*#__PURE__*/React.createElement("input", {
    id: "custom-tip-input",
    type: "text",
    value: newTip,
    onChange: e => setNewTip(e.target.value),
    placeholder: "e.g., Vidimo se literally means 'we see each other'",
    className: "w-full px-3.5 py-2.5 rounded-2xl border border-line focus:border-brand focus:outline-none text-sm font-bold"
  })), formError && /*#__PURE__*/React.createElement("p", {
    className: "sm:col-span-2 text-xs font-extrabold text-danger-ink"
  }, formError), /*#__PURE__*/React.createElement("div", {
    className: "sm:col-span-2 flex justify-end"
  }, /*#__PURE__*/React.createElement("button", {
    type: "submit",
    className: "btn-3d btn-green text-white font-extrabold text-xs uppercase tracking-wider px-5 py-3 rounded-2xl"
  }, pick('+ Add Custom Card', '+ Dodaj karticu')))), customExercises.length > 0 && /*#__PURE__*/React.createElement("div", {
    className: "divide-y divide-line border-t border-line pt-2"
  }, customExercises.map(item => /*#__PURE__*/React.createElement("div", {
    key: item.id,
    className: "py-3 flex items-center justify-between gap-3"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(SerbianText, {
    latin: item.srLatin,
    cyrillic: item.srCyrillic,
    scriptMode: scriptMode,
    size: "sm"
  }), /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-bold text-ink-muted"
  }, item.enAnswer)), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => onDeleteCustomExercise(item.id),
    className: "text-xs font-extrabold text-ink-muted hover:text-danger-ink px-2.5 py-1 rounded-xl hover:bg-danger-soft"
  }, pick('Remove', 'Ukloni')))))));
}
