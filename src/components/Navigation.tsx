"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function Navigation() {
    const [isOpen, setIsOpen] = useState(false);
    const navRef = useRef<HTMLDivElement>(null);
    const linksRef = useRef<HTMLDivElement>(null);
    const tl = useRef<gsap.core.Timeline | null>(null);

    useEffect(() => {
        const nav = navRef.current;
        const links = linksRef.current;
        if (!nav || !links) return;

        // Set initial GSAP state for links
        gsap.set(links.querySelectorAll("li, select, .nav-btn"), { opacity: 0, y: 10 });

        tl.current = gsap.timeline({ paused: true, defaults: { ease: "power4.inOut" } })
            .to(nav, {
                width: "360px",
                height: "450px",
                borderRadius: "24px",
                duration: 0.8,
            })
            .to(
                links.querySelectorAll("li, select, .nav-btn"),
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.5,
                    stagger: 0.05,
                },
                "-=0.4"
            );

        return () => {
            tl.current?.kill();
        };
    }, []);

    useEffect(() => {
        if (isOpen) {
            tl.current?.play();
        } else {
            tl.current?.reverse();
        }
    }, [isOpen]);

    const toggleMenu = () => setIsOpen((prev) => !prev);

    return (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 pointer-events-none w-[360px] flex justify-center">
            <div
                ref={navRef}
                className="pointer-events-auto bg-[#DCE3D6]/90 backdrop-blur-xl border border-white/20 shadow-xl overflow-hidden text-[#1A1A1A] flex flex-col items-center justify-start flex-nowrap"
                style={{ width: "300px", height: "48px", borderRadius: "9999px" }}
            >
                {/* Closed Pill Header State */}
                <div className="w-full flex items-center justify-between px-6 pt-3.5 pb-3">
                    <span className="text-[10px] font-mono tracking-widest font-semibold cursor-pointer hover:opacity-70 transition-opacity">
                        WHERE TO BUY?
                    </span>
                    <div className="font-serif italic font-bold text-lg select-none leading-none -mt-1 tracking-tight">Aurora</div>
                    <button
                        onClick={toggleMenu}
                        className="flex items-center gap-2 group hover-target"
                        aria-label="Toggle Menu"
                    >
                        <span className="text-[10px] font-mono tracking-widest font-semibold">{isOpen ? "CLOSE" : "MENU"}</span>
                        <div className="flex flex-col gap-[3px] w-4 justify-center">
                            <span className={`h-px bg-[#1A1A1A] transition-all duration-300 origin-right ${isOpen ? "w-0" : "w-full"}`} />
                            <span className="h-px w-full bg-[#1A1A1A]" />
                            <span className={`h-px bg-[#1A1A1A] transition-all duration-300 origin-left ${isOpen ? "w-0" : "w-full"}`} />
                        </div>
                    </button>
                </div>

                {/* Expanded Content */}
                <div ref={linksRef} className="w-full px-8 pt-4 pb-6 flex flex-col justify-between flex-1">
                    <ul className="flex flex-col mt-2">
                        {[
                            { label: "Philosophy", url: "#philosophy" },
                            { label: "The Bottle", url: "#ingredients" },
                            { label: "Skincare", url: "#shop" },
                            { label: "Creators", url: "#gallery" }
                        ].map((link, i) => (
                            <li key={i} className="border-b border-[#1A1A1A]/10 last:border-0 hover-target py-3">
                                <a href={link.url} onClick={toggleMenu} className="font-sans text-2xl tracking-tight font-medium hover:pl-2 transition-all">
                                    {link.label}
                                </a>
                            </li>
                        ))}
                    </ul>

                    <div className="mt-auto pt-6 flex justify-between items-end pb-2">
                        <select className="appearance-none bg-transparent outline-none font-mono text-xs tracking-widest uppercase cursor-pointer border-b border-[#1A1A1A]/20 pb-1 hover-target">
                            <option>English</option>
                            <option>Français</option>
                            {/* Note: In a real app, wire up i18n */}
                        </select>
                        <button className="nav-btn bg-[#1A1A1A] text-[#FAF9F6] font-mono text-[10px] tracking-widest font-bold py-3 pt-3.5 px-6 rounded-full hover:bg-black transition-colors flex items-center gap-2 hover-target">
                            WHERE TO BUY ↗
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
