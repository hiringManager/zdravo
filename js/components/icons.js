/* ======================================================================
 * Line icon set — inline SVG, inherits currentColor
 * File: js/components/icons.js
 *
 * Usage: <Icon name="home" size={20} className="text-brand-ink" />
 * ====================================================================== */
const ICON_PARTS = {
  home: [
    ['path', { d: 'M3.5 10.6 12 3.5l8.5 7.1' }],
    ['path', { d: 'M5.5 9.4V20a.8.8 0 0 0 .8.8h11.4a.8.8 0 0 0 .8-.8V9.4' }],
    ['path', { d: 'M9.6 20.8v-6.2h4.8v6.2' }]
  ],
  chat: [
    ['path', { d: 'M4.2 5.6A1.6 1.6 0 0 1 5.8 4h12.4a1.6 1.6 0 0 1 1.6 1.6v8.2a1.6 1.6 0 0 1-1.6 1.6H9.2L4.2 19.4V5.6Z' }],
    ['path', { d: 'M8.4 8.6h7.2M8.4 11.6h4.6' }]
  ],
  book: [
    ['path', { d: 'M4 5.8A2.8 2.8 0 0 1 6.8 3H20v14.6H6.8A2.8 2.8 0 0 0 4 20.4V5.8Z' }],
    ['path', { d: 'M4 20.4A2.8 2.8 0 0 1 6.8 17.6H20' }],
    ['path', { d: 'M8.4 7.4h7.2M8.4 10.4h4.8' }]
  ],
  grid: [
    ['rect', { x: 3.5, y: 3.5, width: 17, height: 17, rx: 2 }],
    ['path', { d: 'M3.5 9.6h17M9.6 3.5v17' }]
  ],
  search: [
    ['circle', { cx: 10.8, cy: 10.8, r: 6.8 }],
    ['path', { d: 'm15.8 15.8 4.7 4.7' }]
  ],
  cards: [
    ['path', { d: 'M8.5 3.2h9.2a1.6 1.6 0 0 1 1.6 1.6v11.4' }],
    ['rect', { x: 4, y: 7.2, width: 12.2, height: 13.6, rx: 2 }]
  ],
  type: [
    ['path', { d: 'M4.5 19.5 12 4.5l7.5 15' }],
    ['path', { d: 'M7.6 14.4h8.8' }]
  ],
  target: [
    ['circle', { cx: 12, cy: 12, r: 8.4 }],
    ['circle', { cx: 12, cy: 12, r: 4.4 }],
    ['circle', { cx: 12, cy: 12, r: 1.1, fill: 'currentColor', stroke: 'none' }]
  ],
  user: [
    ['circle', { cx: 12, cy: 8.2, r: 3.9 }],
    ['path', { d: 'M4.4 20.6c.6-3.9 3.8-6.1 7.6-6.1s7 2.2 7.6 6.1' }]
  ],
  flame: [
    ['path', { d: 'M12 2.8c.6 2.9 3.9 4.4 3.9 8a3.9 3.9 0 0 1-7.8 0c0-1.4.6-2.4 1.4-3.4.8-1 .9-2.7 2.5-4.6Z' }],
    ['path', { d: 'M12 21.2c3.3 0 5.6-2.2 5.6-5.1 0-2-1.1-3.4-2.4-4.5' }]
  ],
  heart: [
    ['path', { d: 'M12 20.2S4.4 15.7 4.4 10.3a4.1 4.1 0 0 1 7.1-2.7l.5.6.5-.6a4.1 4.1 0 0 1 7.1 2.7c0 5.4-7.6 9.9-7.6 9.9Z' }]
  ],
  bolt: [
    ['path', { d: 'M13.4 2.2 4.6 13.4h5.4l-.8 8.4 8.8-11.2h-5.4l.8-8.4Z' }]
  ],
  sun: [
    ['circle', { cx: 12, cy: 12, r: 4.2 }],
    ['path', { d: 'M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.4 5.4l1.6 1.6M17 17l1.6 1.6M18.6 5.4 17 7M7 17l-1.6 1.6' }]
  ],
  moon: [
    ['path', { d: 'M20.2 14.3A8.4 8.4 0 1 1 9.7 3.8a6.7 6.7 0 0 0 10.5 10.5Z' }]
  ],
  lock: [
    ['rect', { x: 4.8, y: 10.2, width: 14.4, height: 10.2, rx: 2 }],
    ['path', { d: 'M8.2 10.2V7.4a3.8 3.8 0 0 1 7.6 0v2.8' }]
  ],
  check: [
    ['path', { d: 'm4.5 12.6 4.9 4.9L19.6 6.5' }]
  ],
  star: [
    ['path', { d: 'm12 3.2 2.7 5.5 6.1.9-4.4 4.3 1 6.1L12 17.1 6.6 20l1-6.1-4.4-4.3 6.1-.9L12 3.2Z' }]
  ],
  'arrow-right': [
    ['path', { d: 'M4.5 12h15' }],
    ['path', { d: 'm13.5 6 6 6-6 6' }]
  ],
  play: [
    ['path', { d: 'M8.2 5.4v13.2L19 12 8.2 5.4Z', fill: 'currentColor', stroke: 'none' }]
  ],
  volume: [
    ['path', { d: 'M4.2 9.4h3.6L12.6 5v14l-4.8-4.4H4.2V9.4Z' }],
    ['path', { d: 'M16.2 8.4a5 5 0 0 1 0 7.2' }],
    ['path', { d: 'M18.7 5.9a8.6 8.6 0 0 1 0 12.2' }]
  ],
  'volume-x': [
    ['path', { d: 'M4.2 9.4h3.6L12.6 5v14l-4.8-4.4H4.2V9.4Z' }],
    ['path', { d: 'm16.4 9.6 4.6 4.6M21 9.6l-4.6 4.6' }]
  ],
  slow: [
    ['circle', { cx: 12, cy: 12.4, r: 8.4 }],
    ['path', { d: 'M12 7.6v5l3.2 2' }]
  ],
  x: [
    ['path', { d: 'M6 6l12 12M18 6 6 18' }]
  ],
  'chevron-down': [
    ['path', { d: 'm6 9 6 6 6-6' }]
  ],
  'chevron-right': [
    ['path', { d: 'm9 6 6 6-6 6' }]
  ],
  plus: [
    ['path', { d: 'M12 5v14M5 12h14' }]
  ],
  trash: [
    ['path', { d: 'M4 7h16' }],
    ['path', { d: 'M9.2 7V4.2h5.6V7' }],
    ['path', { d: 'm6.2 7 1 13h9.6l1-13' }]
  ],
  refresh: [
    ['path', { d: 'M19.8 11a8 8 0 1 0-1.9 5.6' }],
    ['path', { d: 'M20 4.4v6.8h-6.8' }]
  ],
  award: [
    ['circle', { cx: 12, cy: 9, r: 5.4 }],
    ['path', { d: 'm8.4 13.6-1.2 7 4.8-2.6 4.8 2.6-1.2-7' }]
  ],
  palette: [
    ['path', { d: 'M12 3.2a8.8 8.8 0 1 0 0 17.6h1.1a1.8 1.8 0 0 0 0-3.6h-.6a1.8 1.8 0 0 1 0-3.6h3.6a4.9 4.9 0 0 0 4.9-4.9c0-3-4-5.5-9-5.5Z' }],
    ['circle', { cx: 7.6, cy: 9.6, r: 1, fill: 'currentColor', stroke: 'none' }],
    ['circle', { cx: 11.1, cy: 6.9, r: 1, fill: 'currentColor', stroke: 'none' }],
    ['circle', { cx: 15.1, cy: 7.9, r: 1, fill: 'currentColor', stroke: 'none' }]
  ],
  sparkles: [
    ['path', { d: 'm12 3 1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3Z' }],
    ['path', { d: 'm18.5 14 .8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2Z' }]
  ],
  bulb: [
    ['path', { d: 'M9.2 18.2h5.6' }],
    ['path', { d: 'M10.2 21h3.6' }],
    ['path', { d: 'M12 3a6 6 0 0 0-3.5 10.9c.6.4.9 1 .9 1.7v.6h5.2v-.6c0-.7.3-1.3.9-1.7A6 6 0 0 0 12 3Z' }]
  ]
};

function Icon({ name, size = 20, className = '', strokeWidth = 1.7 }) {
  const parts = ICON_PARTS[name] || ICON_PARTS.star;
  return React.createElement(
    'svg',
    {
      width: size,
      height: size,
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      className: `shrink-0 ${className}`,
      'aria-hidden': 'true',
      focusable: 'false'
    },
    parts.map(([tag, props], index) => React.createElement(tag, { key: index, ...props }))
  );
}
