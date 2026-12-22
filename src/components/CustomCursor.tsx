"use client";

import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"dot" | "view" | "link" | "drag" | "tag">("dot");
  const [label, setLabel] = useState("VIEW CASE STUDY");
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  // Last pointer position, kept outside React so moving never re-renders.
  const pos = useRef({ x: 0, y: 0 });

  const place = (el: HTMLDivElement | null) => {
    if (el) el.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0) translate(-50%, -50%)`;
  };

  useEffect(() => {
    // Only on devices with a fine pointer (mouse/trackpad); touch keeps the
    // native behaviour and never shows the dot.
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let shown = false;

    // The dot replaces the system pointer, so it sits exactly on the mouse
    // with no easing or trailing: it is moved straight from the event.
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      pos.current.x = e.clientX;
      pos.current.y = e.clientY;
      place(cursorRef.current);
      if (!shown) {
        shown = true;
        setEnabled(true);
        setVisible(true);
      }
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as Element;
      const viewEl = target.closest?.('[data-cursor="view"]') as HTMLElement | null;
      const tagEl = target.closest?.('[data-cursor="tag"]') as HTMLElement | null;
      const dragEl = target.closest?.('[data-cursor="drag"]') as HTMLElement | null;
      if (viewEl) {
        setLabel(viewEl.dataset.cursorLabel || "VIEW CASE STUDY");
        setMode("view");
      } else if (tagEl) {
        setLabel(tagEl.dataset.cursorLabel || "");
        setMode("tag");
      } else if (dragEl) {
        setLabel(dragEl.dataset.cursorLabel || "SCROLL/DRAG TO MOVE");
        setMode("drag");
      } else if (target.closest?.('a, button, [data-cursor="link"]')) {
        setMode("link");
      } else {
        setMode("dot");
      }
    };

    const onLeave = () => {
      shown = false;
      setVisible(false);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("mouseover", onOver);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  if (!enabled) return null;

  // Every labelled mode renders as a pill; only the bare "dot" stays a circle.
  const isPill = mode === "view" || mode === "drag" || mode === "tag";

  return (
    <div
      ref={(el) => {
        cursorRef.current = el;
        // Start where the mouse already is, not at the corner.
        place(el);
      }}
      aria-hidden
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: 9999,
        pointerEvents: "none",
        opacity: visible ? 1 : 0,
        transition: "opacity 0.15s",
        willChange: "transform",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          background: "#FF3E00",
          color: "#fff",
          borderRadius: "999px",
          // Tag padding is tuned so "Hi!" lands on the frame's 36x22 pill and
          // the coffee tag on its 144x33 one.
          padding: isPill ? (mode === "tag" ? "5px 10px" : "9px 16px") : 0,
          width: isPill ? "auto" : "18px",
          height: isPill ? "auto" : "18px",
          // Short tags stay on one line; only a long one wraps to two, the way
          // "Made with <3 & lots of coffee" does in the frame.
          whiteSpace: mode === "tag" && label.length > 20 ? "normal" : "nowrap",
          maxWidth: mode === "tag" && label.length > 20 ? "144px" : undefined,
          textAlign: "center",
          fontFamily: mode === "tag" ? "var(--font-plex-mono)" : "var(--font-mono)",
          fontSize: mode === "tag" ? "13px" : "11px",
          lineHeight: mode === "tag" ? 1.15 : undefined,
          fontWeight: mode === "tag" ? 400 : 500,
          letterSpacing: mode === "tag" ? 0 : "0.08em",
          // The dot stays solid over links too — only its size ever changes.
          transition: "padding 0.15s ease",
        }}
      >
        {mode === "view" && (
          <>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
            {label}
          </>
        )}
        {mode === "tag" && label}
        {mode === "drag" && (
          <>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M12 2v20M2 12h20M6 6l-4 6 4 6M18 6l4 6-4 6" />
            </svg>
            {label}
          </>
        )}
      </div>
    </div>
  );
}
