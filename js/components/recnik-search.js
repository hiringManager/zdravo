/* ======================================================================
 * View: Rečnik (vocabulary search)
 * File: js/components/recnik-search.js
 * ====================================================================== */
function RecnikSearchView({
  entries,
  units,
  courseMode = 'sr',
  scriptMode,
  speech,
  onNotice
}) {
  const isEnCourse = courseMode === 'en';
  const [searchQuery, setSearchQuery] = useState('');
  const [unitFilter, setUnitFilter] = useState('all');
  const [levelFilter, setLevelFilter] = useState('all');
  const [posFilter, setPosFilter] = useState('all');
  const filteredEntries = useMemo(() => {
    const q = normalizeText(searchQuery, true);
    return entries.filter(item => {
      if (unitFilter !== 'all' && item.unitId !== unitFilter) return false;
      if (levelFilter !== 'all' && item.level !== levelFilter) return false;
      if (posFilter !== 'all' && item.pos !== posFilter) return false;
      if (!q) return true;
      const hayHead = normalizeText(item.headword, true);
      const hayCyr = normalizeText(item.headwordCyrillic, true);
      const hayMeaning = normalizeText(item.meaning, true);
      return hayHead.includes(q) || hayCyr.includes(q) || hayMeaning.includes(q);
    });
  }, [entries, searchQuery, unitFilter, levelFilter, posFilter]);
  const visibleEntries = useMemo(() => filteredEntries.slice(0, 120), [filteredEntries]);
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
  }, isEnCourse ? 'Re\u010Dnik \u2014 englesko-srpski re\u010Dnik fraza' : 'Dictionary \u2014 Vocabulary & Phrasebook'), /*#__PURE__*/React.createElement("p", {
    className: "text-sm font-bold text-ink-muted"
  }, isEnCourse ? `Pretražite ${entries.length}+ engleskih reči i fraza kroz svih ${units.length} jedinica` : `Search ${entries.length}+ Serbian words and phrases across all ${units.length} units`))), /*#__PURE__*/React.createElement("span", {
    className: "self-start sm:self-center px-3 py-1 rounded-2xl bg-brand-soft text-brand-ink text-xs font-bold"
  }, filteredEntries.length, pick(' matching', ' pronađeno'))), /*#__PURE__*/React.createElement("div", {
    className: "bg-surface rounded-3xl border border-line p-4 sm:p-5 space-y-3.5"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    htmlFor: "recnik-search-input",
    className: "block text-xs font-bold uppercase tracking-wider text-ink-muted mb-1.5"
  }, isEnCourse ? 'Search English, Serbian Latinica, or \u0106irilica (diacritics optional)' : 'Search Latinica, \u0106irilica, or English (diacritics optional)'), /*#__PURE__*/React.createElement("input", {
    id: "recnik-search-input",
    type: "text",
    value: searchQuery,
    onChange: e => setSearchQuery(e.target.value),
    placeholder: isEnCourse ? "Try 'hello', 'thank you', 'where is', 'kafa', or 'put'..." : "Try 'kafa', '\u043A\u0430\u0444\u0430', 'where is', 'hvala', or 'put'...",
    className: "w-full px-4 py-3 rounded-2xl border border-line focus:border-brand focus:outline-none font-bold text-sm text-ink"
  })), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 sm:grid-cols-3 gap-3"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    htmlFor: "recnik-unit-select",
    className: "block text-[11px] font-bold uppercase text-ink-muted mb-1"
  }, isEnCourse ? 'Jedinica' : 'Unit'), /*#__PURE__*/React.createElement("select", {
    id: "recnik-unit-select",
    value: unitFilter,
    onChange: e => setUnitFilter(e.target.value),
    className: "w-full px-3 py-2 rounded-xl border border-line text-xs font-extrabold text-ink"
  }, /*#__PURE__*/React.createElement("option", {
    value: "all"
  }, isEnCourse ? `Sve jedinice (${units.length})` : `All Units (${units.length})`), units.map((u, i) => /*#__PURE__*/React.createElement("option", {
    key: u.id,
    value: u.id
  }, isEnCourse ? `Jedinica ${i + 1}: ${u.title}` : `Unit ${i + 1}: ${u.title}`)))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    htmlFor: "recnik-level-select",
    className: "block text-[11px] font-bold uppercase text-ink-muted mb-1"
  }, pick('CEFR Level', 'CEFR nivo')), /*#__PURE__*/React.createElement("select", {
    id: "recnik-level-select",
    value: levelFilter,
    onChange: e => setLevelFilter(e.target.value),
    className: "w-full px-3 py-2 rounded-xl border border-line text-xs font-extrabold text-ink"
  }, /*#__PURE__*/React.createElement("option", {
    value: "all"
  }, pick('All Levels', 'Svi nivoi')), /*#__PURE__*/React.createElement("option", {
    value: "A1"
  }, pick('A1 Beginner', 'A1 Početnik')), /*#__PURE__*/React.createElement("option", {
    value: "A2"
  }, pick('A2 Elementary', 'A2 Osnovni')), /*#__PURE__*/React.createElement("option", {
    value: "B"
  }, pick('B1–B2 Intermediate', 'B1–B2 Srednji')), /*#__PURE__*/React.createElement("option", {
    value: "C"
  }, pick('C1–C2 Advanced', 'C1–C2 Napredni')))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    htmlFor: "recnik-pos-select",
    className: "block text-[11px] font-bold uppercase text-ink-muted mb-1"
  }, pick('Part of Speech', 'Vrsta reči')), /*#__PURE__*/React.createElement("select", {
    id: "recnik-pos-select",
    value: posFilter,
    onChange: e => setPosFilter(e.target.value),
    className: "w-full px-3 py-2 rounded-xl border border-line text-xs font-extrabold text-ink"
  }, /*#__PURE__*/React.createElement("option", {
    value: "all"
  }, pick('All Types', 'Sve vrste')), /*#__PURE__*/React.createElement("option", {
    value: "noun"
  }, pick('Nouns', 'Imenice')), /*#__PURE__*/React.createElement("option", {
    value: "verb"
  }, pick('Verbs', 'Glagoli')), /*#__PURE__*/React.createElement("option", {
    value: "adjective"
  }, pick('Adjectives', 'Pridevi')), /*#__PURE__*/React.createElement("option", {
    value: "phrase"
  }, pick('Phrases & Sentences', 'Fraze i rečenice')))))), visibleEntries.length === 0 ? /*#__PURE__*/React.createElement("div", {
    className: "bg-surface rounded-3xl border border-line p-8 text-center space-y-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-lg font-bold text-ink"
  }, pick('No matching entries found', 'Nema pronađenih unosa')), /*#__PURE__*/React.createElement("p", {
    className: "text-xs font-bold text-ink-muted"
  }, pick('Try clearing your search text or broadening the unit, level, or type filter.', 'Obrišite tekst pretrage ili proširite filter jedinice, nivoa ili vrste.'))) : /*#__PURE__*/React.createElement("div", {
    className: "space-y-3"
  }, filteredEntries.length > visibleEntries.length && /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-bold text-ink-muted px-1"
  }, pick('Showing first ', 'Prikazano prvih '), visibleEntries.length, pick(' of ', ' od '), filteredEntries.length, pick(' results — refine your search or filters to narrow down.', ' rezultata — precizirajte pretragu ili filtere.')), visibleEntries.map(item => /*#__PURE__*/React.createElement("div", {
    key: item.key,
    className: "bg-surface rounded-2xl border border-line hover:border-brand p-4 flex items-center justify-between gap-3 transition"
  }, /*#__PURE__*/React.createElement("div", {
    className: "space-y-1 min-w-0"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center gap-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-lg bg-surface-2 border border-line text-ink-muted"
  }, isEnCourse ? 'Jedinica ' : 'Unit ', item.unitNumber, " \u2022 ", item.level), /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-lg bg-brand-soft text-brand-ink"
  }, item.pos)), item.lang === 'en' ? /*#__PURE__*/React.createElement("span", {
    className: "block text-lg sm:text-xl font-extrabold text-ink",
    lang: "en"
  }, item.headword) : /*#__PURE__*/React.createElement(SerbianText, {
    latin: item.headword,
    cyrillic: item.headwordCyrillic,
    scriptMode: scriptMode,
    size: "md"
  }), /*#__PURE__*/React.createElement("div", {
    className: "text-xs sm:text-sm font-extrabold text-ink-muted",
    lang: item.lang === 'en' ? 'sr-Latn' : 'en'
  }, item.meaning)), /*#__PURE__*/React.createElement(SpeakButton, {
    text: item.lang === 'en' ? item.headword : item.headwordCyrillic || item.headword,
    speech: speech,
    lang: item.lang,
    compact: true,
    onNotice: onNotice
  })))));
}
