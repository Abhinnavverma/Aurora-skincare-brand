"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CustomCursor() {
    const cursorRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const cursor = cursorRef.current;
        if (!cursor) return;

        // Set custom bounds scaling for different targets
        const moveCursor = (e: MouseEvent) => {
            gsap.to(cursor, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.2, // smoothing
                ease: "power2.out",
            });
        };

        const handleHover = () => gsap.to(cursor, { scale: 3, backgroundColor: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.5)', duration: 0.3 });
        const handleLeave = () => gsap.to(cursor, { scale: 1, backgroundColor: '#ffffff', border: 'none', duration: 0.3 });

        window.addEventListener("mousemove", moveCursor);

        // Find all clickable things dynamically
        const applyHoverListeners = () => {
            const interactables = document.querySelectorAll("button, a, .hover-target");
            interactables.forEach((el) => {
                el.addEventListener("mouseenter", handleHover);
                el.addEventListener("mouseleave", handleLeave);
            });
        };

        // Need a tiny delay for React to mount the children initially
        setTimeout(applyHoverListeners, 1000);

        return () => {
            window.removeEventListener("mousemove", moveCursor);
            const interactables = document.querySelectorAll("button, a, .hover-target");
            interactables.forEach((el) => {
                el.removeEventListener("mouseenter", handleHover);
                el.removeEventListener("mouseleave", handleLeave);
            });
        };
    }, []);

    return (
        <div
            ref={cursorRef}
            className="fixed top-0 left-0 w-3 h-3 bg-white rounded-full pointer-events-none z-[100] transform -translate-x-1/2 -translate-y-1/2 mix-blend-difference"
        />
    );
}
