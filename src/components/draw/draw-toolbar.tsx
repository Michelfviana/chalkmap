"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { Eraser, MousePointer2, Pencil, Square, Trash2, Type, Undo2, X } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { DrawTool } from "@/types/lesson";

export interface DrawToolbarProps {
  tool: DrawTool;
  onToolChange: (tool: DrawTool) => void;
  color: string;
  onColorChange: (color: string) => void;
  canUndo: boolean;
  onUndo: () => void;
  onClear: () => void;
  itemCount: number;
}

const TOOLS: { id: DrawTool; label: string; key: string; Icon: LucideIcon }[] = [
  { id: "navigate", label: "Navigate", key: "V", Icon: MousePointer2 },
  { id: "pencil", label: "Pencil", key: "P", Icon: Pencil },
  { id: "rect", label: "Rectangle", key: "R", Icon: Square },
  { id: "text", label: "Text", key: "T", Icon: Type },
  { id: "eraser", label: "Eraser", key: "E", Icon: Eraser },
];

const COLORS = ["var(--chalk)", "#f59e0b", "#3b82f6", "#ef4444", "#f0ece8"];

const KEY_MAP: Record<string, DrawTool> = { v: "navigate", p: "pencil", r: "rect", t: "text", e: "eraser" };

const buttonStyle = (active: boolean, disabled = false, size = 36): CSSProperties => ({
  width: size,
  height: size,
  display: "grid",
  placeItems: "center",
  borderRadius: 8,
  border: active ? "1px solid var(--chalk-soft)" : "1px solid transparent",
  background: active ? "rgb(var(--chalk-rgb) / 0.16)" : "transparent",
  color: "var(--chalk)",
  cursor: disabled ? "not-allowed" : "pointer",
  opacity: disabled ? 0.35 : 1,
});

