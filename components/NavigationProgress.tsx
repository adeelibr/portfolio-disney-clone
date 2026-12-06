"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import {
  LOADING_HIDDEN_EVENT,
  LOADING_SHOWN_EVENT,
  NAVIGATION_START_EVENT,
} from "@/lib/navigation";

// Safety net: never leave the bar running if a navigation is abandoned.
const MAX_VISIBLE_MS = 15_000;

function isInternalNavigation(event: MouseEvent, currentPath: string) {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  ) {
    return false;
  }

  const anchor = (event.target as Element | null)?.closest?.("a");
  if (!anchor || anchor.target === "_blank" || anchor.hasAttribute("download")) {
    return false;
  }

  const url = new URL(anchor.href, window.location.href);
  return url.origin === window.location.origin && url.pathname !== currentPath;
}

// A thin bar at the top of the page from the moment a link is clicked or a
// search is submitted until the new route has rendered.
function NavigationProgress() {
  const pathname = usePathname();
  // Clicked, but the next route hasn't rendered anything yet.
  const [starting, setStarting] = useState(false);
  // Number of loading.tsx skeletons on screen.
  const [skeletons, setSkeletons] = useState(0);
  const active = starting || skeletons > 0;

  // The route changed: either the page or its skeleton is now on screen.
  useEffect(() => setStarting(false), [pathname]);

  useEffect(() => {
    const start = () => setStarting(true);
    const shown = () => setSkeletons((count) => count + 1);
    const hidden = () => setSkeletons((count) => Math.max(0, count - 1));
    const onClick = (event: MouseEvent) => {
      if (isInternalNavigation(event, window.location.pathname)) start();
    };

    document.addEventListener("click", onClick, true);
    window.addEventListener(NAVIGATION_START_EVENT, start);
    window.addEventListener(LOADING_SHOWN_EVENT, shown);
    window.addEventListener(LOADING_HIDDEN_EVENT, hidden);
    return () => {
      window.removeEventListener(LOADING_SHOWN_EVENT, shown);
      window.removeEventListener(LOADING_HIDDEN_EVENT, hidden);
      document.removeEventListener("click", onClick, true);
      window.removeEventListener(NAVIGATION_START_EVENT, start);
    };
  }, []);

  useEffect(() => {
    if (!active) return;
    const timer = setTimeout(() => {
      setStarting(false);
      setSkeletons(0);
    }, MAX_VISIBLE_MS);
    return () => clearTimeout(timer);
  }, [active]);

  return (
    <div
      role="progressbar"
      aria-label="Loading page"
      aria-hidden={!active}
      className={`pointer-events-none fixed inset-x-0 top-0 z-[100] h-1 overflow-hidden transition-opacity duration-300 ${
        active ? "opacity-100" : "opacity-0"
      }`}
    >
      <div className="h-full w-full origin-left bg-sky-500 shadow-[0_0_8px] shadow-sky-400 animate-progress motion-reduce:animate-pulse" />
    </div>
  );
}

export default NavigationProgress;
