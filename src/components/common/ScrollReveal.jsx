import React, { useEffect, useRef, useState } from "react";

// Single shared scroll dispatcher across all ScrollReveal instances (1 listener instead of 15+)
const listeners = new Set();
let rafId = null;

function flushListeners() {
  rafId = null;
  const vh = window.innerHeight || document.documentElement.clientHeight;
  listeners.forEach((fn) => fn(vh));
}

function handleGlobalScroll() {
  if (!rafId) {
    rafId = window.requestAnimationFrame(flushListeners);
  }
}

function subscribe(fn) {
  if (listeners.size === 0) {
    window.addEventListener("scroll", handleGlobalScroll, { passive: true });
    window.addEventListener("resize", handleGlobalScroll, { passive: true });
  }
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
    if (listeners.size === 0) {
      window.removeEventListener("scroll", handleGlobalScroll);
      window.removeEventListener("resize", handleGlobalScroll);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    }
  };
}

const ScrollReveal = ({
  children,
  delay = 0,
  fullHeight = false,
  className,
}) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const checkPosition = (vh) => {
      const rect = node.getBoundingClientRect();
      if (rect.top < vh * 0.9 && rect.bottom > 0) {
        setVisible(true);
      } else if (rect.top >= vh * 0.98) {
        setVisible(false);
      }
    };

    checkPosition(window.innerHeight || document.documentElement.clientHeight);
    return subscribe(checkPosition);
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        width: "100%",
        height: fullHeight ? "100%" : "auto",
        display: fullHeight ? "flex" : "block",
        flexDirection: fullHeight ? "column" : undefined,
        opacity: visible ? 1 : 0,
        transform: visible
          ? "translate3d(0, 0, 0)"
          : "translate3d(0, 56px, 0)",
        transition: `opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, transform 0.7s cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`,
        willChange: "opacity, transform",
      }}
    >
      {children}
    </div>
  );
};

export default React.memo(ScrollReveal);