export function DrawToolbar({
  tool,
  onToolChange,
  color,
  onColorChange,
  canUndo,
  onUndo,
  onClear,
  itemCount,
}: DrawToolbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
      if (e.key === "Escape") {
        setMobileOpen(false);
        return;
      }
      const next = KEY_MAP[e.key.toLowerCase()];
      if (next) {
        e.preventDefault();
        onToolChange(next);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onToolChange]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onPointer = (e: PointerEvent) => {
      if (mobileRef.current && !mobileRef.current.contains(e.target as Node)) {
        setMobileOpen(false);
      }
    };
    document.addEventListener("pointerdown", onPointer);
    return () => document.removeEventListener("pointerdown", onPointer);
  }, [mobileOpen]);

  const activeToolMeta = TOOLS.find((t) => t.id === tool) ?? TOOLS[0];
  const ActiveIcon = tool === "navigate" ? Pencil : activeToolMeta.Icon;

  return (
    <>
      <aside className="draw-toolbar draw-toolbar-desktop" aria-label="Drawing tools">
        {TOOLS.map(({ id, label, key, Icon }) => (
          <button
            key={id}
            type="button"
            title={`${label} (${key})`}
            aria-label={`${label} (${key})`}
            aria-pressed={tool === id}
            onClick={() => onToolChange(id)}
            style={buttonStyle(tool === id)}
          >
            <Icon size={18} />
          </button>
        ))}
        <div style={{ width: 24, height: 1, background: "var(--chalk-faint)", margin: "4px 0" }} />
        {COLORS.map((c) => (
          <button
            key={c}
            type="button"
            title={`Color ${c}`}
            aria-label={`Color ${c}`}
            aria-pressed={color === c}
            onClick={() => onColorChange(c)}
            style={{
              width: 22,
              height: 22,
              borderRadius: "50%",
              background: c,
              border: color === c ? "2px solid var(--chalk)" : "2px solid transparent",
              outline: color === c ? "1px solid rgb(var(--panel-rgb))" : "none",
              outlineOffset: -4,
              cursor: "pointer",
            }}
          />
        ))}
        <div style={{ width: 24, height: 1, background: "var(--chalk-faint)", margin: "4px 0" }} />
        <button type="button" title="Undo" aria-label="Undo" disabled={!canUndo} onClick={onUndo} style={buttonStyle(false, !canUndo)}>
          <Undo2 size={18} />
        </button>
        <button
          type="button"
          title={`Clear (${itemCount})`}
          aria-label={`Clear all drawings (${itemCount})`}
          disabled={itemCount === 0}
          onClick={onClear}
          style={buttonStyle(false, itemCount === 0)}
        >
          <Trash2 size={18} />
        </button>
      </aside>

      <div ref={mobileRef} className="draw-toolbar-mobile" aria-label="Ferramentas de desenho">
        <div className="draw-toolbar-mobile-actions">
          {tool !== "navigate" && (
            <button
              type="button"
              className="draw-toolbar-mobile-trigger"
              onClick={() => {
                onToolChange("navigate");
                setMobileOpen(false);
              }}
              aria-label="Voltar para navegar"
              title="Voltar para navegar"
            >
              <MousePointer2 size={18} />
            </button>
          )}
          <button
            type="button"
            className="draw-toolbar-mobile-trigger"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label="Ferramentas de desenho"
            style={{
              borderColor: tool !== "navigate" || mobileOpen ? "var(--chalk)" : "var(--chalk-soft)",
              background: tool !== "navigate" ? "rgb(var(--chalk-rgb) / 0.16)" : undefined,
            }}
          >
            {mobileOpen ? <X size={18} /> : <ActiveIcon size={18} />}
            {tool !== "navigate" && !mobileOpen && (
              <span
                aria-hidden="true"
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  background: color,
                  border: "1px solid var(--board)",
                }}
              />
            )}
          </button>
        </div>

        {mobileOpen && (
          <div className="draw-toolbar-mobile-popover" role="dialog" aria-label="Ferramentas de desenho">
            <div className="draw-toolbar-mobile-row">
              {TOOLS.map(({ id, label, key, Icon }) => (
                <button
                  key={id}
                  type="button"
                  title={`${label} (${key})`}
                  aria-label={`${label} (${key})`}
                  aria-pressed={tool === id}
                  onClick={() => {
                    onToolChange(id);
                    setMobileOpen(false);
                  }}
                  style={buttonStyle(tool === id, false, 44)}
                >
                  <Icon size={20} />
                </button>
              ))}
            </div>

            <div className="draw-toolbar-mobile-divider" />

            <div className="draw-toolbar-mobile-row" style={{ justifyContent: "space-around" }}>
              {COLORS.map((c) => (
                <button
                  key={c}
                  type="button"
                  title={`Color ${c}`}
                  aria-label={`Color ${c}`}
                  aria-pressed={color === c}
                  onClick={() => onColorChange(c)}
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: "50%",
                    background: c,
                    border: color === c ? "2px solid var(--chalk)" : "2px solid transparent",
                    outline: color === c ? "2px solid rgb(var(--panel-rgb))" : "none",
                    outlineOffset: -4,
                    cursor: "pointer",
                  }}
                />
              ))}
            </div>

            <div className="draw-toolbar-mobile-divider" />

            <div className="draw-toolbar-mobile-row" style={{ gap: 8 }}>
              <button
                type="button"
                disabled={!canUndo}
                onClick={onUndo}
                aria-label="Undo"
                style={{
                  ...buttonStyle(false, !canUndo, 44),
                  width: "auto",
                  flex: 1,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 6,
                  border: "1px solid var(--chalk-faint)",
                  fontFamily: "var(--font-hand)",
                  fontSize: 15,
                }}
              >
                <Undo2 size={16} />
                <span>Desfazer</span>
              </button>
              <button
                type="button"
                disabled={itemCount === 0}
                onClick={() => {
                  onClear();
                  setMobileOpen(false);
                }}
                aria-label={`Clear all drawings (${itemCount})`}
                style={{
                  ...buttonStyle(false, itemCount === 0, 44),
                  width: "auto",
                  flex: 1,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 6,
                  border: "1px solid var(--chalk-faint)",
                  fontFamily: "var(--font-hand)",
                  fontSize: 15,
                }}
              >
                <Trash2 size={16} />
                <span>Limpar{itemCount > 0 ? ` (${itemCount})` : ""}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
