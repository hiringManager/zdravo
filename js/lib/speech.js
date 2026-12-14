/* ======================================================================
 * Web Speech API controller (Serbian + English voice selection)
 * File: js/lib/speech.js
 * ====================================================================== */
// Shared across controller instances: the engine only needs priming once.
let speechPrimed = false;
function createSerbianSpeechController() {
  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';

  const getVoices = () => {
    if (!supported) return [];
    try {
      return window.speechSynthesis.getVoices() || [];
    } catch {
      return [];
    }
  };

  // Mobile browsers (iOS Safari especially) only allow speech after a user
  // gesture and can leave the engine paused after cancel(). Prime the engine
  // on the first interaction and resume before every utterance.
  const prime = () => {
    if (speechPrimed || !supported) return;
    speechPrimed = true;
    try {
      const warmup = new SpeechSynthesisUtterance(' ');
      warmup.volume = 0;
      warmup.lang = 'sr-RS';
      window.speechSynthesis.speak(warmup);
    } catch {
      /* ignore warm-up failures */
    }
  };
  if (typeof document !== 'undefined') {
    ['pointerdown', 'touchend', 'keydown'].forEach((eventName) => {
      document.addEventListener(eventName, prime, { once: true, passive: true });
    });
    // iOS pauses the speech queue when the page is backgrounded; resume when
    // it comes back instead of leaving the voice silent.
    document.addEventListener('visibilitychange', () => {
      if (document.hidden || !supported) return;
      try {
        window.speechSynthesis.resume();
      } catch {
        /* ignore */
      }
    });
  }

  const findVoice = (prefix) => {
    if (!supported || !prefix) return null;
    const p = prefix.toLowerCase();
    return getVoices().find((v) => v.lang && v.lang.toLowerCase().startsWith(p)) || null;
  };

  const findSerbianVoice = () =>
    findVoice('sr-rs') || findVoice('sr') || findVoice('hr') || findVoice('bs');

  const findEnglishVoice = () =>
    findVoice('en-us') || findVoice('en-gb') || findVoice('en');

  const speak = (text, { slow = false, lang = 'sr', onStart, onEnd, onUnavailable } = {}) => {
    const cleanText = typeof text === 'string' ? text.trim() : '';
    if (!cleanText) return;
    let notified = false;
    const notifyUnavailable = msg => {
      if (notified) return;
      notified = true;
      if (onUnavailable) onUnavailable(msg);
    };
    if (!supported) {
      notifyUnavailable('Web Speech API is not supported in this browser.');
      if (onEnd) onEnd();
      return;
    }
    try {
      window.speechSynthesis.cancel();
      if (typeof window.speechSynthesis.resume === 'function') {
        window.speechSynthesis.resume();
      }
      const utterance = new SpeechSynthesisUtterance(cleanText);
      const isEnglish = lang === 'en';
      const voice = isEnglish ? findEnglishVoice() : findSerbianVoice();
      utterance.lang = voice ? voice.lang : isEnglish ? 'en-US' : 'sr-RS';
      if (voice) {
        utterance.voice = voice;
      }
      utterance.rate = slow ? 0.72 : 0.98;
      utterance.pitch = 1.0;

      utterance.onstart = () => {
        if (onStart) onStart();
      };
      utterance.onend = () => {
        if (onEnd) onEnd();
      };
      utterance.onerror = () => {
        if (onEnd) onEnd();
        if (!voice) {
          notifyUnavailable(
            isEnglish
              ? 'No English voice installed on this device; showing text fallback.'
              : 'No Serbian voice installed on this device; showing text fallback.'
          );
        }
      };

      window.speechSynthesis.speak(utterance);

      if (!voice) {
        notifyUnavailable(
          isEnglish
            ? 'No English ("en") voice detected; using browser fallback.'
            : 'No Serbian ("sr-RS") voice detected; using browser fallback.'
        );
      }
    } catch {
      if (onEnd) onEnd();
      notifyUnavailable('Audio playback unavailable.');
    }
  };

  const speakEnglish = (text, opts = {}) => speak(text, { ...opts, lang: 'en' });

  return { supported, findVoice, findSerbianVoice, findEnglishVoice, getVoices, speak, speakEnglish };
}
