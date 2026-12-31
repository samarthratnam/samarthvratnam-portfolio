import { useEffect, useRef, useState } from "react";
import "./SplitFlapText.css";

const CHARSET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

function prefersReducedMotion() {
  return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
}

function SplitFlapText({
  text,
  flipDuration = 75,
  stagger = 24,
  flipsPerChar = 5,
  className = "",
}) {
  const rootRef = useRef(null);
  const characters = Array.from(text);
  const [shown, setShown] = useState(() => characters.map(() => " "));

  useEffect(() => {
    const root = rootRef.current;
    const timers = [];
    let cancelled = false;
    let hasAnimatedThisEntry = false;

    const clearTimers = () => {
      timers.forEach(window.clearTimeout);
      timers.length = 0;
    };

    const animate = () => {
      if (cancelled) return;
      clearTimers();
      if (prefersReducedMotion()) {
        setShown(characters);
        return;
      }

      setShown(characters.map(() => " "));
      characters.forEach((character, index) => {
        const startDelay = index * stagger;
        for (let flip = 0; flip < flipsPerChar; flip += 1) {
          timers.push(
            window.setTimeout(() => {
              if (cancelled) return;
              const glyph = CHARSET[Math.floor(Math.random() * CHARSET.length)];
              setShown((previous) =>
                previous.map((current, position) => (position === index ? glyph : current)),
              );
            }, startDelay + flipDuration * (flip + 1)),
          );
        }

        timers.push(
          window.setTimeout(() => {
            if (cancelled) return;
            setShown((previous) =>
              previous.map((current, position) => (position === index ? character : current)),
            );
          }, startDelay + flipDuration * (flipsPerChar + 1)),
        );
      });
    };

    let observer;
    if (root && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            if (hasAnimatedThisEntry) return;
            hasAnimatedThisEntry = true;
            animate();
            return;
          }

          hasAnimatedThisEntry = false;
          clearTimers();
        },
        { rootMargin: "0px 0px -8% 0px" },
      );
      observer.observe(root);
    } else {
      animate();
    }

    return () => {
      cancelled = true;
      observer?.disconnect();
      clearTimers();
    };
  }, [text, flipDuration, stagger, flipsPerChar]);

  return (
    <span
      ref={rootRef}
      className={`split-flap-text ${className}`.trim()}
      role="img"
      aria-label={text}
    >
      {shown.map((character, index) => (
        <span
          className="split-flap-text__tile"
          aria-hidden="true"
          key={`${index}-${character}`}
        >
          <span className="split-flap-text__glyph">{character === " " ? "\u00a0" : character}</span>
        </span>
      ))}
    </span>
  );
}

export default SplitFlapText;