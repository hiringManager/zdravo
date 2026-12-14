/* ======================================================================
 * Shared UI: mascot, bilingual text and speak button
 * File: js/components/core-ui.js
 * ====================================================================== */
const mascotEl = (tag, props, ...children) => React.createElement(tag, props, ...children);

function ZdravoMascot({
  size = 48,
  mood = 'happy',
  className = ''
}) {
  const isThinking = mood === 'thinking';
  const isSad = mood === 'sad';
  const isCelebrating = mood === 'celebrate';
  // Keep tiny header-sized mascots clean; show the fine detail at card size.
  const detailed = size >= 56;
  const uid = 'zgm-' + (String(React.useId ? React.useId() : Math.random()).replace(/[^a-zA-Z0-9_-]/g, '') || 'snake');
  const paint = name => `url(#${name}-${uid})`;
  const NAVY = '#0B2A4A';
  const BELLY = '#E9F4FD';
  const neckPath = 'M50 74 C 58 64, 44 50, 47 34';
  const bellyPath = 'M45 72 C 51 63, 39 50, 43 36';
  const bands = [[47, 67], [43.5, 58], [41, 49], [41.5, 41]];
  const starPath = (x, y, r, key, fill) => mascotEl('path', {
    key,
    d: `M0 ${-r}L${r * 0.28} ${-r * 0.28}L${r} 0L${r * 0.28} ${r * 0.28}L0 ${r}L${-r * 0.28} ${r * 0.28}L${-r} 0L${-r * 0.28} ${-r * 0.28}Z`,
    transform: `translate(${x} ${y})`,
    fill
  });
  const tongue = detailed ? mascotEl('g', null,
    mascotEl('path', { d: 'M30.5 35.2 C 27 36.4, 24.5 38.4, 23 40.5', stroke: '#123A5E', strokeWidth: 1.6, strokeLinecap: 'round', fill: 'none' }),
    mascotEl('path', { d: 'M23 40.5 C 21 41.2, 19 41 17 41.8', stroke: '#123A5E', strokeWidth: 1.4, strokeLinecap: 'round', fill: 'none' }),
    mascotEl('path', { d: 'M23 40.5 C 21 42.2, 19 43.5, 17 44.6', stroke: '#123A5E', strokeWidth: 1.4, strokeLinecap: 'round', fill: 'none' })
  ) : mascotEl('path', {
    d: 'M30.5 35.2 C 27 36.5, 24.5 38.5, 22.5 40.5',
    stroke: '#123A5E',
    strokeWidth: 1.6,
    strokeLinecap: 'round',
    fill: 'none'
  });
  return mascotEl('svg', {
    width: size,
    height: size,
    viewBox: '0 0 96 96',
    fill: 'none',
    xmlns: 'http://www.w3.org/2000/svg',
    className: `shrink-0 ${className}`,
    role: 'img',
    'aria-label': pick('Zdravo the snake mascot', 'Zdravo zmija maskota')
  },
  // ------------------------------------------------------------ gradients
  mascotEl('defs', null,
    mascotEl('linearGradient', { id: `body-${uid}`, x1: '0', y1: '0', x2: '1', y2: '1' },
      mascotEl('stop', { offset: '0%', stopColor: '#8ED0F5' }),
      mascotEl('stop', { offset: '55%', stopColor: '#3D8FDD' }),
      mascotEl('stop', { offset: '100%', stopColor: '#1E5FA8' })
    ),
    mascotEl('linearGradient', { id: `head-${uid}`, x1: '0.2', y1: '0', x2: '0.8', y2: '1' },
      mascotEl('stop', { offset: '0%', stopColor: '#8ED0F5' }),
      mascotEl('stop', { offset: '60%', stopColor: '#3D8FDD' }),
      mascotEl('stop', { offset: '100%', stopColor: '#2367B0' })
    ),
    mascotEl('linearGradient', { id: `eye-${uid}`, x1: '0', y1: '0', x2: '0', y2: '1' },
      mascotEl('stop', { offset: '0%', stopColor: '#FFE08A' }),
      mascotEl('stop', { offset: '100%', stopColor: '#E8A317' })
    )
  ),
  // --------------------------------------------------------------- shadow
  mascotEl('ellipse', { cx: 47, cy: 89, rx: 30, ry: 4, fill: NAVY, opacity: 0.12 }),
  // ------------------------------------------------------------ tail curl
  mascotEl('path', { d: 'M72 74 C 82 73, 87 65, 83 58 C 80 53, 73 55, 74 61', fill: 'none', stroke: NAVY, strokeWidth: 10, strokeLinecap: 'round' }),
  mascotEl('path', { d: 'M72 74 C 82 73, 87 65, 83 58 C 80 53, 73 55, 74 61', fill: 'none', stroke: paint('body'), strokeWidth: 7, strokeLinecap: 'round' }),
  // ------------------------------------------------------------ coiled base
  mascotEl('ellipse', { cx: 46, cy: 77, rx: 30, ry: 12, fill: 'none', stroke: NAVY, strokeWidth: 17 }),
  mascotEl('ellipse', { cx: 46, cy: 77, rx: 30, ry: 12, fill: 'none', stroke: paint('body'), strokeWidth: 13 }),
  detailed && mascotEl('path', {
    d: 'M20 72 C 26 66, 36 63, 47 63',
    stroke: '#CFEAFF',
    strokeWidth: 2.4,
    strokeLinecap: 'round',
    fill: 'none',
    opacity: 0.85
  }),
  // ------------------------------------------------------------ neck/body
  mascotEl('path', { d: neckPath, fill: 'none', stroke: NAVY, strokeWidth: 21, strokeLinecap: 'round' }),
  mascotEl('path', { d: neckPath, fill: 'none', stroke: paint('body'), strokeWidth: 17, strokeLinecap: 'round' }),
  // --------------------------------------------------------------- belly
  mascotEl('path', { d: bellyPath, fill: 'none', stroke: BELLY, strokeWidth: 8.5, strokeLinecap: 'round' }),
  detailed && mascotEl('g', null,
    bands.map(([x, y], i) => mascotEl('path', {
      key: `band-${i}`,
      d: `M${x - 3.5} ${y} Q ${x} ${y + 2.4} ${x + 3.5} ${y + 0.6}`,
      stroke: '#A9CDEA',
      strokeWidth: 1.1,
      fill: 'none'
    }))
  ),
  // ------------------------------------------------------------------ head
  mascotEl('path', {
    d: 'M26 27 C 26 16.5, 36 10, 46.5 11 C 58 12, 64.5 20, 62.5 30 C 60.5 39.5, 49, 44.5, 38.5 41.5 C 30.5 39, 26 34, 26 27 Z',
    fill: paint('head'),
    stroke: NAVY,
    strokeWidth: 2.2
  }),
  mascotEl('ellipse', { cx: 40, cy: 18, rx: 10, ry: 4, fill: '#FFFFFF', opacity: 0.18, transform: 'rotate(-12 40 18)' }),
  mascotEl('circle', { cx: 31.5, cy: 27.5, r: 0.9, fill: NAVY, opacity: 0.55 }),
  mascotEl('circle', { cx: 35, cy: 26.6, r: 0.7, fill: NAVY, opacity: 0.4 }),
  // ------------------------------------------------------- eye and mouth
  isCelebrating ? mascotEl('g', null,
    starPath(51.5, 24.5, 5.2, 'star-eye', '#FFB020'),
    mascotEl('path', { d: 'M36 32 Q 41 40 46 32 Q 41 35 36 32 Z', fill: NAVY }),
    mascotEl('path', { d: 'M39 36.2 C 40 38, 42 38, 43 36.2 C 41.6 37 40.4 37, 39 36.2 Z', fill: '#FF9600' }),
    starPath(16, 15, 4, 'spark-1', '#FFC800'),
    starPath(81, 25, 3.2, 'spark-2', '#FF9600'),
    mascotEl('circle', { cx: 81, cy: 12, r: 1.4, fill: '#1CB0F6' }),
    mascotEl('circle', { cx: 21, cy: 31, r: 1.4, fill: '#FF4B4B' })
  ) : isSad ? mascotEl('g', null,
    mascotEl('ellipse', { cx: 51.5, cy: 26.5, rx: 5.8, ry: 6.4, fill: paint('eye'), stroke: NAVY, strokeWidth: 1.2 }),
    mascotEl('ellipse', { cx: 51.5, cy: 27.5, rx: 2.7, ry: 4.1, fill: '#22160B' }),
    mascotEl('circle', { cx: 52.8, cy: 25.4, r: 1.3, fill: '#FFFFFF' }),
    mascotEl('path', { d: 'M45.5 21.5 C 48.5 18.5, 54 18, 57.5 21', stroke: NAVY, strokeWidth: 1.4, strokeLinecap: 'round', fill: 'none', opacity: 0.7 }),
    mascotEl('path', { d: 'M58.5 30 C 60 32.5, 60.2 34, 58.6 35 C 57 34, 57.4 32.5, 58.5 30 Z', fill: '#9DD8FF' }),
    mascotEl('path', { d: 'M31 36.5 C 34.5 33, 39.5 33, 42.5 36.5', stroke: NAVY, strokeWidth: 1.6, strokeLinecap: 'round', fill: 'none' })
  ) : isThinking ? mascotEl('g', null,
    mascotEl('ellipse', { cx: 51.5, cy: 24.5, rx: 6.4, ry: 7.2, fill: paint('eye'), stroke: NAVY, strokeWidth: 1.3 }),
    mascotEl('ellipse', { cx: 53, cy: 22.5, rx: 2.9, ry: 4.6, fill: '#22160B' }),
    mascotEl('circle', { cx: 54.6, cy: 20, r: 1.5, fill: '#FFFFFF' }),
    mascotEl('path', { d: 'M45.5 18.5 C 48.5 16, 54 15.5, 57.5 18', stroke: NAVY, strokeWidth: 1.3, strokeLinecap: 'round', fill: 'none', opacity: 0.55 }),
    mascotEl('ellipse', { cx: 34.5, cy: 34.5, rx: 2.2, ry: 1.8, fill: NAVY }),
    mascotEl('circle', { cx: 76, cy: 14, r: 8.5, fill: '#FFFFFF', stroke: NAVY, strokeWidth: 1.4 }),
    mascotEl('text', { x: 76, y: 18.5, textAnchor: 'middle', fontSize: 11, fontWeight: 800, fill: NAVY }, '?'),
    mascotEl('circle', { cx: 66.5, cy: 23, r: 2.2, fill: '#FFFFFF', stroke: NAVY, strokeWidth: 1.2 }),
    mascotEl('circle', { cx: 62.5, cy: 27.5, r: 1.2, fill: '#FFFFFF', stroke: NAVY, strokeWidth: 1 })
  ) : mascotEl('g', null,
    mascotEl('ellipse', { cx: 51.5, cy: 24.5, rx: 6.6, ry: 7.4, fill: paint('eye'), stroke: NAVY, strokeWidth: 1.3 }),
    mascotEl('ellipse', { cx: 51.5, cy: 25.2, rx: 3, ry: 5, fill: '#22160B' }),
    mascotEl('circle', { cx: 53.4, cy: 21.8, r: 1.7, fill: '#FFFFFF' }),
    mascotEl('circle', { cx: 50.2, cy: 27.8, r: 0.8, fill: '#FFFFFF', opacity: 0.7 }),
    detailed && mascotEl('path', { d: 'M56.8 17.6 C 58.8 16.6, 60.8 17, 61.8 18.2', stroke: NAVY, strokeWidth: 1.3, strokeLinecap: 'round', fill: 'none' }),
    detailed && mascotEl('path', { d: 'M46.5 17.8 C 49 16.4, 52 16.4, 54.4 17.6', stroke: NAVY, strokeWidth: 1.2, strokeLinecap: 'round', fill: 'none', opacity: 0.35 }),
    tongue,
    mascotEl('path', { d: 'M30 33.5 C 34 37, 40 37.5, 43.5 34', stroke: NAVY, strokeWidth: 1.6, strokeLinecap: 'round', fill: 'none' })
  ));
}

