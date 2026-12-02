import { useSyncExternalStore } from "react";

import { useAccessibility } from "@/hooks/useAccessibility";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
    const mediaQuery = window.matchMedia(QUERY);
    mediaQuery.addEventListener("change", onChange);

    return () => mediaQuery.removeEventListener("change", onChange);
}

function getSnapshot() {
    return window.matchMedia(QUERY).matches;
}

export function useReducedMotion() {
    const { settings } = useAccessibility();
    const prefersReducedMotion = useSyncExternalStore(subscribe, getSnapshot);

    return settings.reduceMotion || prefersReducedMotion;
}