/* ======================================================================
 * View: Stories & Kafana roleplay
 * File: js/components/stories-roleplay.js
 * ====================================================================== */
// Scenario metadata carries Serbian variants (titleSr/settingSr/summarySr).
const scenarioText = (scenario, field) => pick(scenario[field], scenario[field + 'Sr'] || scenario[field]);
// Speaker labels are like "Konobarica (Waitress)"; drop the English gloss in Serbian UI.
const speakerLabel = name => pick(name, String(name || '').replace(/\s*\([^)]*\)/g, '').trim());
function StoriesRoleplayView({
  scriptMode,
  speech,
  completedScenarioIds,
  discoveredEndings = {},
  onCompleteScenario,
  onDiscoverEnding,
  onNotice
}) {
  const [selectedId, setSelectedId] = useState(ROLEPLAY_SCENARIOS[0].id);
  const [turnIdx, setTurnIdx] = useState(0);
  const [history, setHistory] = useState([]); // { speaker, lat, en, isUser, feedback? }
  const [lastFeedback, setLastFeedback] = useState(null);
  const [completedNow, setCompletedNow] = useState(false);
  const [ending, setEnding] = useState(null);
  const wasDoneAtStartRef = useRef(false);
  const speechTimerRef = useRef(null);
  useEffect(() => () => {
    if (speechTimerRef.current) clearTimeout(speechTimerRef.current);
  }, []);
  const scenario = useMemo(() => ROLEPLAY_SCENARIOS.find(s => s.id === selectedId) || ROLEPLAY_SCENARIOS[0], [selectedId]);
  const resolveTurnIndex = ref => {
    if (typeof ref === 'number') return ref;
    return scenario.turns.findIndex(t => t.id === ref);
  };
  const totalEndings = useMemo(() => ROLEPLAY_SCENARIOS.reduce((sum, s) => sum + ((s.turns || []).filter(t => t.ending).length || 1), 0), []);
  const foundEndings = useMemo(() => Object.values(discoveredEndings || {}).reduce((sum, arr) => sum + (Array.isArray(arr) ? arr.length : 0), 0), [discoveredEndings]);
  const startScenario = id => {
    if (speechTimerRef.current) clearTimeout(speechTimerRef.current);
    const chosen = ROLEPLAY_SCENARIOS.find(s => s.id === id) || ROLEPLAY_SCENARIOS[0];
    setSelectedId(chosen.id);
    setTurnIdx(0);
    setHistory(chosen.turns[0] ? [{
      speaker: chosen.turns[0].speaker,
      lat: chosen.turns[0].lineLat,
      en: chosen.turns[0].lineEn,
      isUser: false
    }] : []);
    setLastFeedback(null);
    setCompletedNow(false);
    setEnding(null);
  };
  useEffect(() => {
    if (history.length === 0 && scenario.turns[0]) {
      setHistory([{
        speaker: scenario.turns[0].speaker,
        lat: scenario.turns[0].lineLat,
        en: scenario.turns[0].lineEn,
        isUser: false
      }]);
    }
  }, [history.length, scenario]);
  const currentTurn = scenario.turns[turnIdx] || null;
  const isFinished = turnIdx >= scenario.turns.length || completedNow || !currentTurn || !currentTurn.choices || currentTurn.choices.length === 0;
  const handleChooseReply = choice => {
    if (!currentTurn || isFinished) return;
    const nextEntries = [{
      speaker: 'Ti (You)',
      lat: choice.lat,
      en: choice.en,
      isUser: true,
      feedback: choice.feedback
    }];
    const nextTurnIdx = choice.next != null ? resolveTurnIndex(choice.next) : turnIdx + 1;
    const nextTurn = nextTurnIdx >= 0 && nextTurnIdx < scenario.turns.length ? scenario.turns[nextTurnIdx] : null;
    const willFinish = !nextTurn || !nextTurn.choices || nextTurn.choices.length === 0;
    if (nextTurn) {
      nextEntries.push({
        speaker: nextTurn.speaker,
        lat: nextTurn.lineLat,
        en: nextTurn.lineEn,
        isUser: false
      });
    } else if (choice.replyLat) {
      nextEntries.push({
        speaker: currentTurn.speaker,
        lat: choice.replyLat,
        en: choice.replyEn || '',
        isUser: false
      });
    }
    const followUpLine = nextTurn ? nextTurn.lineLat : choice.replyLat || '';
    speech.speak(latinToCyrillic(choice.lat), {
      slow: false,
      onEnd: () => {
        if (followUpLine) {
          if (speechTimerRef.current) clearTimeout(speechTimerRef.current);
          speechTimerRef.current = setTimeout(() => {
            speech.speak(latinToCyrillic(followUpLine), {
              slow: false
            });
          }, 240);
        }
      },
      onUnavailable: onNotice
    });
    setHistory(prev => [...prev, ...nextEntries]);
    setLastFeedback(choice.feedback);
    if (willFinish) {
      const endInfo = nextTurn && nextTurn.ending || choice.ending || {
        title: 'Scene Completed',
        lat: '',
        en: ''
      };
      setEnding(endInfo);
      setCompletedNow(true);
      setTurnIdx(nextTurn ? nextTurnIdx : scenario.turns.length);
      onCompleteScenario(scenario);
      if (onDiscoverEnding) {
        onDiscoverEnding(scenario.id, endInfo.id || 'default');
      }
    } else {
      setTurnIdx(nextTurnIdx);
    }
  };
  useEffect(() => {
    wasDoneAtStartRef.current = completedScenarioIds.includes(scenario.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scenario.id]);

  // Hotkeys: 1-4 pick a reply, Enter restarts the scene once it is finished
  useEffect(() => {
    const onKeyDown = e => {
      if (shouldIgnoreHotkey(e) || e.altKey) return;
      if (isFinished) {
        if (e.key === 'Enter') {
          e.preventDefault();
          startScenario(scenario.id);
        }
        return;
      }
      const idx = getNumberHotkeyIndex(e);
      if (idx >= 0 && currentTurn && currentTurn.choices && currentTurn.choices[idx]) {
        e.preventDefault();
        handleChooseReply(currentTurn.choices[idx]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isFinished, currentTurn, scenario.id]);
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
  }, pick('Stories & Kafana Roleplay', 'Priče i kafanska igra uloga')), /*#__PURE__*/React.createElement("p", {
    className: "text-sm font-bold text-ink-muted"
  }, pick('Branching Serbian dialogues with audio, Latinica & Ćirilica, and multiple endings', 'Razgranati srpski dijalozi sa zvukom, latinicom i ćirilicom i više završetaka')))), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center gap-2 self-start sm:self-center"
  }, /*#__PURE__*/React.createElement("span", {
    className: "px-3 py-1 rounded-2xl bg-accent-soft text-accent-ink text-xs font-bold"
  }, completedScenarioIds.length, "/", ROLEPLAY_SCENARIOS.length, pick(' Scenes', ' scena')), /*#__PURE__*/React.createElement("span", {
    className: "px-3 py-1 rounded-2xl bg-brand-soft text-brand-ink text-xs font-bold"
  }, React.createElement(Icon, {
    name: 'refresh',
    size: 13,
    className: 'inline align-[-1px]'
  }), foundEndings, "/", totalEndings, pick(' Endings', ' završetaka')))), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 sm:grid-cols-2 gap-3"
  }, ROLEPLAY_SCENARIOS.map(item => {
    const active = item.id === scenario.id;
    const done = completedScenarioIds.includes(item.id);
    const found = (discoveredEndings[item.id] || []).length;
    const total = (item.turns || []).filter(t => t.ending).length || 1;
    return /*#__PURE__*/React.createElement("button", {
      key: item.id,
      type: "button",
      onClick: () => startScenario(item.id),
      className: `btn-3d text-left p-4 rounded-2xl border transition ${active ? 'bg-brand-soft border-brand text-ink' : 'bg-surface border-line hover:bg-surface-2 text-ink'}`
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex items-center justify-between gap-2"
    }, /*#__PURE__*/React.createElement("span", {
      className: "text-xs font-bold uppercase tracking-wider text-brand-ink"
    }, item.badge, " \u2022 ", scenarioText(item, 'setting')), /*#__PURE__*/React.createElement("span", {
      className: "text-right"
    }, /*#__PURE__*/React.createElement("span", {
      className: "block text-xs font-bold text-success-ink"
    }, done ? React.createElement("span", {
      className: "inline-flex items-center gap-1"
    }, React.createElement(Icon, {
      name: 'check',
      size: 12
    }), pick('Done', 'Završeno')) : `+${item.xpReward} XP`), /*#__PURE__*/React.createElement("span", {
      className: "block text-[10px] font-bold text-ink-muted"
    }, found, "/", total, pick(' endings', ' završetaka')))), /*#__PURE__*/React.createElement("div", {
      className: "font-bold text-base mt-1"
    }, scenarioText(item, 'title')), /*#__PURE__*/React.createElement("p", {
      className: "text-xs font-bold text-ink-muted mt-0.5 line-clamp-1"
    }, scenarioText(item, 'summary')));
  })), /*#__PURE__*/React.createElement("div", {
    className: "bg-surface rounded-3xl border border-line p-5 sm:p-6 space-y-5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-bold uppercase tracking-wider text-ink-muted"
  }, scenarioText(scenario, 'setting')), /*#__PURE__*/React.createElement("h2", {
    className: "text-xl font-bold text-ink"
  }, scenarioText(scenario, 'title'))), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => startScenario(scenario.id),
    className: "btn-3d btn-neutral text-xs font-bold uppercase tracking-wide px-3.5 py-2 rounded-xl text-ink"
  }, pick('Restart Scene', 'Počni scenu ponovo'))), /*#__PURE__*/React.createElement("div", {
    className: "space-y-3"
  }, history.map((msg, i) => {
    const cyr = latinToCyrillic(msg.lat);
    return /*#__PURE__*/React.createElement("div", {
      key: `${msg.speaker}-${i}`,
      className: `p-4 rounded-2xl border flex items-start justify-between gap-3 ${msg.isUser ? 'bg-success-soft/60 border-success/30 ml-4 sm:ml-10' : 'bg-surface-2 border-line mr-4 sm:mr-10'}`
    }, /*#__PURE__*/React.createElement("div", {
      className: "space-y-1"
    }, /*#__PURE__*/React.createElement("div", {
      className: "text-[11px] font-bold uppercase tracking-wider text-ink-muted"
    }, speakerLabel(msg.speaker)), /*#__PURE__*/React.createElement(SerbianText, {
      latin: msg.lat,
      cyrillic: cyr,
      scriptMode: scriptMode,
      size: "md"
    }), msg.en && /*#__PURE__*/React.createElement("div", {
      className: "text-xs font-bold text-ink-muted"
    }, msg.en)), /*#__PURE__*/React.createElement(SpeakButton, {
      text: cyr,
      speech: speech,
      compact: true,
      onNotice: onNotice
    }));
  })), lastFeedback && /*#__PURE__*/React.createElement("div", {
    className: "bg-brand-soft border border-brand/30 rounded-2xl p-3.5 text-xs sm:text-sm font-bold text-brand-ink"
  }, React.createElement(Icon, {
    name: 'bulb',
    size: 14,
    className: 'inline align-[-2px]'
  }), " ", /*#__PURE__*/React.createElement("span", {
    className: "font-bold"
  }, pick('Context Note:', 'Kontekst:')), " ", lastFeedback), !isFinished && currentTurn ? /*#__PURE__*/React.createElement("div", {
    className: "space-y-2.5 pt-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-bold uppercase tracking-wider text-ink-muted"
  }, pick('Choose your Serbian reply:', 'Izaberite srpski odgovor:')), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 gap-2.5"
  }, currentTurn.choices.map(ch => {
    const cyr = latinToCyrillic(ch.lat);
    return /*#__PURE__*/React.createElement("button", {
      key: ch.id,
      type: "button",
      onClick: () => handleChooseReply(ch),
      className: "btn-3d text-left p-4 rounded-2xl border border-line hover:border-brand bg-surface hover:bg-surface-2 transition space-y-1"
    }, /*#__PURE__*/React.createElement(SerbianText, {
      latin: ch.lat,
      cyrillic: cyr,
      scriptMode: scriptMode,
      size: "sm"
    }), /*#__PURE__*/React.createElement("div", {
      className: "text-xs font-bold text-ink-muted"
    }, ch.en));
  }))) : /*#__PURE__*/React.createElement("div", {
    className: `border rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${ending?.tone === 'ok' ? 'bg-brand-soft border-brand/30' : ending?.tone === 'bad' ? 'bg-accent-soft border-accent/30' : 'bg-success-soft border-success/30'}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "space-y-1.5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-[11px] font-bold uppercase tracking-wider text-ink-muted"
  }, pick('Ending discovered • ', 'Otkriven završetak • '), (discoveredEndings[scenario.id] || []).length, "/", scenario.turns.filter(t => t.ending).length || 1), /*#__PURE__*/React.createElement("div", {
    className: "font-bold text-success-ink text-base"
  }, ending?.title || 'Scene Completed!', ' ', completedNow && !wasDoneAtStartRef.current ? `(+${scenario.xpReward} XP)` : ''), ending?.lat && /*#__PURE__*/React.createElement(SerbianText, {
    latin: ending.lat,
    cyrillic: latinToCyrillic(ending.lat),
    scriptMode: scriptMode,
    size: "sm"
  }), ending?.en && /*#__PURE__*/React.createElement("p", {
    className: "text-xs font-bold text-ink"
  }, ending.en), !ending?.lat && /*#__PURE__*/React.createElement("p", {
    className: "text-xs font-bold text-ink"
  }, pick('Replay this scenario anytime or pick another Belgrade situation above.', 'Ponovite scenu kad želite ili izaberite drugu beogradsku situaciju gore.')), /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] font-bold text-ink-muted"
  }, ending?.tone === 'ok' || ending?.tone === 'bad' ? pick('Another choice could lead somewhere very different — try the scene again!', 'Drugi izbor vodi nekom drugom mestu — probajte scenu ponovo!') : pick('Try another path to discover the other endings.', 'Probajte drugi put da otkrijete ostale završetke.'))), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => startScenario(scenario.id),
    className: "btn-3d btn-green text-white font-extrabold text-xs uppercase tracking-wide px-4 py-2.5 rounded-xl shrink-0"
  }, pick('Play Again', 'Igraj ponovo')))));
}
