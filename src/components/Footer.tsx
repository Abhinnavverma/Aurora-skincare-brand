"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";

export default function Footer() {
    const marqueeRef = useRef<HTMLDivElement>(null);

    // Simple pure JS continuous marquee
    useEffect(() => {
        if (!marqueeRef.current) return;

        // The marquee text needs to be duplicated to loop seamlessly
        const marqueeContent = marqueeRef.current.firstElementChild as HTMLElement;
        if (!marqueeContent) return;

        // Clone it so we have two block sitting next to each other
        const clone = marqueeContent.cloneNode(true);
        marqueeRef.current.appendChild(clone);

        // Animate the container holding both elements
        gsap.to(marqueeRef.current, {
            xPercent: -50,
            repeat: -1,
            duration: 30, // speed
            ease: "none"
        });
    }, []);

    return (
        // The trick to the 'curtain reveal' is that the main layout wrapping 
        // all the content has a higher z-index, margin-bottom equal to the footer height, 
        // and the footer sits sticky at the bottom with a lower z-index.
        // For simplicity in React without hardcoded heights, we use `fixed bottom-0` and push 
        // the content above it with a spacer, but native `sticky` can work if nested correctly.
        // We will use a standard section but implement the `z-index` stacking in `page.tsx`.

        <footer className="w-full h-screen bg-[#1A1A1A] text-[#FAF9F6] flex flex-col justify-between pt-32 pb-8 overflow-hidden">

            {/* Top Half: Giant Marquee */}
            <div className="flex-1 flex items-center w-full overflow-hidden border-y border-white/10 relative">
                <div ref={marqueeRef} className="flex whitespace-nowrap will-change-transform pt-4">
                    <h2 className="text-[15vw] leading-none font-serif tracking-tighter uppercase mr-16 inline-block">
                        Aurora Skin — Glow Revealed —
                    </h2>
                </div>
            </div>

            {/* Bottom Half: Links & Newsletter */}
            <div className="container mx-auto px-8 max-w-7xl mt-16 lg:mt-32">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

                    {/* Brand & Rights */}
                    <div className="flex flex-col justify-end">
                        <h3 className="font-serif italic font-bold text-3xl mb-4 text-[#DCE3D6]">Aurora</h3>
                        <p className="text-xs font-mono tracking-widest uppercase text-white/40">
                            © {new Date().getFullYear()} All Rights Reserved.
                        </p>
                    </div>

                    {/* Nav Links */}
                    <div className="flex flex-col gap-4">
                        <h4 className="text-xs font-mono tracking-[0.2em] uppercase text-white/50 mb-2">Explore</h4>
                        {["Philosophy", "The Formula", "Gallery", "Shop All"].map(link => (
                            <a key={link} href="#" className="font-sans text-lg hover:text-[#DCE3D6] hover:pl-2 transition-all hover-target w-fit">
                                {link}
                            </a>
                        ))}
                    </div>

                    {/* Socials */}
                    <div className="flex flex-col gap-4">
                        <h4 className="text-xs font-mono tracking-[0.2em] uppercase text-white/50 mb-2">Social</h4>
                        {["Instagram", "TikTok", "YouTube", "Pinterest"].map(link => (
                            <a key={link} href="#" className="font-sans text-lg hover:text-[#DCE3D6] hover:pl-2 transition-all hover-target w-fit">
                                {link}
                            </a>
                        ))}
                    </div>

                    {/* Newsletter */}
                    <div className="flex flex-col justify-end lg:pl-12 mt-8 lg:mt-0">
                        <h4 className="text-xs font-mono tracking-[0.2em] uppercase text-white/50 mb-6">The Golden Hour Dispatch</h4>
                        <form className="relative w-full" onSubmit={(e) => e.preventDefault()}>
                            <input
                                type="email"
                                placeholder="EMAIL ADDRESS"
                                className="w-full bg-transparent border-b border-white/30 pb-4 text-sm font-sans outline-none focus:border-[#DCE3D6] transition-colors placeholder:text-white/30 placeholder:text-xs placeholder:tracking-widest"
                            />
                            <button type="submit" className="absolute right-0 top-0 pb-4 text-xs font-mono tracking-widest hover-target hover:text-[#DCE3D6] transition-colors">
                                SUBMIT
                            </button>
                        </form>
                    </div>

                </div>
            </div>

        </footer>
    );
}
