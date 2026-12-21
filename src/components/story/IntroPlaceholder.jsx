import React from 'react';
import { INTRO_SENTENCE } from './storyContent';

/**
 * The intro statement as plain HTML, shown (prerendered and while three.js loads) until the
 * 3D scene has drawn its first frame. Size, wrapping and position mirror IntroBackdrop in
 * LogoScene.jsx, so the scene can fade in on top without the text moving. Keep them in sync.
 * There is deliberately no flat logo here: the 3D one fades in instead of swapping.
 */
export function IntroPlaceholder({ opacity = 1, hiddenFromReaders = false }) {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden bg-white dark:bg-[#0D0D0D] text-black dark:text-white"
      style={{ containerType: 'size', opacity }}
      aria-hidden={hiddenFromReaders || undefined}
    >
      <p
        className="vsm-intro-text absolute inset-x-0 mx-auto text-center font-extrabold"
        style={{
          fontSize: 'clamp(20px, min(3.6cqw, 5.8cqh), 72px)',
          lineHeight: 1.08,
          letterSpacing: '-0.035em',
          maxWidth: 'min(78cqw, 15.5em)',
          // Three lines; clamped above the scroll cue on short windows.
          top: 'min(58cqh, 100cqh - 76px - 3.24em)',
          // Canvas 'middle' text sits this much higher than a CSS line box in Geist.
          transform: 'translateY(-0.082em)'
        }}
      >
        {INTRO_SENTENCE}
      </p>
    </div>
  );
}

export default IntroPlaceholder;