function SerbianText({
  latin,
  cyrillic,
  scriptMode,
  size = 'md',
  className = ''
}) {
  const sizeClasses = {
    sm: {
      main: 'text-base font-bold',
      sub: 'text-xs'
    },
    md: {
      main: 'text-lg sm:text-xl font-extrabold',
      sub: 'text-sm'
    },
    lg: {
      main: 'text-2xl sm:text-3xl font-bold',
      sub: 'text-base'
    }
  };
  const st = sizeClasses[size] || sizeClasses.md;
  if (scriptMode === 'latin') {
    return /*#__PURE__*/React.createElement("span", {
      className: `${st.main} ${className}`,
      lang: "sr-Latn"
    }, latin);
  }
  if (scriptMode === 'cyrillic') {
    return /*#__PURE__*/React.createElement("span", {
      className: `${st.main} ${className}`,
      lang: "sr-Cyrl"
    }, cyrillic);
  }
  return /*#__PURE__*/React.createElement("span", {
    className: `inline-flex flex-col leading-snug ${className}`
  }, /*#__PURE__*/React.createElement("span", {
    className: st.main,
    lang: "sr-Latn"
  }, latin), /*#__PURE__*/React.createElement("span", {
    className: `${st.sub} text-ink-muted font-bold`,
    lang: "sr-Cyrl"
  }, cyrillic));
}
function SpeakButton({
  text,
  speech,
  slow = false,
  label = pick('Listen', 'Slušaj'),
  compact = false,
  lang = 'sr',
  onNotice
}) {
  const [playing, setPlaying] = useState(false);
  const resetTimerRef = useRef(null);
  useEffect(() => () => {
    if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
  }, []);
  const handleClick = e => {
    e.stopPropagation();
    setPlaying(true);
    // Some mobile engines never fire onend (canceled or backgrounded
    // utterances), so never leave the button stuck on "Playing...".
    if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    resetTimerRef.current = setTimeout(() => setPlaying(false), Math.min(30000, 4000 + String(text || '').length * 90));
    speech.speak(text, {
      slow,
      lang,
      onStart: () => setPlaying(true),
      onEnd: () => setPlaying(false),
      onUnavailable: msg => {
        setPlaying(false);
        if (onNotice) onNotice(msg);
      }
    });
  };
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: handleClick,
    "aria-label": label,
    title: speech.supported ? `${label} (${text})` : pick(`Audio fallback for ${text}`, `Tekstualna zamena za ${text}`),
    className: `btn-3d inline-flex items-center justify-center gap-1.5 rounded-2xl border font-extrabold transition ${playing ? 'bg-brand-strong text-white border-brand-strong' : 'bg-brand-soft text-brand-ink border-brand/30 hover:bg-brand/10'} ${compact ? 'p-2.5 min-h-[44px] min-w-[44px] text-xs' : 'px-3.5 py-2 text-xs uppercase tracking-wide'}`
  }, React.createElement(Icon, {
    name: 'volume',
    size: compact ? 18 : 17
  }), !compact && /*#__PURE__*/React.createElement("span", null, playing ? pick('Playing...', 'Pušta se...') : slow ? pick('Slow', 'Sporo') : label));
}
