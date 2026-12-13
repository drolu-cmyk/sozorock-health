"use client";

import { useEffect, useRef } from "react";
import { activate } from "./interactions";

// The specimen stays server rendered. Bind behavior only inside this instance.
export function Activate() {
  const anchor = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const root = anchor.current?.closest(".sr-kit");
    if (!root) return;
    const controller = new AbortController();
    activate(root, controller.signal);
    return () => controller.abort();
  }, []);
  return <span ref={anchor} hidden />;
}
