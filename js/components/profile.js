/* ======================================================================
 * View: learner profile and settings
 * File: js/components/profile.js
 * ====================================================================== */
function ProfileTab({
  appState,
  units,
  totalLessonsCount,
  completedCount,
  activeMistakesCount,
  courseMode = 'sr',
  onChangeCourseMode,
  onUpdateDailyGoal,
  onToggleDarkMode,
  onOpenThemePicker,
  onToggleUnlockAll,
  onResetProgress,
  onImportProgress
}) {
  const [confirmReset, setConfirmReset] = useState(false);
  const [backupMessage, setBackupMessage] = useState(null);
  const [pendingImport, setPendingImport] = useState(null);
  const backupInputRef = useRef(null);
  const handleExportBackup = () => {
    try {
      const payload = JSON.stringify(appState, null, 2);
      const blob = new Blob([payload], {
        type: 'application/json'
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `zdravo-progress-${getTodayKey()}.json`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
      setBackupMessage({
        tone: 'ok',
        text: pick('Backup downloaded.', 'Kopija je preuzeta.')
      });
    } catch {
      setBackupMessage({
        tone: 'error',
        text: pick('Could not create the backup file.', 'Nije moguće napraviti datoteku kopije.')
      });
    }
  };
  const handleImportFile = async event => {
    const file = event.target.files && event.target.files[0];
    event.target.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      const result = parseProgressBackup(text);
      if (!result.ok) {
        setPendingImport(null);
        setBackupMessage({
          tone: 'error',
          text: result.error
        });
        return;
      }
      setPendingImport(result.state);
      setBackupMessage({
        tone: 'ok',
        text: pick('Backup looks valid. Replace your current progress?', 'Kopija izgleda ispravno. Zameniti trenutni napredak?')
      });
    } catch {
      setPendingImport(null);
      setBackupMessage({
        tone: 'error',
        text: pick('Could not read that file.', 'Nije moguće pročitati tu datoteku.')
      });
    }
  };
  const confirmImport = () => {
    if (!pendingImport || !onImportProgress) return;
    onImportProgress(pendingImport);
    setPendingImport(null);
    setBackupMessage({
      tone: 'ok',
      text: pick('Progress imported.', 'Napredak je uvezen.')
    });
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "space-y-6"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-surface rounded-3xl border border-line p-6 flex items-center gap-4"
  }, /*#__PURE__*/React.createElement(ZdravoMascot, {
    size: 74,
    mood: "happy"
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h1", {
    className: "text-2xl font-bold text-ink"
  }, pick('Your Zdravo Profile', 'Vaš Zdravo profil')), /*#__PURE__*/React.createElement("p", {
    className: "text-sm font-bold text-ink-muted"
  }, courseMode === 'en' ? 'Engleski kurs za govornike srpskog \u2022 ceo kurs' : pick('Serbian Dual-Script Learner \u2022 Latinica & \u0106irilica', 'Učenik srpskog • latinica i ćirilica')))), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 sm:grid-cols-4 gap-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-surface rounded-2xl border border-line p-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-bold uppercase text-ink-muted"
  }, pick('Day Streak', 'Niz dana')), /*#__PURE__*/React.createElement("div", {
    className: "text-2xl font-bold text-accent-ink mt-1"
  }, React.createElement(Icon, {
    name: 'flame',
    size: 18,
    className: 'inline align-[-3px]'
  }), " ", appState.streak)), /*#__PURE__*/React.createElement("div", {
    className: "bg-surface rounded-2xl border border-line p-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-bold uppercase text-ink-muted"
  }, pick('Total XP', 'Ukupno XP')), /*#__PURE__*/React.createElement("div", {
    className: "text-2xl font-bold text-accent-ink mt-1"
  }, React.createElement(Icon, {
    name: 'bolt',
    size: 18,
    className: 'inline align-[-3px]'
  }), " ", appState.totalXp)), /*#__PURE__*/React.createElement("div", {
    className: "bg-surface rounded-2xl border border-line p-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-bold uppercase text-ink-muted"
  }, pick('Lessons Done', 'Završene lekcije')), /*#__PURE__*/React.createElement("div", {
    className: "text-2xl font-bold text-success-ink mt-1"
  }, completedCount, "/", totalLessonsCount)), /*#__PURE__*/React.createElement("div", {
    className: "bg-surface rounded-2xl border border-line p-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-bold uppercase text-ink-muted"
  }, pick('Queued Mistakes', 'Greške na čekanju')), /*#__PURE__*/React.createElement("div", {
    className: "text-2xl font-bold text-brand-ink mt-1"
  }, activeMistakesCount))), /*#__PURE__*/React.createElement("div", {
    className: "bg-surface rounded-3xl border border-line p-5 sm:p-6 space-y-4"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    className: "text-lg font-bold text-ink"
  }, pick('Achievements', 'Postignuća')), /*#__PURE__*/React.createElement("p", {
    className: "text-xs font-bold text-ink-muted"
  }, pick('Milestones you unlock as you learn.', 'Prekretnice koje otključavate dok učite.'))), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 sm:grid-cols-4 gap-2.5"
  }, ACHIEVEMENTS.map(a => {
    const unlocked = Boolean((appState.achievements || {})[a.id]);
    return /*#__PURE__*/React.createElement("div", {
      key: a.id,
      className: `rounded-2xl border p-3 text-center space-y-1 ${unlocked ? 'bg-accent-soft border-accent/40 text-accent-ink' : 'bg-surface-2 border-line text-ink-muted opacity-70'}`
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex justify-center"
    }, React.createElement(Icon, {
      name: unlocked ? a.icon : 'lock',
      size: 22
    })), /*#__PURE__*/React.createElement("div", {
      className: "text-xs font-extrabold"
    }, pick(a.title, a.titleSr)), /*#__PURE__*/React.createElement("div", {
      className: "text-[10px] font-bold"
    }, pick(a.description, a.descriptionSr)));
  }))), /*#__PURE__*/React.createElement("div", {
    className: "bg-surface rounded-3xl border border-line p-6 space-y-5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "pb-4 border-b border-line space-y-3"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    className: "text-lg font-bold text-ink"
  }, pick('Course Direction', 'Pravac kursa')), /*#__PURE__*/React.createElement("p", {
    className: "text-xs font-bold text-ink-muted"
  }, courseMode === 'en' ? `Engleski kurs za govornike srpskog. Prevedeno je svih ${units.length} jedinica (${totalLessonsCount} lekcija).` : pick('Learn Serbian with an English interface, or switch to the English course for Serbian speakers.', 'Učite srpski sa engleskim interfejsom ili pređite na engleski kurs za govornike srpskog.'))), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 sm:grid-cols-2 gap-2"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => onChangeCourseMode('sr'),
    "aria-pressed": courseMode !== 'en',
    className: `btn-3d px-4 py-3 rounded-2xl border text-left transition ${courseMode !== 'en' ? 'bg-brand-soft border-brand text-ink' : 'bg-surface border-line text-ink hover:bg-surface-2'}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-sm font-bold"
  }, "\uD83C\uDDF7\uD83C\uDDF8 ", pick('Serbian course', 'Srpski kurs')), /*#__PURE__*/React.createElement("div", {
    className: "text-[11px] font-bold text-ink-muted mt-0.5"
  }, pick('Learning Serbian in English', 'Učenje srpskog na engleskom'))), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => onChangeCourseMode('en'),
    "aria-pressed": courseMode === 'en',
    className: `btn-3d px-4 py-3 rounded-2xl border text-left transition ${courseMode === 'en' ? 'bg-brand-soft border-brand text-ink' : 'bg-surface border-line text-ink hover:bg-surface-2'}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-sm font-bold"
  }, "\uD83C\uDDEC\uD83C\uDDE7 ", pick('English course', 'Engleski kurs')), /*#__PURE__*/React.createElement("div", {
    className: "text-[11px] font-bold text-ink-muted mt-0.5"
  }, pick(`Full course • ${totalLessonsCount} lessons`, `Ceo kurs • ${totalLessonsCount} lekcija`))))), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between gap-4 pb-4 border-b border-line"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    className: "text-lg font-bold text-ink"
  }, pick('Night Mode', 'Noćni režim')), /*#__PURE__*/React.createElement("p", {
    className: "text-xs font-bold text-ink-muted"
  }, pick('Switch between bright daylight and dark slate theme', 'Prebacujte između svetle i tamne teme'))), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onToggleDarkMode,
    "aria-pressed": appState.darkMode,
    className: `btn-3d inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl border text-xs font-bold uppercase tracking-wide ${appState.darkMode ? 'bg-brand-strong border-brand-strong text-white' : 'bg-surface border-line text-ink hover:bg-surface-2'}`
  }, React.createElement(Icon, {
    name: appState.darkMode ? 'moon' : 'sun',
    size: 15
  }), appState.darkMode ? pick('Dark ON', 'Tamno uključeno') : pick('Light ON', 'Svetlo uključeno'))), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between gap-4 pb-4 border-b border-line"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    className: "text-lg font-bold text-ink"
  }, pick('Theme Preview', 'Pregled tema')), /*#__PURE__*/React.createElement("p", {
    className: "text-xs font-bold text-ink-muted"
  }, pick('Try the six temporary looks (also available from the header palette button).', 'Isprobajte šest privremenih izgleda (dostupno i preko dugmeta sa paletom u zaglavlju).'))), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onOpenThemePicker,
    className: "btn-3d inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl border text-xs font-bold uppercase tracking-wide shrink-0 bg-surface border-line text-ink hover:bg-surface-2"
  }, React.createElement(Icon, {
    name: 'palette',
    size: 15
  }), pick('Themes', 'Teme'))), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between gap-4 pb-4 border-b border-line"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    className: "text-lg font-bold text-ink"
  }, pick('Sandbox Unlock', 'Otključaj sve')), /*#__PURE__*/React.createElement("p", {
    className: "text-xs font-bold text-ink-muted"
  }, pick('Unlock every unit & lesson on the path with unlimited hearts (re-locking restores your prior completed lessons)', 'Otključajte sve jedinice i lekcije sa neograničenim srcima (ponovno zaključavanje vraća prethodno završene lekcije)'))), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onToggleUnlockAll,
    "aria-pressed": appState.unlockedAll,
    className: `btn-3d inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl border text-xs font-bold uppercase tracking-wide shrink-0 ${appState.unlockedAll ? 'bg-success border-success text-white' : 'bg-surface border-line text-ink hover:bg-surface-2'}`
  }, React.createElement(Icon, {
    name: 'lock',
    size: 15
  }), appState.unlockedAll ? pick('Unlocked', 'Otključano') : pick('Unlock All', 'Otključaj sve'))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    className: "text-lg font-bold text-ink"
  }, pick('Daily XP Goal', 'Dnevni XP cilj')), /*#__PURE__*/React.createElement("p", {
    className: "text-xs font-bold text-ink-muted mb-3"
  }, pick('Choose your daily target to keep your Zdravo streak alive.', 'Izaberite dnevni cilj da vam se Zdravo niz ne prekine.')), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-3 gap-3"
  }, [{
    xp: 10,
    label: pick('Casual', 'Lagano'),
    sub: pick('10 XP / day', '10 XP dnevno')
  }, {
    xp: 20,
    label: pick('Regular', 'Redovno'),
    sub: pick('20 XP / day', '20 XP dnevno')
  }, {
    xp: 50,
    label: pick('Intense', 'Intenzivno'),
    sub: pick('50 XP / day', '50 XP dnevno')
  }].map(tier => {
    const active = appState.dailyGoal === tier.xp;
    return /*#__PURE__*/React.createElement("button", {
      key: tier.xp,
      type: "button",
      onClick: () => onUpdateDailyGoal(tier.xp),
      className: `btn-3d p-3.5 rounded-2xl border text-left transition ${active ? 'bg-brand-soft border-brand text-ink' : 'bg-surface border-line hover:bg-surface-2 text-ink'}`
    }, /*#__PURE__*/React.createElement("div", {
      className: "font-bold text-sm"
    }, tier.label), /*#__PURE__*/React.createElement("div", {
      className: "text-xs font-bold text-ink-muted mt-0.5"
    }, tier.sub));
  }))), /*#__PURE__*/React.createElement("div", {
    className: "pb-4 border-b border-line space-y-3"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    className: "text-lg font-bold text-ink"
  }, pick('Backup & Restore', 'Rezervna kopija i vraćanje')), /*#__PURE__*/React.createElement("p", {
    className: "text-xs font-bold text-ink-muted"
  }, pick('Download a JSON backup or restore progress from another browser.', 'Preuzmite JSON kopiju ili vratite napredak iz drugog pregledača.'))), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap gap-2"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: handleExportBackup,
    className: "btn-3d btn-blue font-extrabold text-xs uppercase px-4 py-2.5 rounded-2xl"
  }, pick('Export Backup', 'Izvezi kopiju')), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => backupInputRef.current && backupInputRef.current.click(),
    className: "btn-3d btn-neutral font-extrabold text-xs uppercase px-4 py-2.5 rounded-2xl"
  }, pick('Import Backup', 'Uvezi kopiju')), /*#__PURE__*/React.createElement("input", {
    ref: backupInputRef,
    type: "file",
    accept: "application/json,.json",
    onChange: handleImportFile,
    className: "hidden"
  })), pendingImport && /*#__PURE__*/React.createElement("div", {
    className: "rounded-2xl border-2 border-accent/40 bg-accent-soft p-3 text-xs font-bold text-accent-ink space-y-2"
  }, /*#__PURE__*/React.createElement("p", null, pick('Replace current progress with this backup?', 'Zameniti trenutni napredak ovom kopijom?')), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap gap-2"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: confirmImport,
    className: "btn-3d btn-green text-white font-extrabold text-[11px] uppercase px-3 py-2 rounded-xl"
  }, pick('Replace Progress', 'Zameni napredak')), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => {
      setPendingImport(null);
      setBackupMessage(null);
    },
    className: "btn-3d btn-neutral font-extrabold text-[11px] uppercase px-3 py-2 rounded-xl"
  }, pick('Cancel', 'Otkaži')))), backupMessage && /*#__PURE__*/React.createElement("p", {
    role: "status",
    "aria-live": "polite",
    className: `text-xs font-bold ${backupMessage.tone === 'error' ? 'text-danger-ink' : 'text-success-ink'}`
  }, backupMessage.text)), /*#__PURE__*/React.createElement("div", {
    className: "pt-4 border-t border-line"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "text-sm font-bold uppercase text-ink-muted mb-3"
  }, pick('Unit Progress', 'Napredak po jedinicama')), /*#__PURE__*/React.createElement("div", {
    className: "space-y-2.5"
  }, units.map((u, idx) => {
    const doneInUnit = u.lessons.filter(l => appState.completedLessonIds.includes(l.id)).length;
    return /*#__PURE__*/React.createElement("div", {
      key: u.id,
      className: "flex items-center justify-between text-sm font-bold"
    }, /*#__PURE__*/React.createElement("span", {
      className: "text-ink"
    }, pick('Unit ', 'Jedinica '), idx + 1, ": ", u.title), /*#__PURE__*/React.createElement("span", {
      className: "font-bold text-success-ink"
    }, doneInUnit, "/", u.lessons.length));
  }))), /*#__PURE__*/React.createElement("div", {
    className: "pt-4 border-t border-line flex flex-wrap items-center justify-between gap-3"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "text-sm font-bold text-ink"
  }, pick('Reset Saved Progress', 'Obriši sačuvani napredak')), /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-bold text-ink-muted"
  }, pick('Clear XP, completed lessons, and streak on this browser', 'Obrišite XP, završene lekcije i niz u ovom pregledaču'))), !confirmReset ? /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setConfirmReset(true),
    className: "btn-3d btn-neutral text-danger-ink font-extrabold text-xs uppercase px-4 py-2.5 rounded-2xl"
  }, pick('Reset Progress', 'Obriši napredak')) : /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => {
      onResetProgress();
      setConfirmReset(false);
    },
    className: "btn-3d btn-red text-white font-extrabold text-xs uppercase px-4 py-2.5 rounded-2xl"
  }, pick('Confirm Reset', 'Potvrdi brisanje')), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setConfirmReset(false),
    className: "btn-3d btn-neutral text-ink-muted font-extrabold text-xs uppercase px-3 py-2.5 rounded-2xl"
  }, pick('Cancel', 'Otkaži'))))));
}
