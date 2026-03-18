"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check } from "lucide-react";
import MagneticButton from "./MagneticButton";

gsap.registerPlugin(ScrollTrigger);

const FRAME_COUNT = 240;

function currentFrame(index: number) {
    const paddedIndex = index.toString().padStart(3, "0");
    return `/frames/ezgif-frame-${paddedIndex}.jpg`;
}

export default function CanvasSequence() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const wrapperRef = useRef<HTMLDivElement>(null);
    const heroRef = useRef<HTMLDivElement>(null);
    const ingredientsRef = useRef<HTMLDivElement>(null);
    const ctaRef = useRef<HTMLDivElement>(null);
    const loadingLineRef = useRef<HTMLDivElement>(null);

    const [loaded, setLoaded] = useState(false);
    const [loadingProgress, setLoadingProgress] = useState(0);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const context = canvas.getContext("2d");
        if (!context) return;

        const images: HTMLImageElement[] = [];
        const obj = { frame: 1 };
        let renderRequested = false;

        const render = () => {
            const img = images[obj.frame - 1];
            if (img && typeof img.width === "number" && img.width > 0) {
                const dpr = window.devicePixelRatio || 1;
                const screenWidth = window.innerWidth;
                const screenHeight = window.innerHeight;

                canvas.width = screenWidth * dpr;
                canvas.height = screenHeight * dpr;
                canvas.style.width = `${screenWidth}px`;
                canvas.style.height = `${screenHeight}px`;

                context.clearRect(0, 0, canvas.width, canvas.height);

                const hRatio = canvas.width / img.width;
                const vRatio = canvas.height / img.height;
                const ratio = Math.max(hRatio, vRatio);
                const centerShift_x = (canvas.width - img.width * ratio) / 2;
                const centerShift_y = (canvas.height - img.height * ratio) / 2;

                context.drawImage(
                    img,
                    0,
                    0,
                    img.width,
                    img.height,
                    centerShift_x,
                    centerShift_y,
                    img.width * ratio,
                    img.height * ratio
                );
            }
            renderRequested = false;
        };

        const requestRender = () => {
            if (!renderRequested) {
                renderRequested = true;
                requestAnimationFrame(render);
            }
        };

        // Preload
        let loadedImages = 0;
        for (let i = 1; i <= FRAME_COUNT; i++) {
            const img = new Image();
            img.src = currentFrame(i);
            img.onload = () => {
                loadedImages++;
                setLoadingProgress(Math.floor((loadedImages / FRAME_COUNT) * 100));

                if (i === 1) render();
                if (loadedImages === Math.floor(FRAME_COUNT * 0.25)) {
                    setLoaded(true);
                }
            };
            images.push(img);
        }

        // Scroll Anim Timeline
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: wrapperRef.current,
                start: "top top",
                end: `+=${FRAME_COUNT * 25}`, // 25px per frame = 6000px total scroll
                scrub: 1.5,
                pin: true,
            },
        });

        // 1. Draw Canvas
        tl.to(
            obj,
            {
                frame: FRAME_COUNT,
                snap: "frame",
                ease: "none",
                onUpdate: requestRender,
                duration: FRAME_COUNT,
            },
            0
        );

        // 2. Initial Mask-in of Hero text (independent of scroll)
        gsap.fromTo(
            ".hero-line",
            { y: 100, opacity: 0 },
            { y: 0, opacity: 1, duration: 1.5, stagger: 0.2, ease: "power4.out", delay: 1 }
        );

        // 3. Hero section fades out (Frames 15-30)
        tl.to(heroRef.current, { opacity: 0, y: -50, duration: 15 }, 15);

        // 4. Ingredients panel slides in (Frames 40-55) & hides
        tl.fromTo(
            ingredientsRef.current,
            { opacity: 0, x: 100 },
            { opacity: 1, x: 0, duration: 15 },
            40
        );
        tl.to(ingredientsRef.current, { opacity: 0, scale: 0.95, duration: 10 }, 90);

        // 5. Final CTA emerges (Frames 110-130)
        tl.fromTo(
            ctaRef.current,
            { opacity: 0, y: 30, filter: "blur(10px)" },
            { opacity: 1, y: 0, filter: "blur(0px)", duration: 20 },
            110
        );

        // 6. Fade Out the entire wrapper right at the end to hand off to next section
        tl.to(wrapperRef.current, { opacity: 0, duration: 20 }, FRAME_COUNT - 20);

        window.addEventListener("resize", requestRender);

        return () => {
            window.removeEventListener("resize", requestRender);
            ScrollTrigger.getAll().forEach((t) => t.kill());
        };
    }, []);

    return (
        <>
            <div
                className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-black transition-opacity duration-1000 ${loaded ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
            >
                <span className="text-white text-sm font-sans tracking-widest uppercase mb-4">Aurora Skin</span>
                <div className="w-48 h-px bg-white/20 relative overflow-hidden">
                    <div
                        ref={loadingLineRef}
                        className="absolute top-0 left-0 h-full bg-white transition-all duration-300 ease-out"
                        style={{ width: `${loadingProgress}%` }}
                    />
                </div>
                <span className="text-white/50 text-xs mt-4 font-mono">{loadingProgress}%</span>
            </div>

            <div ref={wrapperRef} className="relative w-full h-screen bg-black overflow-hidden pointer-events-auto">
                {/* The pinned canvas layer */}
                <canvas ref={canvasRef} className="absolute inset-0 block w-full h-full object-cover" />

                {/* UI Overlay Container - Absolute inside pin */}
                <div className="absolute inset-0 z-10 w-full h-full pointer-events-none">

                    {/* Section 1: Hero */}
                    <div ref={heroRef} className="absolute inset-0 flex flex-col justify-center items-center text-center p-8 mix-blend-difference pb-32">
                        <h1 className="text-7xl md:text-[9rem] font-serif leading-[0.85] tracking-tight text-white mb-6">
                            <div className="overflow-hidden"><span className="hero-line block">Nourish.</span></div>
                            <div className="overflow-hidden"><span className="hero-line block text-white/80">Glow.</span></div>
                            <div className="overflow-hidden"><span className="hero-line block">Reveal.</span></div>
                        </h1>
                        <p className="hero-line text-white/60 font-sans tracking-[0.2em] uppercase text-sm mt-8 max-w-sm mx-auto">
                            The Apple of Skincare. Scroll down to experience clinical purity meets golden-hour radiance.
                        </p>
                    </div>

                    {/* Section 2: Ingredients glassmorphism panel */}
                    <div ref={ingredientsRef} className="absolute top-[30%] right-[10%] max-w-sm p-8 rounded-2xl bg-black/10 backdrop-blur-xl border border-white/10 opacity-0 pointer-events-auto shadow-2xl">
                        <h3 className="text-white/50 text-xs font-sans tracking-widest uppercase mb-6">The Formula</h3>
                        <ul className="space-y-4 font-serif text-2xl text-white">
                            <li className="flex items-center gap-3"><Check className="w-4 h-4 text-white/50" /> 100% Zinc Oxide</li>
                            <li className="flex items-center gap-3"><Check className="w-4 h-4 text-white/50" /> Niacinamide B3</li>
                            <li className="flex items-center gap-3"><Check className="w-4 h-4 text-white/50" /> Hyaluronic Acid</li>
                        </ul>
                        <div className="w-full h-px bg-white/10 my-6" />
                        <p className="text-sm font-sans text-white/70 leading-relaxed">
                            Instantly absorbs into the skin barrier without the white cast, leaving an ethereal glowing aesthetic.
                        </p>
                    </div>

                    {/* Section 3: Final CTA */}
                    <div ref={ctaRef} className="absolute inset-0 flex flex-col items-center justify-center text-center opacity-0 pointer-events-auto">
                        <div className="mt-[20vh] backdrop-blur-sm p-12 rounded-3xl border border-white/5">
                            <h2 className="text-5xl md:text-7xl font-serif text-white mb-8 mix-blend-exclusion">
                                Experience the Golden Hour, <br />Every Hour.
                            </h2>
                            <MagneticButton className="cursor-none hover-target">
                                <button className="group relative inline-flex items-center justify-center px-8 py-4 bg-white text-black font-sans uppercase tracking-widest text-xs rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95">
                                    <span className="relative z-10 font-bold transition-transform group-hover:block mix-blend-difference group-hover:text-white">Add to Cart - $48</span>
                                    <div className="absolute inset-0 h-full w-full bg-black translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out z-0" />
                                </button>
                            </MagneticButton>
                        </div>
                    </div>

                </div>
            </div>
        </>
    );
}
