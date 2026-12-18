"use client";

import { useEffect, useRef, useState } from "react";
import type { Lesson, ThemeId } from "@/types/lesson";

export interface AulasMenuProps {
  lessons: Lesson[];
  activeSlug: string;
  onSelectLesson: (slug: string) => void;
  theme: ThemeId;
  onThemeChange: (theme: ThemeId) => void;
}

const THEMES: { id: ThemeId; label: string }[] = [
  { id: "giz", label: "Giz" },
  { id: "estudio", label: "Estúdio" },
  { id: "readme", label: "Readme" },
];

export function AulasMenu({
  lessons,
  activeSlug,
  onSelectLesson,
  theme,
  onThemeChange,
}: AulasMenuProps) {
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  const activeLesson = lessons.find((l) => l.slug === activeSlug);

  useEffect(() => {
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onPointer = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <nav ref={navRef} className="aulas-menu">
      <button
        type="button"
        className="aulas-menu-trigger"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="true"
      >
        <span aria-hidden="true">☰</span>
        <span>Aulas</span>
        {activeLesson && (
          <span className="aulas-menu-title">· {activeLesson.title}</span>
        )}
      </button>

      {open && (
        <div className="aulas-menu-panel" role="dialog" aria-label="Menu de aulas">
          <p
            style={{
              fontSize: 13,
              letterSpacing: 1,
              textTransform: "uppercase",
              color: "var(--text-dim)",
              marginBottom: 8,
            }}
          >
            Aulas
          </p>
          <ul style={{ listStyle: "none", display: "grid", gap: 6 }}>
            {lessons.map((lesson) => {
              const isActive = lesson.slug === activeSlug;
              return (
                <li key={lesson.slug}>
                  <button
                    type="button"
                    className="aulas-menu-item"
                    onClick={() => {
                      onSelectLesson(lesson.slug);
                      setOpen(false);
                    }}
                    aria-current={isActive ? "page" : undefined}
                    style={{
                      borderColor: isActive
                        ? "var(--chalk)"
                        : "var(--chalk-faint)",
                      background: isActive
                        ? "var(--chalk-faint)"
                        : "transparent",
                      fontWeight: isActive ? 700 : 400,
                    }}
                  >
                    <span style={{ display: "block", fontSize: 16 }}>
                      {lesson.title}
                    </span>
                    {lesson.description && (
                      <span
                        style={{
                          display: "block",
                          fontSize: 13,
                          color: "var(--text-dim)",
                        }}
                      >
                        {lesson.description}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>

          <p
            style={{
              fontSize: 13,
              letterSpacing: 1,
              textTransform: "uppercase",
              color: "var(--text-dim)",
              margin: "14px 0 8px",
            }}
          >
            Tema da lousa
          </p>
          <div style={{ display: "flex", gap: 6 }} role="group" aria-label="Tema da lousa">
            {THEMES.map((t) => {
              const isActive = t.id === theme;
              return (
                <button
                  key={t.id}
                  type="button"
                  className="aulas-menu-theme-btn"
                  onClick={() => onThemeChange(t.id)}
                  aria-pressed={isActive}
                  style={{
                    borderColor: isActive ? "var(--chalk)" : "var(--chalk-faint)",
                    background: isActive ? "var(--chalk-faint)" : "transparent",
                    fontWeight: isActive ? 700 : 400,
                  }}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </nav>
  );
}
