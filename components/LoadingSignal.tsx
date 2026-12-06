"use client";

import { useEffect } from "react";
import { LOADING_HIDDEN_EVENT, LOADING_SHOWN_EVENT } from "@/lib/navigation";

// Rendered inside each skeleton: tells NavigationProgress a page is still
// loading, and that it finished once the skeleton unmounts.
function LoadingSignal() {
  useEffect(() => {
    window.dispatchEvent(new Event(LOADING_SHOWN_EVENT));
    return () => {
      window.dispatchEvent(new Event(LOADING_HIDDEN_EVENT));
    };
  }, []);

  return null;
}

export default LoadingSignal;
