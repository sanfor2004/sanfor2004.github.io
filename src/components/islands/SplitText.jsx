'use client';

// Split Text — staggered word/char entrance that plays once when the heading
// scrolls into view (not tied to scroll position). Built on GSAP + ScrollTrigger.
// NOTE: pass the text via the `text` prop (not children) — Astro islands don't
// hand plain-text children to a hydrated React component as a string.
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import './SplitText.css';

gsap.registerPlugin(ScrollTrigger);

const SplitText = ({
  text = '',
  className = '',
  splitBy = 'words',
  stagger = 0.06,
  duration = 0.6,
  y = 24,
  ease = 'power3.out',
  start = 'top 85%'
}) => {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const pieces = el.querySelectorAll('.split-piece');
      gsap.set(pieces, { opacity: 0, y });
      const tween = gsap.to(pieces, {
        opacity: 1,
        y: 0,
        duration,
        ease,
        stagger,
        scrollTrigger: { trigger: el, start, once: true }
      });
      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
        gsap.set(pieces, { clearProps: 'all' });
      };
    });
    return () => mm.revert();
  }, [text, splitBy, stagger, duration, y, ease, start]);

  const tokens = String(text).split(/(\s+)/);

  return (
    <span ref={ref} className={`split-text ${className}`} aria-label={String(text)}>
      {tokens.map((tok, i) =>
        tok.trim() === '' ? (
          tok
        ) : (
          <span className="split-word" key={i} aria-hidden="true">
            {splitBy === 'chars'
              ? Array.from(tok).map((c, j) => (
                  <span className="split-piece" key={j}>
                    {c}
                  </span>
                ))
              : <span className="split-piece">{tok}</span>}
          </span>
        )
      )}
    </span>
  );
};

export default SplitText;
