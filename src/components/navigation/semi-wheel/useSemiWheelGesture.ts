"use client";

import {
  useRef,
  useState,
  type PointerEvent,
  type MouseEvent,
} from "react";

import type { Point } from "./semi-wheel.geometry";

import {
  clientToSvgPoint,
  createIdleGesture,
  createPendingGesture,
  getPointerAngle,
  hasExceededDragThreshold,
  isValidRotationPoint,
  type GestureState,
  type GesturePhase,
} from "./semi-wheel.gesture";

import {
  getShortestAngularDelta,
} from "./semi-wheel.rotation";

interface UseSemiWheelGestureOptions {
  center: Point;

  rotation: number;

  onProgress: (rotation: number) => void;
  onGestureComplete: (rotation: number) => void;
}

export function useSemiWheelGesture({
  center,
  rotation,
  onProgress,
  onGestureComplete,
}: UseSemiWheelGestureOptions) {
  const gestureRef = useRef<GestureState>(
    createIdleGesture(),
  );

/**
 * Prevents a completed or interrupted drag
 * from accidentally activating a sector link.
 */
const suppressClickRef = useRef(false);

  const [phase, setPhase] =
    useState<GesturePhase>("idle");

  const [dragRotation, setDragRotation] =
    useState<number | null>(null);

  /**
   * Resets the gesture and restores
   * the route-derived rotation.
   */
  function resetGesture() {
    gestureRef.current = createIdleGesture();

    setPhase("idle");

    setDragRotation(null);
  }

  /**
   * Initializes a pending interaction.
   */
  function handlePointerDown(
    event: PointerEvent<SVGSVGElement>,
    ) {
    if (gestureRef.current.phase !== "idle") {
        return;
    }

    if (!event.isPrimary || event.button !== 0) {
        return;
    }

    // A new primary pointer interaction
    // must not inherit previous suppression.
    suppressClickRef.current = false;

    // Preserve native modified link clicks.
    if (
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey
    ) {
        return;
    }

    const pointerType = event.pointerType;

    if (
      pointerType !== "mouse" &&
      pointerType !== "touch" &&
      pointerType !== "pen"
    ) {
      return;
    }

    const svg = event.currentTarget;

    const localPoint = clientToSvgPoint(
      svg,
      event.clientX,
      event.clientY,
    );

    if (
      !localPoint ||
      !isValidRotationPoint(
        localPoint,
        center,
      )
    ) {
      return;
    }

    const angle = getPointerAngle(
      localPoint,
      center,
    );

    if (angle === null) {
      return;
    }

    gestureRef.current =
      createPendingGesture(
        event.pointerId,
        pointerType,
        {
          x: event.clientX,
          y: event.clientY,
        },
        angle,
        rotation,
      );

    setPhase("pending");
  }

  /**
   * Detects intentional dragging and updates
   * the accumulated wheel rotation.
   */
  function handlePointerMove(
    event: PointerEvent<SVGSVGElement>,
  ) {
    let gesture = gestureRef.current;

    if (
      gesture.phase === "idle" ||
      gesture.pointerId !== event.pointerId
    ) {
      return;
    }

    const svg = event.currentTarget;

    if (gesture.phase === "pending") {
      const exceededThreshold =
        hasExceededDragThreshold(
          gesture.startClientPoint,
          {
            x: event.clientX,
            y: event.clientY,
          },
          gesture.pointerType,
        );

      if (!exceededThreshold) {
        return;
      }

      try {
        svg.setPointerCapture(
          event.pointerId,
        );
      } catch {
        // Touch retains implicit capture on the original path in browsers
        // that reject transferring capture to the SVG. Moves still bubble.
        if (gesture.pointerType !== "touch") {
          resetGesture();
          return;
        }
      }

      gesture = {
        ...gesture,
        phase: "dragging",
        };

        gestureRef.current = gesture;

        // This interaction is now an intentional
        // drag rather than an ordinary click.
        suppressClickRef.current = true;

        setPhase("dragging");

        setDragRotation(gesture.currentRotation);
    }

    const localPoint = clientToSvgPoint(
      svg,
      event.clientX,
      event.clientY,
    );

    /**
     * Pause angular tracking near the center.
     *
     * Clearing the previous angle prevents
     * sudden rotation when tracking resumes.
     */
    if (
      !localPoint ||
      !isValidRotationPoint(
        localPoint,
        center,
      )
    ) {
      gestureRef.current = {
        ...gesture,
        previousAngle: null,
      };

      return;
    }

    const currentAngle = getPointerAngle(
      localPoint,
      center,
    );

    if (currentAngle === null) {
      return;
    }

    /**
     * Resume tracking without applying
     * an artificial angular displacement.
     */
    if (gesture.previousAngle === null) {
      gestureRef.current = {
        ...gesture,
        previousAngle: currentAngle,
      };

      return;
    }

    const angularDelta =
      getShortestAngularDelta(
        gesture.previousAngle,
        currentAngle,
      );

    const nextRotation =
      gesture.currentRotation +
      angularDelta;

    gestureRef.current = {
      ...gesture,

      previousAngle: currentAngle,

      currentRotation: nextRotation,
    };

    setDragRotation(nextRotation);
    onProgress(nextRotation);
  }

  /**
 * Clears the current interaction and
 * releases explicit pointer capture.
 */
function releaseGesture(
  event: PointerEvent<SVGSVGElement>,
) {
  const svg = event.currentTarget;

  resetGesture();

  if (svg.hasPointerCapture(event.pointerId)) {
    svg.releasePointerCapture(event.pointerId);
  }
}

/**
 * Completes a successful pointer interaction.
 *
 * Only intentional dragging can trigger
 * section snapping and navigation.
 */
function handlePointerUp(
  event: PointerEvent<SVGSVGElement>,
) {
  const gesture = gestureRef.current;

  if (
    gesture.phase === "idle" ||
    gesture.pointerId !== event.pointerId
  ) {
    return;
  }

  const wasDragging =
    gesture.phase === "dragging";

  const finalRotation =
    gesture.currentRotation;

  releaseGesture(event);

  if (wasDragging) {
    onGestureComplete(finalRotation);
  }
}

/**
 * Cancels an interrupted gesture without
 * navigating or activating a sector link.
 */
function handlePointerCancel(
  event: PointerEvent<SVGSVGElement>,
) {
  const gesture = gestureRef.current;

  if (
    gesture.phase === "idle" ||
    gesture.pointerId !== event.pointerId
  ) {
    return;
  }

  suppressClickRef.current = true;
  if (gesture.phase === "dragging") onGestureComplete(rotation);

  releaseGesture(event);
}
  /**
   * Handles unexpected pointer capture loss.
   */
  function handleLostPointerCapture(
    event: PointerEvent<SVGSVGElement>,
  ) {
    // Ignore capture loss bubbling from a sector during transfer.
    if (event.target !== event.currentTarget) return;

    const gesture = gestureRef.current;

    if (
      gesture.phase !== "idle" &&
      gesture.pointerId === event.pointerId &&
      !event.currentTarget.hasPointerCapture(
        event.pointerId,
      )
    ) {
      if (gesture.phase === "dragging") onGestureComplete(rotation);
      resetGesture();
    }
  }

  /**
   * Cancels uncaptured pending interactions.
   */
  function handlePointerLeave(
    event: PointerEvent<SVGSVGElement>,
  ) {
    const gesture = gestureRef.current;

    if (
      gesture.phase === "pending" &&
      gesture.pointerType === "mouse" &&
      gesture.pointerId === event.pointerId &&
      !event.currentTarget.hasPointerCapture(
        event.pointerId,
      )
    ) {
      resetGesture();
    }
  }

    /**
     * Prevents pointer-generated clicks after
     * dragging or gesture cancellation.
     *
     * Keyboard and assistive technology
     * activation remain available.
     */
    function handleClickCapture(
    event: MouseEvent<SVGSVGElement>,
    ) {
    // Keyboard-generated clicks normally
    // have a click detail of zero.
    if (event.detail === 0) {
        return;
    }

    if (!suppressClickRef.current) {
        return;
    }

    event.preventDefault();
    event.stopPropagation();

    suppressClickRef.current = false;
    }

  return {
  phase,

  visualRotation: dragRotation ?? rotation,

  handlers: {
    onPointerDown: handlePointerDown,

    onPointerMove: handlePointerMove,

    onPointerUp: handlePointerUp,

    onPointerCancel: handlePointerCancel,

    onLostPointerCapture: handleLostPointerCapture,

    onPointerLeave: handlePointerLeave,

    onClickCapture: handleClickCapture,
  },
};
}