import { useEffect, useRef, useState } from "react";

import { useReducedMotion } from "@/hooks/useReducedMotion";

interface UseSectionRevealOptions {
    enabled?: boolean;
    threshold?: number;
    rootMargin?: string;
}

export function useSectionReveal({
    enabled = true,
    threshold = 0.12,
    rootMargin = "0px 0px 10% 0px",
}: UseSectionRevealOptions = {}) {
    const reduceMotion = useReducedMotion();
    const sectionRef = useRef<HTMLElement | null>(null);
    const [hasRevealed, setHasRevealed] = useState(false);
    const supportsObserver = typeof IntersectionObserver !== "undefined";

    const isVisible = !enabled || reduceMotion || !supportsObserver || hasRevealed;

    useEffect(() => {
        const element = sectionRef.current;

        if (!enabled || hasRevealed || !supportsObserver || !element) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) return;

                setHasRevealed(true);
                observer.disconnect();
            },
            { threshold, rootMargin },
        );

        observer.observe(element);

        return () => observer.disconnect();
    }, [enabled, hasRevealed, supportsObserver, rootMargin, threshold]);

    return { sectionRef, isVisible };
}