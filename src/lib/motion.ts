"use client";

import { useCallback, useSyncExternalStore } from "react";

export const MOTION_PREF_STORAGE_KEY = "career-mode-low-motion";
const CUSTOM_EVENT = "career-mode-motion-change";

function subscribeSystemReduced(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function getSystemReducedSnapshot(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function subscribeUserMotion(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", callback);
  window.addEventListener(CUSTOM_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CUSTOM_EVENT, callback);
  };
}

function getUserMotionSnapshot(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(MOTION_PREF_STORAGE_KEY) === "true";
  } catch {
    return false;
  }
}

export function useReducedMotionPreference() {
  const systemReduced = useSyncExternalStore(
    subscribeSystemReduced,
    getSystemReducedSnapshot,
    () => false
  );

  const userLowMotion = useSyncExternalStore(
    subscribeUserMotion,
    getUserMotionSnapshot,
    () => false
  );

  const toggleLowMotion = useCallback(() => {
    try {
      const next = !getUserMotionSnapshot();
      window.localStorage.setItem(MOTION_PREF_STORAGE_KEY, String(next));
      window.dispatchEvent(new Event(CUSTOM_EVENT));
    } catch {
      // Ignore storage errors
    }
  }, []);

  return {
    reducedMotion: systemReduced || userLowMotion,
    systemReduced,
    userLowMotion,
    toggleLowMotion,
  };
}
