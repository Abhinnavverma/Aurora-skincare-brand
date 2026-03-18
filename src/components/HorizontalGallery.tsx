"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const CARDS = [
    { img: "/assets/gallery_model_1.png", text: "New York, NY" },
    { img: "/assets/gallery_model_2.png", text: "London, UK" },
    { img: "/assets/gallery_model_3.png", text: "Paris, FR" },
    { img: "/assets/gallery_model_1.png", text: "Seoul, KR" },
    { img: "/assets/gallery_model_2.png", text: "Tokyo, JP" }
];

export default function HorizontalGallery() {
    const containerRef = useRef<HTMLDivElement>(null);
    const scrollWrapperRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const container = containerRef.current;
        const scrollWrapper = scrollWrapperRef.current;
        if (!container || !scrollWrapper) return;

        // Calculate how far to translate X to view all cards
        // It's the full width of the wrapper minus the width of the screen
        const getScrollAmount = () => {
            const wrapperWidth = scrollWrapper.scrollWidth;
            return -(wrapperWidth - window.innerWidth);
        };

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: container,
                start: "top top",
                end: () => `+=${getScrollAmount() * -1}`, // Scroll distance equals the width of the container
                pin: true,
                scrub: 1,
                invalidateOnRefresh: true, // Recalculates on resize
            }
        });

        tl.to(scrollWrapper, {
            x: getScrollAmount,
            ease: "none",
        });

        // Subtle image parallax effect within the cards as they move
        gsap.utils.toArray<HTMLElement>('.gallery-img-container').forEach((container) => {
            const img = container.querySelector("img");
            if (!img) return;

            gsap.to(img, {
                x: -50, // Counter-pan the image inside its overflow-hidden container
                ease: "none",
                scrollTrigger: {
                    trigger: containerRef.current, // Use the pinned container as the timeline trigger
                    start: "top top",
                    end: () => `+=${getScrollAmount() * -1}`,
                    scrub: 1,
                    invalidateOnRefresh: true,
                }
            });
        });

        return () => {
            ScrollTrigger.getAll().forEach(t => {
                // Kill triggers associated with this section
                if (t.trigger === containerRef.current) t.kill();
            });
        };
    }, []);

    return (
        <section
            ref={containerRef}
            id="gallery"
            className="w-full h-screen bg-[#FAF9F6] text-[#1A1A1A] overflow-hidden flex items-center relative z-20"
        >
            <div
                ref={scrollWrapperRef}
                className="flex h-full items-center px-[10vw] gap-[8vw] whitespace-nowrap will-change-transform"
            >

                {/* Title Block that scrolls horizontally away */}
                <div className="flex-shrink-0 w-[40vw] pl-[5vw]">
                    <span className="text-xs font-mono tracking-[0.2em] uppercase mb-8 block text-[#1A1A1A]/50">03. The Glow Up</span>
                    <h2 className="text-5xl lg:text-8xl font-serif leading-[1.1] tracking-tight whitespace-normal max-w-lg">
                        Radiance, realized.
                    </h2>
                    <p className="mt-8 text-xl font-sans text-[#1A1A1A]/60 whitespace-normal max-w-sm">
                        A global anthology of skin at its absolute best. Scroll to explore the Aurora effect.
                    </p>
                </div>

                {/* Gallery Cards */}
                {CARDS.map((card, idx) => (
                    <div
                        key={idx}
                        className="flex-shrink-0 w-[60vw] md:w-[35vw] aspect-[3/4] relative group"
                    >
                        <div className="gallery-img-container w-full h-full overflow-hidden relative rounded-sm">
                            {/* 
                 Image is slightly wider than container to allow for horizontal parallax panning.
                 Scale is 1.15 to ensure it covers bounds during translation.
               */}
                            <img
                                src={card.img}
                                alt="Glow Up"
                                className="absolute top-0 left-0 w-full h-full object-cover scale-[1.15] will-change-transform"
                            />
                            <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        </div>
                        <div className="mt-4 flex justify-between items-center font-mono text-[10px] tracking-widest uppercase opacity-60">
                            <span>Aurora Archival</span>
                            <span>{card.text}</span>
                        </div>
                    </div>
                ))}

                {/* Final Spacer to allow scrolling past the last image cleanly */}
                <div className="flex-shrink-0 w-[10vw]" />

            </div>
        </section>
    );
}
