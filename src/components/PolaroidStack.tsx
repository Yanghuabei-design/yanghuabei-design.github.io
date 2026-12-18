import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
} from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Pause,
  Play,
} from 'lucide-react';
import type { MateEntry } from '../data/mates';

interface PolaroidStackProps {
  mates: MateEntry[];
  autoPlayIntervalMs?: number;
}

interface Pose {
  x: number;
  y: number;
  rotate: number;
  scale: number;
  opacity: number;
  zIndex: number;
}

type ShufflePhase =
  | {
      cardId: string;
      type: 'exit-left';
      stage: 'out' | 'tuck';
    }
  | {
      cardId: string;
      type: 'enter-left';
      stage: 'prep' | 'in';
    }
  | null;

const AUTO_INTERVAL_DEFAULT = 4000;
const SWIPE_THRESHOLD_DESKTOP = 72;
const SWIPE_THRESHOLD_MOBILE = 46;

function computeInitials(name: string, explicit?: string): string {
  if (explicit && explicit.trim()) return explicit.trim().toUpperCase();
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '??';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

/**
 * Computes organic resting Polaroid stack pose for any deck size N.
 * Top card (depth 0) is completely horizontal for effortless reading;
 * underlying cards peek out with restrained ±3.6° to ±5.8° angles.
 */
function getStackPose(
  depth: number,
  total: number,
  cardIdx: number,
  isMobile: boolean
): Pose {
  const s = isMobile ? 0.52 : 1;
  const micro = ((cardIdx % 3) - 1) * 0.32;

  if (depth === 0) {
    return {
      x: 0,
      y: 0,
      rotate: 0,
      scale: 1,
      opacity: 1,
      zIndex: total + 6,
    };
  }
  if (depth === 1) {
    return {
      x: -12 * s,
      y: 8 * s,
      rotate: -3.9 + micro,
      scale: 0.986,
      opacity: 0.96,
      zIndex: total + 4,
    };
  }
  if (depth === 2) {
    return {
      x: 14 * s,
      y: 14 * s,
      rotate: 4.8 + micro,
      scale: 0.972,
      opacity: 0.92,
      zIndex: total + 3,
    };
  }
  if (depth === 3) {
    return {
      x: -8 * s,
      y: 19 * s,
      rotate: -5.6 + micro,
      scale: 0.958,
      opacity: 0.88,
      zIndex: total + 2,
    };
  }
  return {
    x: 6 * s,
    y: 21 * s,
    rotate: 3.8,
    scale: 0.945,
    opacity: depth === 4 ? 0.45 : 0,
    zIndex: Math.max(1, total - depth + 1),
  };
}

export function PolaroidStack({
  mates,
  autoPlayIntervalMs = AUTO_INTERVAL_DEFAULT,
}: PolaroidStackProps) {
  const total = mates.length;
  const prefersReducedMotion = Boolean(useReducedMotion());

  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [isCardHovered, setIsCardHovered] = useState(false);
  const [isKeyboardFocused, setIsKeyboardFocused] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const [isTabHidden, setIsTabHidden] = useState(false);
  const [isManuallyPaused, setIsManuallyPaused] = useState(prefersReducedMotion);
  const [timerResetTick, setTimerResetTick] = useState(0);

  // Live pointer drag state on top card
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [shuffle, setShuffle] = useState<ShufflePhase>(null);

  const sectionObserverRef = useRef<HTMLDivElement>(null);
  const lastInputWasKeyboardRef = useRef(false);
  const remainingMsRef = useRef(autoPlayIntervalMs);
  const pointerStateRef = useRef<{
    pointerId: number | null;
    startX: number;
    startY: number;
    captured: boolean;
    movedBeyondClick: boolean;
  }>({
    pointerId: null,
    startX: 0,
    startY: 0,
    captured: false,
    movedBeyondClick: false,
  });
  const suppressLinkClickRef = useRef(false);
  const isAnimatingRef = useRef(false);
  const timeoutsRef = useRef<number[]>([]);

  // Distinguish Tab keyboard navigation from mouse/touch clicks so clicking buttons/cards never freezes auto-play
  useEffect(() => {
    const onKeyDownGlobal = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Tab') {
        lastInputWasKeyboardRef.current = true;
      }
    };
    const onPointerDownGlobal = () => {
      lastInputWasKeyboardRef.current = false;
      setIsKeyboardFocused(false);
    };
    window.addEventListener('keydown', onKeyDownGlobal, true);
    window.addEventListener('pointerdown', onPointerDownGlobal, true);
    return () => {
      window.removeEventListener('keydown', onKeyDownGlobal, true);
      window.removeEventListener('pointerdown', onPointerDownGlobal, true);
    };
  }, []);

  // Sync reduced-motion preference on mount/change
  useEffect(() => {
    if (prefersReducedMotion) {
      setIsManuallyPaused(true);
    }
  }, [prefersReducedMotion]);

  // Responsive offset factor
  useEffect(() => {
    const updateViewport = () => setIsMobile(window.innerWidth < 640);
    updateViewport();
    window.addEventListener('resize', updateViewport, { passive: true });
    return () => window.removeEventListener('resize', updateViewport);
  }, []);

  // Viewport visibility observer (pause auto-play when scrolled away)
  useEffect(() => {
    const node = sectionObserverRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setIsInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Browser tab visibility listener (pause auto-play when tab in background)
  useEffect(() => {
    const onVisibility = () => setIsTabHidden(document.hidden);
    onVisibility();
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  // Cleanup animation timers on unmount
  useEffect(() => {
    return () => {
      timeoutsRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const clearScheduledTimers = useCallback(() => {
    timeoutsRef.current.forEach((id) => window.clearTimeout(id));
    timeoutsRef.current = [];
  }, []);

  const goNext = useCallback(
    (isManual = false) => {
      if (total <= 1 || isAnimatingRef.current) return;
      remainingMsRef.current = autoPlayIntervalMs;
      if (isManual) setTimerResetTick((t) => t + 1);

      const outgoingCard = mates[activeIndex];
      const nextIdx = (activeIndex + 1) % total;

      if (prefersReducedMotion) {
        setDragOffset({ x: 0, y: 0 });
        setActiveIndex(nextIdx);
        return;
      }

      isAnimatingRef.current = true;
      clearScheduledTimers();
      setDragOffset({ x: 0, y: 0 });
      setActiveIndex(nextIdx);
      setShuffle({ cardId: outgoingCard.id, type: 'exit-left', stage: 'out' });

      const t1 = window.setTimeout(() => {
        setShuffle({ cardId: outgoingCard.id, type: 'exit-left', stage: 'tuck' });
      }, 225);

      const t2 = window.setTimeout(() => {
        setShuffle(null);
        isAnimatingRef.current = false;
      }, 485);

      timeoutsRef.current.push(t1, t2);
    },
    [
      activeIndex,
      autoPlayIntervalMs,
      clearScheduledTimers,
      mates,
      prefersReducedMotion,
      total,
    ]
  );

  const goPrev = useCallback(
    (isManual = true) => {
      if (total <= 1 || isAnimatingRef.current) return;
      remainingMsRef.current = autoPlayIntervalMs;
      if (isManual) setTimerResetTick((t) => t + 1);

      const prevIdx = (activeIndex - 1 + total) % total;
      const incomingCard = mates[prevIdx];

      if (prefersReducedMotion) {
        setDragOffset({ x: 0, y: 0 });
        setActiveIndex(prevIdx);
        return;
      }

      isAnimatingRef.current = true;
      clearScheduledTimers();
      setDragOffset({ x: 0, y: 0 });
      setShuffle({ cardId: incomingCard.id, type: 'enter-left', stage: 'prep' });
      setActiveIndex(prevIdx);

      const t1 = window.setTimeout(() => {
        setShuffle({ cardId: incomingCard.id, type: 'enter-left', stage: 'in' });
      }, 24);

      const t2 = window.setTimeout(() => {
        setShuffle(null);
        isAnimatingRef.current = false;
      }, 485);

      timeoutsRef.current.push(t1, t2);
    },
    [
      activeIndex,
      autoPlayIntervalMs,
      clearScheduledTimers,
      mates,
      prefersReducedMotion,
      total,
    ]
  );

  const goToIndex = useCallback(
    (targetIdx: number) => {
      if (
        total <= 1 ||
        targetIdx === activeIndex ||
        targetIdx < 0 ||
        targetIdx >= total ||
        isAnimatingRef.current
      ) {
        return;
      }
      if (targetIdx === (activeIndex + 1) % total) {
        goNext(true);
        return;
      }
      if (targetIdx === (activeIndex - 1 + total) % total) {
        goPrev(true);
        return;
      }

      remainingMsRef.current = autoPlayIntervalMs;
      setTimerResetTick((t) => t + 1);
      if (prefersReducedMotion) {
        setActiveIndex(targetIdx);
        return;
      }

      const outgoingCard = mates[activeIndex];
      isAnimatingRef.current = true;
      clearScheduledTimers();
      setDragOffset({ x: 0, y: 0 });
      setActiveIndex(targetIdx);
      setShuffle({ cardId: outgoingCard.id, type: 'exit-left', stage: 'out' });

      const t1 = window.setTimeout(() => {
        setShuffle({ cardId: outgoingCard.id, type: 'exit-left', stage: 'tuck' });
      }, 225);

      const t2 = window.setTimeout(() => {
        setShuffle(null);
        isAnimatingRef.current = false;
      }, 485);

      timeoutsRef.current.push(t1, t2);
    },
    [
      activeIndex,
      autoPlayIntervalMs,
      clearScheduledTimers,
      goNext,
      goPrev,
      mates,
      prefersReducedMotion,
      total,
    ]
  );

  // Reset remaining cycle time whenever active card or manual reset tick changes
  useEffect(() => {
    remainingMsRef.current = autoPlayIntervalMs;
  }, [activeIndex, timerResetTick, autoPlayIntervalMs]);

  // Auto-play 4s rotation with smart pause & remaining-time resume
  const shouldAutoPlay =
    total > 1 &&
    !isManuallyPaused &&
    !isCardHovered &&
    !isKeyboardFocused &&
    !isDragging &&
    isInView &&
    !isTabHidden;

  useEffect(() => {
    if (!shouldAutoPlay) return;
    const startedAt = performance.now();
    const delay = Math.max(250, remainingMsRef.current);

    const timerId = window.setTimeout(() => {
      remainingMsRef.current = autoPlayIntervalMs;
      goNext(false);
    }, delay);

    return () => {
      window.clearTimeout(timerId);
      const elapsed = performance.now() - startedAt;
      remainingMsRef.current = Math.max(250, delay - elapsed);
    };
  }, [shouldAutoPlay, autoPlayIntervalMs, goNext, activeIndex, timerResetTick]);

  // Pointer drag handlers on the top card
  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (total <= 1 || isAnimatingRef.current) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;

    pointerStateRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      captured: false,
      movedBeyondClick: false,
    };
    suppressLinkClickRef.current = false;
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const st = pointerStateRef.current;
    if (st.pointerId === null || e.pointerId !== st.pointerId) return;

    const dx = e.clientX - st.startX;
    const dy = e.clientY - st.startY;

    if (!st.movedBeyondClick) {
      if (Math.hypot(dx, dy) < 6) return;
      if (Math.abs(dy) > Math.abs(dx) * 1.25 && e.pointerType !== 'mouse') {
        st.pointerId = null;
        return;
      }
      st.movedBeyondClick = true;
      suppressLinkClickRef.current = true;
      setIsDragging(true);
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
        st.captured = true;
      } catch {
        // Ignore if capture unsupported
      }
    }

    setDragOffset({ x: dx, y: dy * 0.18 });
  };

  const finishPointerGesture = (e: PointerEvent<HTMLDivElement>) => {
    const st = pointerStateRef.current;
    if (st.pointerId === null || e.pointerId !== st.pointerId) return;

    const dx = e.clientX - st.startX;
    const wasDragging = st.movedBeyondClick;

    if (st.captured) {
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore
      }
    }

    pointerStateRef.current = {
      pointerId: null,
      startX: 0,
      startY: 0,
      captured: false,
      movedBeyondClick: false,
    };
    setIsDragging(false);

    if (!wasDragging) {
      setDragOffset({ x: 0, y: 0 });
      return;
    }

    const threshold = isMobile ? SWIPE_THRESHOLD_MOBILE : SWIPE_THRESHOLD_DESKTOP;
    if (dx <= -threshold) {
      goNext(true);
    } else if (dx >= threshold) {
      goPrev(true);
    } else {
      setDragOffset({ x: 0, y: 0 });
    }

    window.setTimeout(() => {
      suppressLinkClickRef.current = false;
    }, 80);
  };

  const handleLinkClickCapture = (e: MouseEvent<HTMLAnchorElement>) => {
    if (suppressLinkClickRef.current) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext(true);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev(true);
    }
  };

  if (total === 0) return null;

  return (
    <div
      ref={sectionObserverRef}
      onFocusCapture={() => {
        if (lastInputWasKeyboardRef.current) {
          setIsKeyboardFocused(true);
        }
      }}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsKeyboardFocused(false);
        }
      }}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label="Mates Polaroid Stack — Use Left and Right arrow keys to browse"
      className="relative mx-auto max-w-[920px] flex flex-col items-center focus:outline-none focus-visible:ring-1 focus-visible:ring-[#9DB8C0]/40 rounded-sm py-2"
    >
      {/* Main Stack Stage + Flanking Subtle Prev/Next Arrows */}
      <div className="relative w-full flex items-center justify-center">
        {/* Desktop Left Arrow */}
        {total > 1 && (
          <button
            type="button"
            onClick={() => goPrev(true)}
            aria-label="Previous friend card"
            className="hidden md:flex shrink-0 mr-7 lg:mr-10 w-10 h-10 items-center justify-center border border-[rgba(180,200,205,0.16)] bg-[#11191E]/70 text-[#929FA2] hover:text-[#E5E8E6] hover:border-[#9DB8C0]/45 transition-all duration-300 cursor-pointer focus:outline-none focus-visible:border-[#9DB8C0]"
          >
            <ChevronLeft className="w-4 h-4 stroke-[1.4]" />
          </button>
        )}

        {/* Fixed-Height Horizontal Polaroid Deck Container — Hovering directly on the cards pauses reading */}
        <div
          onMouseEnter={() => setIsCardHovered(true)}
          onMouseLeave={() => setIsCardHovered(false)}
          className="relative w-full max-w-[346px] sm:max-w-[560px] md:max-w-[650px] h-[204px] sm:h-[296px] md:h-[332px] my-4 sm:my-6 select-none"
        >
          {mates.map((mate, idx) => {
            const depth = (idx - activeIndex + total) % total;
            const isTop = depth === 0;
            const basePose = getStackPose(depth, total, idx, isMobile);

            let targetPose: Pose = basePose;
            let customTransition: object = prefersReducedMotion
              ? { duration: 0.12 }
              : {
                  type: 'spring',
                  stiffness: 290,
                  damping: 27,
                  mass: 0.9,
                };

            if (shuffle && shuffle.cardId === mate.id) {
              if (shuffle.type === 'exit-left') {
                if (shuffle.stage === 'out') {
                  targetPose = {
                    x: isMobile ? -185 : -270,
                    y: -6,
                    rotate: -9,
                    scale: 0.955,
                    opacity: 0,
                    zIndex: total + 14,
                  };
                  customTransition = {
                    duration: 0.22,
                    ease: [0.32, 0, 0.67, 0],
                  };
                } else {
                  targetPose = basePose;
                  customTransition = {
                    duration: 0.25,
                    ease: [0.22, 1, 0.36, 1],
                  };
                }
              } else if (shuffle.type === 'enter-left') {
                if (shuffle.stage === 'prep') {
                  targetPose = {
                    x: isMobile ? -175 : -250,
                    y: -4,
                    rotate: -8.5,
                    scale: 0.96,
                    opacity: 0,
                    zIndex: total + 14,
                  };
                  customTransition = { duration: 0 };
                } else {
                  targetPose = {
                    ...basePose,
                    zIndex: total + 14,
                  };
                  customTransition = {
                    type: 'spring',
                    stiffness: 280,
                    damping: 26,
                  };
                }
              }
            } else if (isTop && isDragging) {
              const dragRot = Math.max(-11, Math.min(11, dragOffset.x * 0.042));
              targetPose = {
                x: dragOffset.x,
                y: dragOffset.y,
                rotate: dragRot,
                scale: 1.008,
                opacity: 1,
                zIndex: total + 12,
              };
              customTransition = { duration: 0 };
            }

            const initials = computeInitials(mate.name, mate.initials);
            const frameLabel = `${String(idx + 1).padStart(2, '0')} / ${String(
              total
            ).padStart(2, '0')}`;

            return (
              <motion.article
                key={mate.id}
                aria-hidden={!isTop}
                onPointerDown={isTop ? handlePointerDown : undefined}
                onPointerMove={isTop ? handlePointerMove : undefined}
                onPointerUp={isTop ? finishPointerGesture : undefined}
                onPointerCancel={isTop ? finishPointerGesture : undefined}
                initial={false}
                animate={{
                  x: targetPose.x,
                  y: targetPose.y,
                  rotate: targetPose.rotate,
                  scale: targetPose.scale,
                  opacity: targetPose.opacity,
                }}
                transition={customTransition}
                style={{
                  zIndex: targetPose.zIndex,
                  pointerEvents: isTop ? 'auto' : 'none',
                  touchAction: isTop ? 'pan-y' : 'none',
                }}
                className={`absolute inset-0 rounded-[3px] bg-[#ECE9E1] border border-[#D4D0C5] overflow-hidden flex ${
                  isTop
                    ? 'shadow-[0_22px_48px_-14px_rgba(0,0,0,0.72),0_6px_16px_rgba(0,0,0,0.42)] cursor-grab active:cursor-grabbing'
                    : 'shadow-[0_14px_30px_-10px_rgba(0,0,0,0.58),0_3px_8px_rgba(0,0,0,0.32)]'
                }`}
              >
                {/* Subtle Paper Fiber Grain Overlay */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-[0.045] mix-blend-multiply"
                  style={{
                    backgroundImage:
                      "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 160 160' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='p'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23p)'/%3E%3C/svg%3E\")",
                  }}
                />

                {/* Subtle Back-Card Paper Dimming for Natural Layer Depth */}
                {!isTop && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[#182126]/[0.06]"
                  />
                )}

                {/* Left ~38%: Archival Portrait Print Window */}
                <div className="relative w-[38%] h-full p-2.5 sm:p-4 pr-1 sm:pr-2 shrink-0">
                  <div
                    style={{ scale: mate.portraitScale }}
                    className="relative w-full h-full rounded-[1.5px] overflow-hidden bg-[#222D33] shadow-[inset_0_0_0_1px_rgba(18,25,30,0.16)]"
                  >
                    {mate.image ? (
                      <>
                        <img
                          src={mate.image}
                          style={mate.portraitCrop && {
                            scale: mate.portraitCrop.zoom,
                            transformOrigin: mate.portraitCrop.origin,
                          }}
                          alt={mate.name}
                          draggable={false}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover object-top contrast-[1.02] saturate-[0.93] select-none pointer-events-none"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 shadow-[inset_0_0_18px_rgba(15,20,24,0.18)]"
                        />
                      </>
                    ) : (
                      <div className="relative w-full h-full bg-gradient-to-br from-[#232F36] via-[#1B252B] to-[#131B20] flex flex-col items-center justify-center p-3 text-center select-none">
                        <span
                          aria-hidden="true"
                          className="absolute top-2.5 left-2.5 w-2 h-2 border-t border-l border-[#9DB8C0]/35"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute top-2.5 right-2.5 w-2 h-2 border-t border-r border-[#9DB8C0]/35"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute bottom-2.5 left-2.5 w-2 h-2 border-b border-l border-[#9DB8C0]/35"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute bottom-2.5 right-2.5 w-2 h-2 border-b border-r border-[#9DB8C0]/35"
                        />
                        <span className="font-display text-2xl sm:text-3xl font-light tracking-[0.2em] text-[#E5E8E6]/88">
                          {initials}
                        </span>
                        <span className="mt-1.5 font-display text-[8px] sm:text-[9px] tracking-[0.22em] uppercase text-[#9DB8C0]/60">
                          Portrait
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right ~62%: Personal Note & Editorial Metadata */}
                <div className="relative z-10 w-[62%] h-full px-3.5 py-3 sm:px-6 sm:py-5 md:px-7 md:py-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-[9px] sm:text-[10.5px] tracking-[0.14em] uppercase text-[#56676E] text-balance">
                        {mate.relationship}
                      </span>
                      <span className="shrink-0 font-display text-[9px] sm:text-[10px] tracking-[0.18em] text-[#848C8E]">
                        {frameLabel}
                      </span>
                    </div>

                    <h3 className="mt-0.5 sm:mt-1.5 font-display text-[17px] sm:text-[23px] md:text-[25px] font-normal tracking-[0.02em] text-[#141C20] leading-tight">
                      {mate.name}
                    </h3>
                  </div>

                  <p className="font-serif italic text-[13px] sm:text-[17.5px] md:text-[18.5px] leading-[1.38] sm:leading-[1.52] text-[#263237] line-clamp-3 sm:line-clamp-4">
                    “{mate.note}”
                  </p>

                  <div className="pt-2 sm:pt-3 border-t border-[#182227]/12 flex items-center justify-between gap-2">
                    <a
                      href={mate.homepage}
                      target="_blank"
                      rel="noopener noreferrer"
                      tabIndex={isTop ? 0 : -1}
                      onClickCapture={handleLinkClickCapture}
                      className="group/link inline-flex items-center gap-1.5 font-display text-[10px] sm:text-[11.5px] tracking-[0.16em] uppercase text-[#33525E] hover:text-[#0E171B] transition-colors duration-200 focus:outline-none focus-visible:underline"
                    >
                      <span>Homepage</span>
                      <ExternalLink className="w-3 h-3 sm:w-3.5 sm:h-3.5 stroke-[1.6] transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                    </a>

                    <span
                      aria-hidden="true"
                      className="hidden sm:inline-block h-[1px] w-6 bg-[#182227]/18"
                    />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Desktop Right Arrow */}
        {total > 1 && (
          <button
            type="button"
            onClick={() => goNext(true)}
            aria-label="Next friend card"
            className="hidden md:flex shrink-0 ml-7 lg:ml-10 w-10 h-10 items-center justify-center border border-[rgba(180,200,205,0.16)] bg-[#11191E]/70 text-[#929FA2] hover:text-[#E5E8E6] hover:border-[#9DB8C0]/45 transition-all duration-300 cursor-pointer focus:outline-none focus-visible:border-[#9DB8C0]"
          >
            <ChevronRight className="w-4 h-4 stroke-[1.4]" />
          </button>
        )}
      </div>

      {/* Bottom Controls: Mobile Prev/Next + Pagination Dots (with Live Progress Fill) + Pause/Play */}
      {total > 1 && (
        <div className="mt-5 sm:mt-6 flex items-center justify-center gap-4">
          {/* Mobile Left Arrow */}
          <button
            type="button"
            onClick={() => goPrev(true)}
            aria-label="Previous friend card"
            className="md:hidden w-8 h-8 flex items-center justify-center border border-[rgba(180,200,205,0.16)] bg-[#11191E]/70 text-[#929FA2] hover:text-[#E5E8E6] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5 stroke-[1.5]" />
          </button>

          {/* Minimalist Dots with Live 4s Progress Capsule */}
          <div
            role="tablist"
            aria-label="Select friend card"
            className="flex items-center gap-2.5"
          >
            {mates.map((mate, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={mate.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`Show ${mate.name}`}
                  onClick={() => goToIndex(idx)}
                  className="group p-1 focus:outline-none cursor-pointer"
                >
                  {isCurrent ? (
                    <span className="relative block w-6 h-1.5 rounded-full bg-[#68777C]/35 overflow-hidden">
                      {isManuallyPaused ? (
                        <span className="block w-full h-full bg-[#E5E8E6]" />
                      ) : (
                        <span
                          key={`${activeIndex}-${timerResetTick}`}
                          style={{
                            animationDuration: `${autoPlayIntervalMs}ms`,
                            animationPlayState: shouldAutoPlay
                              ? 'running'
                              : 'paused',
                          }}
                          className="polaroid-dot-progress block w-full h-full bg-[#E5E8E6]"
                        />
                      )}
                    </span>
                  ) : (
                    <span className="block w-1.5 h-1.5 rounded-full bg-[#68777C]/55 group-hover:bg-[#9DB8C0] transition-colors duration-300" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Mobile Right Arrow */}
          <button
            type="button"
            onClick={() => goNext(true)}
            aria-label="Next friend card"
            className="md:hidden w-8 h-8 flex items-center justify-center border border-[rgba(180,200,205,0.16)] bg-[#11191E]/70 text-[#929FA2] hover:text-[#E5E8E6] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-3.5 h-3.5 stroke-[1.5]" />
          </button>

          {/* Subtle Divider + Auto-Rotation Pause / Play Toggle */}
          <span
            aria-hidden="true"
            className="h-3 w-[1px] bg-[rgba(180,200,205,0.16)]"
          />

          <button
            type="button"
            onClick={() => {
              remainingMsRef.current = autoPlayIntervalMs;
              setTimerResetTick((t) => t + 1);
              setIsManuallyPaused((prev) => !prev);
            }}
            aria-label={
              isManuallyPaused ? 'Resume auto-rotation' : 'Pause auto-rotation'
            }
            title={
              isManuallyPaused ? 'Resume auto-rotation' : 'Pause auto-rotation'
            }
            className="inline-flex items-center gap-1.5 px-2 py-1 text-[10px] font-display tracking-[0.18em] uppercase text-[#68777C] hover:text-[#9DB8C0] transition-colors cursor-pointer focus:outline-none focus-visible:text-[#E5E8E6]"
          >
            {isManuallyPaused ? (
              <>
                <Play className="w-3 h-3 stroke-[1.5]" />
                <span className="hidden sm:inline">Play</span>
              </>
            ) : (
              <>
                <Pause className="w-3 h-3 stroke-[1.5]" />
                <span className="hidden sm:inline">Pause</span>
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
