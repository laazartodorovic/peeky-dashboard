"use client";

import { useLayoutEffect, useRef } from "react";

/** How much of a box has to be on screen before its chart draws. */
const SEEN = 0.35;
/** A box that only peeks in at the foot of the screen draws after this long, so it is never left empty. */
const WAIT = 1500;
/** A chart already on screen when the page opens starts as the poster settles, so the two never compete. */
const AFTER_POSTER = 280;
/** Longer than any chart takes to draw; the state is then taken off and the plain chart stays. */
const DONE = 1200;

/**
 * Draws a chart once, the first time the reader gets to it. The box's `data-draw` carries the state for the styles:
 * none, the finished chart, which is what a print, a capture of the whole page or a reader with no script gets;
 * "armed", its edge is on screen and the chart waits empty; "draw", it is drawing. Nothing in the box ever waits on it:
 * the words and figures are there from the start.
 */
export function useDrawn<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useLayoutEffect(() => {
    const box = ref.current;
    if (!box || !("IntersectionObserver" in window)) return;
    let timer = 0;
    let late = 0;
    const still = () => {
      window.clearTimeout(timer);
      delete box.dataset.draw;
    };
    const draw = () => {
      box.dataset.draw = "draw";
      timer = window.setTimeout(still, DONE);
    };
    const seen = () => {
      observer.disconnect();
      window.clearTimeout(timer);
      if (late) timer = window.setTimeout(draw, late);
      else draw();
    };
    const arm = () => {
      if (box.dataset.draw) return;
      box.dataset.draw = "armed";
      timer = window.setTimeout(seen, WAIT);
    };
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        if (entry.intersectionRatio >= SEEN - 0.01) seen();
        else if (entry.isIntersecting) arm();
        else {
          still();
          late = 0;
        }
      },
      { threshold: [0, SEEN] },
    );
    /* A box already on screen is armed before the first paint, so the finished chart never flashes */
    const { top, bottom } = box.getBoundingClientRect();
    if (top < window.innerHeight && bottom > 0) {
      late = AFTER_POSTER;
      arm();
    }
    observer.observe(box);
    return () => {
      observer.disconnect();
      still();
    };
  }, []);
  return ref;
}
