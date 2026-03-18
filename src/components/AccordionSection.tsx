"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import clsx from "clsx";

const INGREDIENTS = [
    {
        id: "01",
        name: "Zinc Oxide",
        desc: "A non-nano mineral filter that provides broad-spectrum UVA and UVB defense without penetrating the skin barrier.",
        image: "/assets/zinc_oxide_macro.png",
    },
    {
        id: "02",
        name: "Niacinamide",
        desc: "Also known as Vitamin B3, this powerhouse helps visibly minimize enlarged pores, tighten lax pores, and improve uneven skin tone.",
        image: "/assets/niacinamide_texture.png",
    },
    {
        id: "03",
        name: "Hyaluronic Acid",
        desc: "A powerful humectant that attracts and holds up to 1000 times its weight in moisture, plumping the skin from within.",
        image: "/assets/hyaluronic_acid_macro.png",
    },
];

export default function AccordionSection() {
    const [activeIndex, setActiveIndex] = useState<number | null>(0);

    return (
        <section id="ingredients" className="w-full min-h-screen relative flex items-center bg-zinc-900 text-[#FAF9F6] py-32 overflow-hidden z-30">

            {/* Background Images Layer */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                {INGREDIENTS.map((item, index) => (
                    <div
                        key={item.id}
                        className={clsx(
                            "absolute inset-0 transition-opacity duration-1000 ease-in-out",
                            activeIndex === index ? "opacity-30" : "opacity-0"
                        )}
                    >
                        <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                        />
                        {/* Vignette to ensure text legibility */}
                        <div className="absolute inset-0 bg-gradient-to-r from-zinc-900/90 via-zinc-900/60 to-transparent" />
                    </div>
                ))}
            </div>

            <div className="container mx-auto px-8 max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-16 relative z-10 w-full">

                {/* Left Titling */}
                <div className="lg:col-span-5 flex flex-col justify-start pt-4">
                    <span className="text-xs font-mono tracking-[0.2em] uppercase mb-8 text-white/50">02. The Formula</span>
                    <h2 className="text-5xl lg:text-7xl font-serif leading-[1.1] tracking-tight">
                        Clinically proven.<br /><span className="italic font-light">Ethereal finish.</span>
                    </h2>
                </div>

                {/* Right Accordion List */}
                <div className="lg:col-span-7 flex flex-col pt-8 lg:pt-0">
                    <div className="border-t border-white/20">
                        {INGREDIENTS.map((item, index) => {
                            const isActive = activeIndex === index;
                            return (
                                <div
                                    key={item.id}
                                    className="group block border-b border-white/20 hover-target cursor-pointer transition-colors"
                                    onMouseEnter={() => setActiveIndex(index)}
                                    onClick={() => setActiveIndex(isActive ? null : index)}
                                >
                                    <div className="py-8 flex items-center justify-between">
                                        <div className="flex items-baseline gap-6 lg:gap-12">
                                            <span className="text-xs font-mono text-white/40">{item.id}</span>
                                            <h3 className={clsx(
                                                "text-3xl md:text-5xl font-serif transition-colors duration-500",
                                                isActive ? "text-white" : "text-white/60 group-hover:text-white"
                                            )}>
                                                {item.name}
                                            </h3>
                                        </div>
                                        <div className="text-white/40 transition-transform duration-500">
                                            {isActive ? <Minus className="w-6 h-6" strokeWidth={1} /> : <Plus className="w-6 h-6" strokeWidth={1} />}
                                        </div>
                                    </div>

                                    {/* Expandable Content */}
                                    <div
                                        className={clsx(
                                            "overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.87,0,0.13,1)]",
                                            isActive ? "max-h-64 opacity-100 pb-8" : "max-h-0 opacity-0"
                                        )}
                                    >
                                        <div className="pl-12 lg:pl-20 pr-8 lg:pr-32">
                                            <p className="font-sans text-white/70 leading-relaxed text-lg">
                                                {item.desc}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

            </div>
        </section>
    );
}
