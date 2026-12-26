"use client";

import { usePortfolioNavigation } from "@/components/navigation/usePortfolioNavigation";
import { useRouter } from "next/navigation";
import { useLayoutEffect, useRef, type PointerEvent } from "react";

import { navigationIcons } from "./navigation-icons";
import { wrapIndex } from "./semi-wheel/semi-wheel.rotation";
import styles from "./NavigationTape.module.css";

import { navigationItems as sections } from "@/config/navigation";

const count = sections.length;
const wrap = (index: number) => wrapIndex(index, count);

type Drag = { id: number; start: number; width: number; moved: boolean };

export function NavigationTape() {
  const { items: navigationItems, active: current, es, SectionLink } = usePortfolioNavigation();
  const router = useRouter();
  const active = Math.max(0, current);
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef<Drag | null>(null);
  const suppressClick = useRef(false);
  const previous = useRef(active);
  const offset = useRef(0);
  const pending = useRef<number | null>(null);

  function snap(shift: number) {
    const strip = track.current;
    if (!strip) return;
    const start = offset.current + shift;
    strip.style.transform = "";
    offset.current = 0;
    pending.current = null;
    if (start && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      strip.animate([
        { transform: `translateX(${start * 100 / count}%)` },
        { transform: "translateX(0)" },
      ], { duration: 180, easing: "ease-out" });
    }
  }

  // After a URL change, rebase the links and animate only the remaining
  // distance. For taps and browser history take the shortest path.
  useLayoutEffect(() => {
    const delta = active - previous.current;
    const steps = pending.current;
    const shift = steps !== null && wrap(previous.current + steps) === active
      ? steps
      : delta - Math.round(delta / count) * count;
    previous.current = active;
    drag.current = null;
    snap(shift);
  }, [active]);

  function start(event: PointerEvent<HTMLElement>) {
    if (!event.isPrimary || event.button !== 0 || drag.current) return;
    suppressClick.current = false;
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    track.current?.getAnimations().forEach(animation => animation.cancel());
    drag.current = {
      id: event.pointerId, start: event.clientX,
      width: event.currentTarget.clientWidth / count, moved: false,
    };
  }

  function move(event: PointerEvent<HTMLElement>) {
    const gesture = drag.current;
    if (!gesture || gesture.id !== event.pointerId) return;
    const distance = event.clientX - gesture.start;
    if (!gesture.moved) {
      if (Math.abs(distance) < 7) return;
      gesture.moved = true;
      suppressClick.current = true;
      try {
        event.currentTarget.setPointerCapture(event.pointerId);
      } catch {
        // On touch devices implicit capture can still deliver the gesture.
      }
    }
    offset.current = (distance / gesture.width) % count;
    if (track.current) {
      track.current.style.transform = `translateX(${offset.current * 100 / count}%)`;
    }
  }

  function finish(event: PointerEvent<HTMLElement>, cancelled = false) {
    const gesture = drag.current;
    if (!gesture || gesture.id !== event.pointerId) return;
    drag.current = null;
    if (!gesture.moved) return;
    const distance = (gesture.start - event.clientX) / gesture.width;
    const shift = cancelled ? 0 : Math.round(distance % count);
    const target = wrap(active + shift);
    if (target === active) snap(shift);
    else {
      pending.current = shift;
      if (es) window.location.hash = navigationItems[target].href;
      else router.push(navigationItems[target].href);
    }
  }

  // Only the central run has links. Its neighbours fill exposed edges
  // while dragging and never enter the tab order or accessibility tree.
  const items = navigationItems.map((_, slot) => navigationItems[wrap(active + slot - 1)]);
  return (
    <nav
      lang={es ? "es" : "en"}
      aria-label={es ? "Navegación principal" : "Primary navigation"}
      className={styles.tape}
      onPointerDown={start}
      onPointerMove={move}
      onPointerUp={event => finish(event)}
      onPointerCancel={event => finish(event, true)}
      onLostPointerCapture={event => {
        if (event.target === event.currentTarget) finish(event, true);
      }}
      onPointerLeave={event => {
        if (!event.currentTarget.hasPointerCapture(event.pointerId)) finish(event, true);
      }}
      onClickCapture={event => {
        if (suppressClick.current && event.detail) {
          event.preventDefault();
          event.stopPropagation();
        }
      }}
    >
      <div ref={track} className={styles.track}>
        {[-1, 0, 1].map(copy => (
          <div key={copy} className={styles.run} aria-hidden={copy !== 0 || undefined}>
            {items.map((item, slot) => {
              const Icon = navigationIcons[item.id];
              const content = <><Icon aria-hidden="true" size={21} />{item.label}</>;
              if (copy) return <span key={item.id}>{content}</span>;
              return (
                <SectionLink
                  key={item.id}
                  href={item.href}
                  draggable={false}
                  aria-current={current >= 0 && slot === 1 ? "page" : undefined}
                  onKeyDown={event => {
                    if (event.altKey || event.metaKey || event.ctrlKey) return;
                    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
                    event.preventDefault();
                    const next = wrap(slot + (event.key === "ArrowRight" ? 1 : -1));
                    event.currentTarget.parentElement?.querySelectorAll("a")[next].focus();
                  }}
                >
                  {content}
                </SectionLink>
              );
            })}
          </div>
        ))}
      </div>
    </nav>
  );
}
