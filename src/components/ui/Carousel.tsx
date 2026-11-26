"use client";

import { Children, useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

type CarouselProps = {
  children: ReactNode;
  /** Accessible name, e.g. "Projects". */
  label: string;
  /** Word used in slide labels and the status line, e.g. "project". */
  itemName?: string;
  className?: string;
};

/**
 * Horizontal carousel built on native scroll-snap (touch swipe and snapping come from the browser).
 * Adds: arrow buttons, mouse drag, keyboard (← → Home End), position dots, and a screen-reader status.
 * Cards per view: 1 on mobile, 2 from 768px, 3 from 1280px (set with --per-view below).
 */
export function Carousel({ children, label, itemName = "item", className = "" }: CarouselProps) {
  const slides = Children.toArray(children);
  const count = slides.length;
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [perView, setPerView] = useState(1);
  const drag = useRef({ active: false, startX: 0, startScroll: 0, moved: false, lastX: 0, lastT: 0, v: 0 });
  const restoreSnap = useRef<number | undefined>(undefined);
  const [dragging, setDragging] = useState(false);

  const maxIndex = Math.max(0, count - perView);

  const step = useCallback(() => {
    const track = trackRef.current;
    const first = track?.children[0] as HTMLElement | undefined;
    if (!track || !first) return 1;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return first.offsetWidth + gap;
  }, []);

  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const s = step();
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    setPerView(Math.max(1, Math.round((track.clientWidth + gap) / s)));
    setIndex(Math.round(track.scrollLeft / s));
  }, [step]);

  useEffect(() => {
    measure();
    const track = trackRef.current;
    if (!track) return;
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    return () => ro.disconnect();
  }, [measure]);

  const goTo = useCallback(
    (i: number) => {
      const track = trackRef.current;
      if (!track) return;
      const target = Math.min(Math.max(i, 0), maxIndex);
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      track.scrollTo({ left: target * step(), behavior: reduce ? "auto" : "smooth" });
    },
    [maxIndex, step],
  );

  const onScroll = () => {
    const track = trackRef.current;
    if (!track || drag.current.active) return;
    setIndex(Math.min(Math.round(track.scrollLeft / step()), maxIndex));
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const keys: Record<string, number> = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: maxIndex };
    if (!(e.key in keys)) return;
    e.preventDefault();
    goTo(keys[e.key]);
  };

  // Mouse drag (touch and trackpads already scroll natively).
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const track = trackRef.current;
    if (!track) return;
    window.clearTimeout(restoreSnap.current);
    drag.current = { active: true, startX: e.clientX, startScroll: track.scrollLeft, moved: false, lastX: e.clientX, lastT: e.timeStamp, v: 0 };

    const onMove = (ev: PointerEvent) => {
      const d = drag.current;
      const dx = ev.clientX - d.startX;
      if (!d.moved && Math.abs(dx) > 5) {
        d.moved = true;
        track.style.scrollSnapType = "none";
        track.style.scrollBehavior = "auto";
        setDragging(true);
      }
      if (!d.moved) return;
      const dt = Math.max(1, ev.timeStamp - d.lastT);
      d.v = (ev.clientX - d.lastX) / dt;
      d.lastX = ev.clientX;
      d.lastT = ev.timeStamp;
      track.scrollLeft = d.startScroll - dx;
    };
    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      const d = drag.current;
      d.active = false;
      setDragging(false);
      if (!d.moved) return;
      // Snap to the nearest card, nudged by flick direction.
      const s = step();
      const raw = track.scrollLeft / s;
      const target = Math.abs(d.v) > 0.3 ? (d.v < 0 ? Math.ceil(raw) : Math.floor(raw)) : Math.round(raw);
      goTo(target);
      restoreSnap.current = window.setTimeout(() => {
        track.style.scrollSnapType = "";
        track.style.scrollBehavior = "";
      }, 450);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  };

  // A drag must not count as a click on the card link underneath.
  const onClickCapture = (e: React.MouseEvent) => {
    if (drag.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      drag.current.moved = false;
    }
  };

  const first = index + 1;
  const last = Math.min(index + perView, count);

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label} className={className}>
      {/* W3C APG carousel pattern: a focusable group of slides, each slide a labelled group. */}
      <div
        ref={trackRef}
        tabIndex={0}
        role="group"
        aria-label={`${label}: use the left and right arrow keys to browse`}
        onScroll={onScroll}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onClickCapture={onClickCapture}
        onDragStart={(e) => e.preventDefault()}
        className={`relative flex snap-x snap-mandatory gap-[var(--gap)] overflow-x-auto overscroll-x-contain rounded-[1.6rem] [--gap:1.25rem] [--per-view:1] [scrollbar-width:none] md:[--per-view:2] lg:[--gap:1.75rem] xl:[--per-view:3] [&::-webkit-scrollbar]:hidden ${
          dragging ? "cursor-grabbing select-none" : "cursor-grab"
        }`}
      >
        {slides.map((slide, i) => (
          <div
            key={i}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}`}
            className="flex w-[calc((100%-(var(--per-view)-1)*var(--gap))/var(--per-view))] flex-none snap-start"
          >
            {slide}
          </div>
        ))}
      </div>

      {/* Controls */}
      <div className="mt-8 flex items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <p className="type-label hidden whitespace-nowrap tabular-nums text-muted sm:block" aria-hidden>
            <span className="text-cream">{String(first).padStart(2, "0")}</span>
            {last > first && <>–{String(last).padStart(2, "0")}</>} / {String(count).padStart(2, "0")}
          </p>
          <div className="flex items-center gap-1" role="group" aria-label="Choose position">
            {Array.from({ length: maxIndex + 1 }, (_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Go to ${itemName} ${i + 1}`}
                aria-current={i === index ? "true" : undefined}
                className="group flex h-6 min-w-6 items-center justify-center"
              >
                <span
                  className={`block h-1 rounded-full transition-all duration-300 ${
                    i === index ? "w-7 bg-orange" : "w-2.5 bg-line group-hover:bg-muted"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-3">
          <ArrowButton direction="prev" disabled={index <= 0} onClick={() => goTo(index - 1)} />
          <ArrowButton direction="next" disabled={index >= maxIndex} onClick={() => goTo(index + 1)} />
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {itemName}s {first} to {last} of {count}
      </p>
    </div>
  );
}

function ArrowButton({ direction, disabled, onClick }: { direction: "prev" | "next"; disabled: boolean; onClick: () => void }) {
  const Icon = direction === "prev" ? ArrowLeft : ArrowRight;
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={direction === "prev" ? "Previous" : "Next"}
      className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-line text-cream transition-colors duration-200 hover:border-orange hover:bg-orange hover:text-charcoal disabled:pointer-events-none disabled:opacity-35"
    >
      <Icon className="h-4 w-4" aria-hidden />
    </button>
  );
}
