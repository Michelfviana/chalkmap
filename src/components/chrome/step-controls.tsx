"use client";

import { useEffect, useRef, useState } from "react";
import type { TouchEvent as ReactTouchEvent } from "react";
import type { LessonStep } from "@/types/lesson";

export interface StepControlsProps {
  steps: LessonStep[];
  /** 0-based index into `steps`. */
  currentStep: number;
  /** Receives a 0-based index into `steps`. */
  onStepChange: (step: number) => void;
  onFitAll: () => void;
  lessonTitle: string;
}

function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  if (target.isContentEditable) return true;
  const tag = target.tagName;
  return tag === "INPUT" || tag === "TEXTAREA";
}

export function StepControls({
  steps,
  currentStep,
  onStepChange,
  onFitAll,
  lessonTitle,
}: StepControlsProps) {
  const total = steps.length;
  const lastIndex = Math.max(0, total - 1);
  const current = steps[currentStep];
  const [noteExpanded, setNoteExpanded] = useState(false);
  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    setNoteExpanded(false);
  }, [currentStep, lessonTitle]);

  useEffect(() => {
    if (total === 0) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (isTypingTarget(e.target)) return;

      const last = total - 1;
      switch (e.key) {
        case "ArrowRight":
        case " ":
          e.preventDefault();
          onStepChange(Math.min(currentStep + 1, last));
          break;
        case "ArrowLeft":
          e.preventDefault();
          onStepChange(Math.max(currentStep - 1, 0));
          break;
        case "Home":
          e.preventDefault();
          onStepChange(0);
          break;
        case "End":
          e.preventDefault();
          onStepChange(last);
          break;
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [currentStep, total, onStepChange]);

  const onTouchStart = (e: ReactTouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    const t = e.touches[0];
    swipeStartRef.current = { x: t.clientX, y: t.clientY };
  };

  const onTouchEnd = (e: ReactTouchEvent<HTMLDivElement>) => {
    const start = swipeStartRef.current;
    swipeStartRef.current = null;
    if (!start || e.changedTouches.length !== 1) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      if (dx < 0) onStepChange(Math.min(currentStep + 1, lastIndex));
      else onStepChange(Math.max(currentStep - 1, 0));
    }
  };

  if (total === 0) return null;

  return (
    <div
      className="step-controls"
      aria-label={`Passos de ${lessonTitle}`}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {current && (
        <div className="step-controls-header">
          <div className="step-controls-label-row">
            <div className="step-controls-label">
              {currentStep + 1}. {current.label}
            </div>
            {current.note && (
              <button
                type="button"
                className="step-controls-note-toggle"
                onClick={() => setNoteExpanded((v) => !v)}
                aria-expanded={noteExpanded}
                aria-label={noteExpanded ? "Recolher nota" : "Expandir nota"}
              >
                {noteExpanded ? "−" : "+"}
              </button>
            )}
          </div>
          {current.note && (
            <div
              className={`step-controls-note${noteExpanded ? "" : " step-controls-note--clamped"}`}
            >
              {current.note}
            </div>
          )}
        </div>
      )}

      <div className="step-controls-row">
        <button
          type="button"
          className="step-controls-btn"
          onClick={() => onStepChange(Math.max(currentStep - 1, 0))}
          disabled={currentStep <= 0}
          style={{ opacity: currentStep <= 0 ? 0.4 : 1 }}
          aria-label="Passo anterior"
        >
          ←
        </button>

        <div className="step-controls-pills" role="group" aria-label="Passos">
          {steps.map((s, i) => {
            const isActive = i === currentStep;
            return (
              <button
                key={`${s.step}-${i}`}
                type="button"
                className="step-controls-pill"
                onClick={() => onStepChange(i)}
                aria-label={`Ir para o passo ${i + 1}`}
                aria-current={isActive ? "step" : undefined}
                style={{
                  color: isActive ? "var(--board)" : "var(--text)",
                  background: isActive ? "var(--chalk)" : "transparent",
                  border: `1px solid ${isActive ? "var(--chalk)" : "var(--chalk-faint)"}`,
                }}
              >
                {i + 1}
              </button>
            );
          })}
        </div>

        <span className="step-controls-counter" aria-live="polite">
          {currentStep + 1} / {total}
        </span>

        <button
          type="button"
          className="step-controls-btn"
          onClick={() => onStepChange(Math.min(currentStep + 1, lastIndex))}
          disabled={currentStep >= lastIndex}
          style={{ opacity: currentStep >= lastIndex ? 0.4 : 1 }}
          aria-label="Próximo passo"
        >
          →
        </button>

        <button
          type="button"
          className="step-controls-btn"
          onClick={() => {
            onStepChange(lastIndex);
            onFitAll();
          }}
        >
          Ver tudo
        </button>
      </div>
    </div>
  );
}
