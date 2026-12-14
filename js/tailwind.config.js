/* ======================================================================
 * Tailwind CDN theme configuration — "Balkan editorial"
 * File: js/tailwind.config.js
 *
 * Colours are semantic tokens backed by CSS custom properties defined in
 * css/styles.css. Keeping them as RGB channels lets Tailwind apply opacity
 * modifiers (e.g. bg-brand-soft/70) while swapping palettes in one place.
 * ====================================================================== */
const token = name => `rgb(var(--c-${name}) / <alpha-value>)`;

tailwind.config = {
  theme: {
    extend: {
      colors: {
        canvas: token('canvas'),
        surface: token('surface'),
        'surface-2': token('surface-2'),
        line: token('line'),

        ink: token('ink'),
        'ink-muted': token('ink-muted'),

        brand: token('brand'),
        'brand-strong': token('brand-strong'),
        'brand-soft': token('brand-soft'),
        'brand-ink': token('brand-ink'),

        accent: token('accent'),
        'accent-strong': token('accent-strong'),
        'accent-soft': token('accent-soft'),
        'accent-ink': token('accent-ink'),
        'on-accent': token('on-accent'),

        secondary: token('secondary'),
        'secondary-soft': token('secondary-soft'),
        'secondary-ink': token('secondary-ink'),
        'on-secondary': token('on-secondary'),

        success: token('success'),
        'success-soft': token('success-soft'),
        'success-ink': token('success-ink'),

        danger: token('danger'),
        'danger-soft': token('danger-soft'),
        'danger-ink': token('danger-ink'),

        warning: token('warning'),
        'warning-soft': token('warning-soft'),
        'warning-ink': token('warning-ink'),

        cream: token('cream')
      },
      fontFamily: {
        sans: ['var(--font-sans)'],
        display: ['var(--font-display)']
      },
      boxShadow: {
        card: '0 2px 0 rgba(75, 75, 75, 0.05)',
        lift: '0 4px 0 rgba(75, 75, 75, 0.07)'
      }
    }
  }
};
