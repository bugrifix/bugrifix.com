"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export function NavigationProgress() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const [width, setWidth] = useState(0);
  const startRef = useRef<number | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a[href^="/"]');
      if (anchor && !anchor.hasAttribute("target") && !anchor.getAttribute("href")?.startsWith("#")) {
        setVisible(true);
        setWidth(0);
        startRef.current = Date.now();
        requestAnimationFrame(() => {
          setWidth(70);
        });
        clearTimeout(timeoutRef.current);
        timeoutRef.current = setTimeout(() => setWidth(90), 200);
      }
    };

    document.addEventListener("click", handleClick, true);
    return () => {
      document.removeEventListener("click", handleClick, true);
      clearTimeout(timeoutRef.current);
    };
  }, []);

  useEffect(() => {
    if (!visible) return;
    setWidth(100);
    const t = setTimeout(() => {
      setVisible(false);
      setWidth(0);
    }, 120);
    return () => clearTimeout(t);
  }, [pathname, visible]);

  if (!visible) return null;

  return (
    <div
      className="fixed left-0 top-0 z-[100] h-0.5 bg-primary shadow-[0_0_8px_hsl(var(--primary))]"
      role="progressbar"
      aria-hidden="true"
      style={{
        width: `${width}%`,
        transition: width < 100 ? "width 0.2s ease-out" : "width 0.12s ease-out",
      }}
    />
  );
}
