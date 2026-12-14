/* ======================================================================
 * First-run onboarding: choose the course direction
 * File: js/components/onboarding.js
 * ====================================================================== */
function OnboardingModal({
  onChoose
}) {
  const dialogRef = useRef(null);
  useEffect(() => {
    const firstButton = dialogRef.current && dialogRef.current.querySelector('button');
    if (firstButton) firstButton.focus();
    const onKeyDown = e => {
      trapTabKey(e, dialogRef.current);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);
  const option = (mode, flag, flagLabel, enLabel, srLabel, enDetail, srDetail) => /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => onChoose(mode),
    className: "btn-3d w-full rounded-2xl border-2 border-line bg-surface p-4 text-left transition hover:border-brand hover:bg-brand-soft/40 flex items-center gap-4"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-3xl shrink-0",
    role: "img",
    "aria-label": flagLabel
  }, flag), /*#__PURE__*/React.createElement("span", {
    className: "min-w-0"
  }, /*#__PURE__*/React.createElement("span", {
    className: "block text-sm font-extrabold text-ink"
  }, enLabel, " / ", /*#__PURE__*/React.createElement("span", {
    lang: "sr"
  }, srLabel)), /*#__PURE__*/React.createElement("span", {
    className: "block text-[11px] font-bold text-ink-muted mt-0.5"
  }, enDetail), /*#__PURE__*/React.createElement("span", {
    className: "block text-[11px] font-bold text-ink-muted",
    lang: "sr"
  }, srDetail)));
  return /*#__PURE__*/React.createElement("div", {
    className: "fixed inset-0 z-[60] flex items-start sm:items-center justify-center overflow-y-auto bg-ink/60 p-4 backdrop-blur-sm",
    role: "dialog",
    "aria-modal": "true",
    "aria-labelledby": "onboarding-title"
  }, /*#__PURE__*/React.createElement("div", {
    ref: dialogRef,
    className: "w-full max-w-lg my-4 sm:my-auto rounded-3xl border-2 border-line bg-surface p-5 sm:p-8 text-center space-y-5 sm:space-y-6 shadow-card"
  }, /*#__PURE__*/React.createElement(ZdravoMascot, {
    size: 84,
    mood: "happy",
    className: "mx-auto animate-float-bounce"
  }), /*#__PURE__*/React.createElement("div", {
    className: "space-y-1.5"
  }, /*#__PURE__*/React.createElement("h1", {
    id: "onboarding-title",
    className: "font-display text-2xl sm:text-3xl font-bold text-ink"
  }, "Do you speak English or Serbian?"), /*#__PURE__*/React.createElement("p", {
    className: "text-sm font-bold text-ink-muted",
    lang: "sr"
  }, "Da li govorite engleski ili srpski?")), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 gap-3"
  }, option('sr', "\uD83C\uDDEC\uD83C\uDDE7", "English flag", "I speak English", "Govorim engleski", "Learn Serbian \u2022 English interface", "U\u010dite srpski \u2022 engleski interfejs"), option('en', "\uD83C\uDDF7\uD83C\uDDF8", "Serbian flag", "I speak Serbian", "Govorim srpski", "Learn English \u2022 Serbian interface", "U\u010dite engleski \u2022 srpski interfejs")), /*#__PURE__*/React.createElement("div", {
    className: "space-y-1"
  }, /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] font-bold text-ink-muted"
  }, "You can switch course direction any time in Profile."), /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] font-bold text-ink-muted",
    lang: "sr"
  }, "Pravac kursa mo\u017eete promeniti kasnije u Profilu."))));
}
