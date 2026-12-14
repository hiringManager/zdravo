/* ======================================================================
 * View: spaced-repetition flashcard deck
 * File: js/components/flashcards.js
 * ====================================================================== */
function SpacedFlashcardsView({
  completedLessonIds,
  activeMistakes,
  units,
  courseMode = 'sr',
  scriptMode,
  speech,
  onReviewFlashcard,
  onNotice
}) {
  const isEnCourse = courseMode === 'en';
  const [deckSource, setDeckSource] = useState('all');
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [reviewedCount, setReviewedCount] = useState(0);
  const deckCards = useMemo(() => {
    const mistakeMap = new Map((activeMistakes || []).map(m => [m.exerciseId, m]));
    const completedSet = new Set(completedLessonIds || []);
    const mistakeCards = [];
    const completedCards = [];
    const starterCards = [];
    units.forEach((u, uIdx) => {
      u.lessons.forEach(l => {
        const isDone = completedSet.has(l.id);
        l.exercises.forEach(ex => {
          if (ex.type === 'match-pairs') return;
          // In the Serbian course `srLatin`/`enText` are already the two sides.
          // Inverse exercises are mixed-type, but feedbackTarget/feedbackSource
          // always hold the English/Serbian pair.
          const front = (isEnCourse ? ex.feedbackTarget || ex.srLatin || '' : ex.srLatin || '').trim();
          const back = (isEnCourse ? ex.feedbackSource || ex.enText || ex.enAnswer || '' : ex.enText || ex.enAnswer || '').trim();
          if (!front || !back) return;
          const mRecord = mistakeMap.get(ex.id);
          const baseCard = {
            id: ex.id,
            courseMode: isEnCourse ? 'en' : 'sr',
            front,
            frontCyrillic: isEnCourse ? '' : ex.srCyrillic || latinToCyrillic(front),
            back,
            backCyrillic: isEnCourse ? ex.feedbackSourceCyr || latinToCyrillic(back) : '',
            // Explicit bilingual fields so a card rated pick('Again', 'Ponovo') becomes a
            // complete mistake record (Practice list + mistake drill).
            srLatin: isEnCourse ? back : front,
            srCyrillic: isEnCourse ? ex.feedbackSourceCyr || latinToCyrillic(back) : ex.srCyrillic || latinToCyrillic(front),
            enAnswer: isEnCourse ? front : back,
            speechText: isEnCourse ? front : ex.srCyrillic || front,
            speechLang: isEnCourse ? 'en' : 'sr',
            grammarTip: ex.grammarTip || '',
            unitLabel: `${isEnCourse ? 'Jedinica' : 'Unit'} ${uIdx + 1}: ${u.title}`,
            mistakeCount: mRecord ? mRecord.mistakeCount : 0
          };
          if (mRecord && mRecord.mistakeCount > 0) {
            mistakeCards.push(baseCard);
          } else if (isDone) {
            completedCards.push(baseCard);
          } else if (uIdx === 0 && starterCards.length < 10) {
            starterCards.push(baseCard);
          }
        });
      });
    });
    if (deckSource === 'mistakes') {
      return mistakeCards;
    }
    if (deckSource === 'completed') {
      return completedCards;
    }
    const combined = [...mistakeCards, ...completedCards];
    return combined.length > 0 ? combined : starterCards;
  }, [activeMistakes, completedLessonIds, units, deckSource, isEnCourse]);
  useEffect(() => {
    setCardIndex(0);
    setFlipped(false);
  }, [deckSource, deckCards.length]);
  const currentCard = deckCards.length > 0 ? deckCards[cardIndex % deckCards.length] : null;
  const handleRateCard = rating => {
    if (!currentCard) return;
    onReviewFlashcard(currentCard, rating);
    setReviewedCount(c => c + 1);
    setFlipped(false);
    setCardIndex(prev => (prev + 1) % Math.max(1, deckCards.length));
  };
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
  }, isEnCourse ? 'Kartice engleski \u2192 srpski' : 'SRS Flashcard Deck'), /*#__PURE__*/React.createElement("p", {
    className: "text-sm font-bold text-ink-muted"
  }, isEnCourse ? 'Prednja strana je na engleskom; okrenite karticu da vidite srpsko značenje.' : 'Flip cards and rate recall with Again, Good, or Easy intervals'))), /*#__PURE__*/React.createElement("span", {
    className: "self-start sm:self-center px-3 py-1 rounded-2xl bg-success-soft text-success-ink text-xs font-bold"
  }, pick('Reviewed: ', 'Pregledano: '), reviewedCount)), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap gap-2"
  }, [{
    id: 'all',
    label: pick('All Study Cards', 'Sve kartice')
  }, {
    id: 'mistakes',
    label: pick(`Queued Mistakes (${activeMistakes.length})`, `Greške na čekanju (${activeMistakes.length})`)
  }, {
    id: 'completed',
    label: pick('Completed Lessons', 'Završene lekcije')
  }].map(tab => /*#__PURE__*/React.createElement("button", {
    key: tab.id,
    type: "button",
    onClick: () => setDeckSource(tab.id),
    className: `btn-3d px-4 py-2 rounded-2xl border text-xs font-bold transition ${deckSource === tab.id ? 'bg-brand-strong border-brand-strong text-white' : 'bg-surface border-line text-ink-muted hover:bg-surface-2'}`
  }, tab.label))), !currentCard ? /*#__PURE__*/React.createElement("div", {
    className: "bg-surface rounded-3xl border border-line p-8 text-center space-y-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-lg font-bold text-ink"
  }, pick('No cards in this filter yet', 'Još nema kartica u ovom filteru')), /*#__PURE__*/React.createElement("p", {
    className: "text-xs font-bold text-ink-muted"
  }, pick('Complete a lesson on the Learn path or miss an item in practice to populate this deck.', 'Završite lekciju na putu učenja ili promašite stavku u vežbi da popunite špil.'))) : /*#__PURE__*/React.createElement("div", {
    className: "bg-surface rounded-3xl border border-line p-5 sm:p-7 space-y-5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between text-xs font-bold uppercase tracking-wider text-ink-muted"
  }, /*#__PURE__*/React.createElement("span", null, currentCard.unitLabel), /*#__PURE__*/React.createElement("span", null, pick('Card ', 'Kartica '), cardIndex % deckCards.length + 1, " / ", deckCards.length, currentCard.mistakeCount > 0 ? pick(` • Missed ×${currentCard.mistakeCount}`, ` • Promašeno ×${currentCard.mistakeCount}`) : '')), /*#__PURE__*/React.createElement("div", {
    className: "bg-canvas border border-line rounded-3xl p-6 sm:p-8 min-h-[210px] flex flex-col items-center justify-center text-center space-y-4"
  }, isEnCourse ? /*#__PURE__*/React.createElement("span", {
    className: "text-2xl sm:text-3xl font-bold text-ink",
    lang: "en"
  }, currentCard.front) : /*#__PURE__*/React.createElement(SerbianText, {
    latin: currentCard.front,
    cyrillic: currentCard.frontCyrillic,
    scriptMode: scriptMode,
    size: "lg"
  }), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2"
  }, /*#__PURE__*/React.createElement(SpeakButton, {
    text: currentCard.speechText,
    speech: speech,
    lang: currentCard.speechLang,
    label: pick('Listen', 'Slušaj'),
    onNotice: onNotice
  }), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setFlipped(f => !f),
    className: "btn-3d btn-neutral px-4 py-2 rounded-2xl text-xs font-bold uppercase tracking-wide text-ink"
  }, flipped ? pick('Hide Meaning', 'Sakrij značenje') : pick('Flip Card', 'Okreni karticu'))), flipped && /*#__PURE__*/React.createElement("div", {
    className: "pt-3 border-t border-line w-full space-y-1.5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-xl sm:text-2xl font-bold text-brand-ink",
    lang: isEnCourse ? 'sr-Latn' : 'en'
  }, currentCard.back), isEnCourse && currentCard.backCyrillic && /*#__PURE__*/React.createElement("div", {
    className: "text-sm font-bold text-ink-muted",
    lang: "sr-Cyrl"
  }, currentCard.backCyrillic), currentCard.grammarTip && /*#__PURE__*/React.createElement("p", {
    className: "text-xs font-bold text-ink-muted"
  }, currentCard.grammarTip))), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-3 gap-3"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => handleRateCard('again'),
    className: "btn-3d btn-red text-white py-3 px-3 rounded-2xl text-xs font-bold uppercase tracking-wide flex flex-col items-center"
  }, /*#__PURE__*/React.createElement("span", null, pick('Again', 'Ponovo')), /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] opacity-90 font-bold mt-0.5"
  }, pick('Keep reviewing', 'Nastavi da vežbaš'))), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => handleRateCard('good'),
    className: "btn-3d btn-blue text-white py-3 px-3 rounded-2xl text-xs font-bold uppercase tracking-wide flex flex-col items-center"
  }, /*#__PURE__*/React.createElement("span", null, pick('Good', 'Dobro')), /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] opacity-90 font-bold mt-0.5"
  }, pick('Learned', 'Naučeno'))), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => handleRateCard('easy'),
    className: "btn-3d btn-green text-white py-3 px-3 rounded-2xl text-xs font-bold uppercase tracking-wide flex flex-col items-center"
  }, /*#__PURE__*/React.createElement("span", null, pick('Easy', 'Lako')), /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] opacity-90 font-bold mt-0.5"
  }, pick('Mastered', 'Savladano'))))));
}
