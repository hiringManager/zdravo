/* ======================================================================
 * View: verb and case reference tables
 * File: js/components/verb-case-tables.js
 * ====================================================================== */
function VerbCaseTablesView({
  scriptMode,
  speech,
  onNotice
}) {
  const [subView, setSubView] = useState('verbs');
  const [selectedVerbId, setSelectedVerbId] = useState(HIGH_FREQ_VERBS[0].id);
  const selectedVerb = useMemo(() => HIGH_FREQ_VERBS.find(v => v.id === selectedVerbId) || HIGH_FREQ_VERBS[0], [selectedVerbId]);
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
  }, pick('Verb Conjugation & Case Tables', 'Glagolske promene i padežne tabele')), /*#__PURE__*/React.createElement("p", {
    className: "text-sm font-bold text-ink-muted"
  }, pick('Full paradigms for core Serbian verbs and singular/plural noun case endings', 'Puni obrasci glavnih srpskih glagola i padežni nastavci imenica u jednini i množini')))), /*#__PURE__*/React.createElement("div", {
    className: "flex rounded-2xl bg-surface-2 p-1 border border-line self-start"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setSubView('verbs'),
    className: `px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${subView === 'verbs' ? 'bg-surface text-brand-ink shadow-sm' : 'text-ink-muted hover:text-ink'}`
  }, pick('Verb Conjugations', 'Glagolske promene')), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setSubView('cases'),
    className: `px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${subView === 'cases' ? 'bg-surface text-brand-ink shadow-sm' : 'text-ink-muted hover:text-ink'}`
  }, pick('7-Case Declension', 'Deklinacija 7 padeža')))), subView === 'verbs' ? /*#__PURE__*/React.createElement("div", {
    className: "space-y-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap gap-2"
  }, HIGH_FREQ_VERBS.map(v => {
    const active = v.id === selectedVerb.id;
    return /*#__PURE__*/React.createElement("button", {
      key: v.id,
      type: "button",
      onClick: () => setSelectedVerbId(v.id),
      className: `btn-3d px-4 py-2 rounded-2xl border text-xs font-bold transition ${active ? 'bg-brand-strong border-brand-strong text-white' : 'bg-surface border-line text-ink hover:bg-surface-2'}`
    }, scriptMode === 'cyrillic' ? latinToCyrillic(v.infinitive) : v.infinitive, " (", pick(v.meaning, v.meaningSr), ")");
  })), /*#__PURE__*/React.createElement("div", {
    className: "bg-surface rounded-3xl border border-line p-5 sm:p-6 space-y-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center justify-between gap-3 border-b border-line pb-3"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(SerbianText, {
    latin: `${selectedVerb.infinitive} — ${pick(selectedVerb.meaning, selectedVerb.meaningSr)}`,
    cyrillic: `${latinToCyrillic(selectedVerb.infinitive)} — ${pick(selectedVerb.meaning, selectedVerb.meaningSr)}`,
    scriptMode: scriptMode,
    size: "md"
  }), /*#__PURE__*/React.createElement("p", {
    className: "text-xs font-bold text-ink-muted mt-1"
  }, pick(selectedVerb.note, selectedVerb.noteSr))), /*#__PURE__*/React.createElement(SpeakButton, {
    text: latinToCyrillic(selectedVerb.infinitive),
    speech: speech,
    label: pick('Pronounce', 'Izgovori'),
    onNotice: onNotice
  })), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 md:grid-cols-3 gap-4"
  }, [{
    heading: 'Prezent (Present)',
    rows: selectedVerb.present,
    tone: 'bg-brand-soft border-brand/30 text-brand-ink'
  }, {
    heading: 'Perfekat (Past)',
    rows: selectedVerb.past,
    tone: 'bg-success-soft border-success/30 text-success-ink'
  }, {
    heading: 'Futur I (Future)',
    rows: selectedVerb.future,
    tone: 'bg-accent-soft border-accent/30 text-accent-ink'
  }].map(col => /*#__PURE__*/React.createElement("div", {
    key: col.heading,
    className: "rounded-2xl border border-line overflow-hidden"
  }, /*#__PURE__*/React.createElement("div", {
    className: `px-3.5 py-2 text-xs font-bold uppercase tracking-wider border-b ${col.tone}`
  }, col.heading), /*#__PURE__*/React.createElement("div", {
    className: "divide-y divide-line"
  }, col.rows.map(([pronoun, form]) => /*#__PURE__*/React.createElement("div", {
    key: pronoun,
    className: "px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-extrabold text-ink-muted"
  }, scriptMode === 'cyrillic' ? latinToCyrillic(pronoun) : pronoun), /*#__PURE__*/React.createElement("span", {
    className: "font-bold text-ink text-right"
  }, scriptMode === 'cyrillic' ? latinToCyrillic(form) : scriptMode === 'both' ? `${form} (${latinToCyrillic(form)})` : form))))))))) : /*#__PURE__*/React.createElement("div", {
    className: "bg-surface rounded-3xl border border-line p-5 sm:p-6 space-y-4"
  }, /*#__PURE__*/React.createElement("p", {
    className: "text-xs sm:text-sm font-bold text-ink-muted"
  }, "Compare how masculine (", /*#__PURE__*/React.createElement("span", {
    className: "font-bold"
  }, "grad"), " / ", /*#__PURE__*/React.createElement("span", {
    className: "font-bold"
  }, "student"), "), feminine (", /*#__PURE__*/React.createElement("span", {
    className: "font-bold"
  }, "kafa"), " / ", /*#__PURE__*/React.createElement("span", {
    className: "font-bold"
  }, "knjiga"), "), and neuter (", /*#__PURE__*/React.createElement("span", {
    className: "font-bold"
  }, "jutro"), " / ", /*#__PURE__*/React.createElement("span", {
    className: "font-bold"
  }, "more"), ") nouns inflect across all 7 Serbian cases in singular and plural."), /*#__PURE__*/React.createElement("div", {
    className: "overflow-x-auto rounded-2xl border border-line"
  }, /*#__PURE__*/React.createElement("table", {
    className: "w-full text-left border-collapse text-xs"
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", {
    className: "bg-surface-2 border-b border-line text-ink-muted font-bold uppercase"
  }, /*#__PURE__*/React.createElement("th", {
    className: "p-3"
  }, pick('Case', 'Padež')), /*#__PURE__*/React.createElement("th", {
    className: "p-3"
  }, pick('Masc. Sg.', 'Muš. jd.')), /*#__PURE__*/React.createElement("th", {
    className: "p-3"
  }, pick('Fem. Sg.', 'Žen. jd.')), /*#__PURE__*/React.createElement("th", {
    className: "p-3"
  }, pick('Neut. Sg.', 'Sr. jd.')), /*#__PURE__*/React.createElement("th", {
    className: "p-3"
  }, pick('Masc. Pl.', 'Muš. mn.')), /*#__PURE__*/React.createElement("th", {
    className: "p-3"
  }, pick('Fem. Pl.', 'Žen. mn.')), /*#__PURE__*/React.createElement("th", {
    className: "p-3"
  }, pick('Neut. Pl.', 'Sr. mn.')))), /*#__PURE__*/React.createElement("tbody", {
    className: "divide-y divide-line font-extrabold text-ink"
  }, CASE_DECLENSION_TABLE.map(row => {
    const fmt = val => scriptMode === 'cyrillic' ? latinToCyrillic(val) : val;
    return /*#__PURE__*/React.createElement("tr", {
      key: row.caseLabel,
      className: "hover:bg-canvas"
    }, /*#__PURE__*/React.createElement("td", {
      className: "p-3 font-bold text-brand-ink whitespace-nowrap"
    }, row.caseLabel), /*#__PURE__*/React.createElement("td", {
      className: "p-3 whitespace-nowrap"
    }, fmt(row.mascSg)), /*#__PURE__*/React.createElement("td", {
      className: "p-3 whitespace-nowrap"
    }, fmt(row.femSg)), /*#__PURE__*/React.createElement("td", {
      className: "p-3 whitespace-nowrap"
    }, fmt(row.neutSg)), /*#__PURE__*/React.createElement("td", {
      className: "p-3 whitespace-nowrap"
    }, fmt(row.mascPl)), /*#__PURE__*/React.createElement("td", {
      className: "p-3 whitespace-nowrap"
    }, fmt(row.femPl)), /*#__PURE__*/React.createElement("td", {
      className: "p-3 whitespace-nowrap"
    }, fmt(row.neutPl)));
  }))))));
}
