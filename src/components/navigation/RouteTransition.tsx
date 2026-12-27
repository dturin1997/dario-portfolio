"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { usePortfolioNavigation } from "./usePortfolioNavigation";
import { wrapIndex } from "./semi-wheel/semi-wheel.rotation";

type Motion = { position: number; release: boolean };

// Wheel degrees and screen distances all become signed sections.
export function previewSection(position: number, release = false) {
  window.dispatchEvent(new CustomEvent<Motion>("portfolio-motion", {
    detail: { position, release },
  }));
}

// Native editing, scrolling and modal controls own their gestures. Ordinary
// links and buttons can still distinguish a horizontal touch drag from a tap.
const nativeGestures = "dialog, nav, video, select, [contenteditable], input:focus, textarea:focus, input[type=range]";
const mouseControls = "a, button, input, textarea, form, summary, label, [role=button], [draggable=true]";

export function RouteTransition({ children }: { children: ReactNode }) {
  const { active, items, es } = usePortfolioNavigation();
  const pathname = usePathname();
  const router = useRouter();
  const live = useRef<HTMLDivElement>(null);
  const preview = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (active < 0) return;
    const content = live.current!;
    const stage = preview.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const pages = new Map<number, HTMLElement>();
    const abort = new AbortController();
    const { signal } = abort;
    let timer = 0;
    let frame = 0;
    let returning = false;
    let suppressTouchClick = false;
    let position = 0;
    let pointer: { id: number; x: number; y: number; moving: boolean } | null = null;

    function reset() {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      timer = frame = 0;
      returning = false;
      window.dispatchEvent(new CustomEvent("portfolio-position", { detail: 0 }));
      pointer = null;
      position = 0;
      content.style.removeProperty("transform");
      content.style.removeProperty("opacity");
      stage.replaceChildren();
    }

    function navigate(steps: number) {
      const index = wrapIndex(active + steps, items.length);
      if (index === active) return reset();
      if (es) location.hash = items[index].href;
      else router.push(items[index].href);
      timer = window.setTimeout(reset, 2000);
    }

    // Only inert copies of the server-rendered main are mounted during a drag.
    // Keep the real React tree (including unsent form state) untouched.
    async function prepare(index: number) {
      const href = items[index].href;
      let source: Element | null;
      if (es) source = document.querySelector(href);
      else if (index === active) source = content;
      else {
        const response = await fetch(href, { signal });
        if (!response.ok || response.redirected) return;
        source = new DOMParser().parseFromString(await response.text(), "text/html")
          .querySelector("[data-route-live]");
      }
      if (!source || signal.aborted) return;
      const copy = source.cloneNode(true) as HTMLElement;
      copy.removeAttribute("data-route-live");
      copy.removeAttribute("id");
      copy.querySelectorAll("script, iframe, object, embed, style, link").forEach(node => node.remove());
      copy.querySelectorAll("[id]").forEach(node => node.removeAttribute("id"));
      pages.set(index, copy);
      if (position && !timer && !frame) paint(position);
    }

    function paint(value: number) {
      position = value;
      // Adjacent layers stay exactly one page width apart at every angle.
      const start = Math.trunc(value);
      const end = start + (Math.sign(value) || 1);
      const progress = Math.abs(value - start);
      const view = (step: number) => step === 0
        ? content : pages.get(wrapIndex(active + step, items.length));
      const from = view(start);
      const to = view(end);
      window.dispatchEvent(new CustomEvent("portfolio-position", { detail: value }));
      if (!from || (!to && progress)) return;

      function layer(node: HTMLElement, offset: number, opacity: number) {
        if (node !== content && node.parentNode !== stage) stage.append(node);
        node.style.transform = "translateX(" + offset * 100 + "%)";
        node.style.opacity = String(opacity);
      }

      for (const node of pages.values()) {
        if (node !== from && node !== to) node.remove();
      }
      if (from !== content) content.style.opacity = "0";
      layer(from, start - value, 1 - progress);
      if (to) layer(to, end - value, progress);
    }

    function update(value: number, release: boolean) {
      cancelAnimationFrame(frame);
      frame = 0;
      returning = release && value === 0;
      if (reduced.matches) {
        if (release) navigate(value);
        else position = value;
        return;
      }
      if (!release) {
        if (!position) stage.style.top = window.scrollY + "px";
        paint(value);
        return;
      }
      // Interpolate from the last sampled position, including partial turns
      // and direction changes. Only the final snap creates history.
      const origin = position;
      const started = performance.now();
      function settle(now: number) {
        const remaining = Math.max(0, 1 - (now - started) / 180);
        paint(value + (origin - value) * remaining ** 3);
        if (remaining) frame = requestAnimationFrame(settle);
        else {
          frame = 0;
          navigate(value);
        }
      }
      frame = requestAnimationFrame(settle);
    }

    if (!reduced.matches) items.forEach((_, index) => {
      // Navigation still works offline or if a preview cannot be loaded.
      void prepare(index).catch(() => {});
    });
    window.addEventListener("portfolio-motion", event => {
      const { position, release } = (event as CustomEvent<Motion>).detail;
      update(position, release);
    }, { signal });

    // Suppress a compatibility click only after a horizontal touch drag.
    // A fresh tap or keyboard activation must still reach the original control.
    window.addEventListener("click", event => {
      if (!suppressTouchClick || !event.detail) return;
      suppressTouchClick = false;
      event.preventDefault();
      event.stopPropagation();
    }, { capture: true, signal });

    window.addEventListener("pointerdown", event => {
      suppressTouchClick = false;
      if (!event.isPrimary || event.button || event.ctrlKey || event.metaKey ||
          event.altKey || event.shiftKey || timer || (frame && !returning) ||
          !(event.target instanceof Element) || !event.target.closest(".app-shell")) return;

      const target = event.target;
      if (target.closest(nativeGestures)) return;
      const code = target.closest("pre");
      if (code && code.scrollWidth > code.clientWidth) return;

      if (event.pointerType !== "touch" && target.closest(mouseControls)) return;
      if (event.pointerType !== "mouse") {
        const edge = Math.min(event.clientX, innerWidth - event.clientX);
        if (edge < 24 || (window.visualViewport?.scale ?? 1) !== 1) return;
      } else if (Array.from(target.childNodes).some(node =>
        node.nodeType === Node.TEXT_NODE && node.textContent?.trim())) return;
      // Keep the browser from selecting text as a drag crosses a paragraph.
      // Mouse drags beginning on text or controls never reach this point.
      if (event.pointerType === "mouse" && event.cancelable) event.preventDefault();
      // A short swipe can still be snapping back when the user tries again.
      if (returning) reset();
      pointer = { id: event.pointerId, x: event.clientX, y: event.clientY, moving: false };
    }, { signal });

    window.addEventListener("pointermove", event => {
      if (!pointer || pointer.id !== event.pointerId) return;
      const dx = pointer.x - event.clientX;
      const dy = pointer.y - event.clientY;
      if (!pointer.moving) {
        if (Math.hypot(dx, dy) < 9) return;
        if (Math.abs(dx) < Math.abs(dy) * 1.4 || window.getSelection()?.type === "Range") {
          pointer = null;
          return;
        }
        pointer.moving = true;
        suppressTouchClick = event.pointerType === "touch";
        // Keep implicit touch capture on the original element in WebKit.
        if (event.isTrusted && event.pointerType === "mouse") {
          content.setPointerCapture(event.pointerId);
        }
      }
      update(Math.max(-1, Math.min(1, dx / Math.min(innerWidth * 0.7, 540))), false);
    }, { signal });

    function finish(event: PointerEvent) {
      if (!pointer || event.pointerId !== pointer.id) return;
      const moving = pointer.moving;
      pointer = null;
      if (moving) update(event.type === "pointerup" && Math.abs(position) >= 0.35
        ? Math.sign(position) : 0, true);
    }
    window.addEventListener("pointerup", finish, { signal });
    window.addEventListener("pointercancel", finish, { signal });
    window.addEventListener("lostpointercapture", finish, { signal });
    window.addEventListener("popstate", reset, { signal });
    window.addEventListener("blur", reset, { signal });
    return () => { abort.abort(); reset(); };
  }, [active, es, items, pathname, router]);

  return (
    <>
      <div ref={live} data-route-live="">{children}</div>
      <div ref={preview} className="route-preview" inert aria-hidden="true" />
    </>
  );
}
