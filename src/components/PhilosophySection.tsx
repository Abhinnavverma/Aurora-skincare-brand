"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function PhilosophySection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLHeadingElement>(null);
    const graphicRef = useRef<SVGSVGElement>(null);

    useEffect(() => {
        const textEl = textRef.current;
        if (!textEl) return;

        // Custom SplitText fallback for words
        // We wrap each word in a span with overflow:hidden, and an inner span for the actual text
        const words = textEl.innerText.split(" ");
        textEl.innerHTML = "";
        words.forEach((word) => {
            const outer = document.createElement("span");
            outer.className = "inline-block overflow-hidden mr-3 mb-2 pt-2"; // padding top to account for descenders/ascenders
            const inner = document.createElement("span");
            inner.className = "inline-block translate-y-[120%] opacity-0 word-inner";
            inner.innerText = word;
            outer.appendChild(inner);
            textEl.appendChild(outer);
        });

        // Reveal Animation
        gsap.to(textEl.querySelectorAll(".word-inner"), {
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top 60%", // Start when top of container hits 60% of viewport
            },
            y: 0,
            opacity: 1,
            duration: 1.2,
            stagger: 0.1,
            ease: "power4.out",
        });

        // Slow rotate the graphic
        gsap.to(graphicRef.current, {
            rotate: 360,
            duration: 40,
            repeat: -1,
            ease: "none",
        });

        return () => {
            ScrollTrigger.getAll().forEach((t) => {
                if (t.trigger === containerRef.current) t.kill();
            });
        };
    }, []);

    return (
        <section
            ref={containerRef}
            id="philosophy"
            className="w-full min-h-screen bg-[#FAF9F6] text-[#1A1A1A] flex items-center justify-center py-32 relative z-30"
        >
            <div className="container mx-auto px-8 max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8 items-center">

                {/* Left: Starburst Graphic */}
                <div className="flex justify-center items-center h-full order-2 lg:order-1 opacity-20">
                    <svg
                        ref={graphicRef}
                        viewBox="0 0 100 100"
                        className="w-64 h-64 md:w-96 md:h-96"
                        fill="currentColor"
                    >
                        {/* A stylized 8-point starburst */}
                        <path d="M50 0 C50 30 70 50 100 50 C70 50 50 70 50 100 C50 70 30 50 0 50 C30 50 50 30 50 0 Z" />
                    </svg>
                </div>

                {/* Right: Typography */}
                <div className="order-1 lg:order-2 flex flex-col justify-center">
                    <span className="text-xs font-mono tracking-[0.2em] uppercase mb-8 text-[#1A1A1A]/50">01. The Philosophy</span>
                    <h2 ref={textRef} className="text-5xl md:text-7xl lg:text-[5.5rem] font-serif leading-[1.1] tracking-tight">
                        Skincare is not a routine. It is a ritual.
                    </h2>
                    <p className="mt-12 text-[#1A1A1A]/70 font-sans text-xl leading-relaxed max-w-md ml-auto lg:ml-0">
                        We believe that the golden hour shouldn't be confined to a single moment. Our formula captures the ethereal light of dusk and binds it to your skin barrier. No white cast. Just pure, unadulterated radiance.
                    </p>
                </div>

            </div>
        </section>
    );
}
