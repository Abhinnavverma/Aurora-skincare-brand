"use client";

import { useRef } from "react";
import MagneticButton from "./MagneticButton";
import { ArrowRight } from "lucide-react";

const PRODUCTS = [
    {
        id: 1,
        name: "The Golden Hour Serum",
        size: "30 ML / 1.0 FL OZ",
        price: "$85",
        img: "/assets/product_serum.png"
    },
    {
        id: 2,
        name: "Ethereal Barrier Cream",
        size: "50 ML / 1.7 FL OZ",
        price: "$120",
        img: "/assets/product_cream_jar.png"
    },
    {
        id: 3,
        name: "Luminous Cleansing Balm",
        size: "100 ML / 3.4 FL OZ",
        price: "$65",
        img: "/assets/product_balm_tub.png"
    }
];

export default function ShopGrid() {
    const containerRef = useRef<HTMLDivElement>(null);

    return (
        <section
            ref={containerRef}
            id="shop"
            className="w-full min-h-screen bg-[#FAF9F6] text-[#1A1A1A] py-32 px-8 z-30 relative"
        >
            <div className="container mx-auto max-w-7xl">

                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
                    <div>
                        <span className="text-xs font-mono tracking-[0.2em] uppercase mb-6 block text-[#1A1A1A]/50">04. The Essentials</span>
                        <h2 className="text-5xl lg:text-7xl font-serif leading-[1.1] tracking-tight">
                            Curated for the<br /><span className="italic">Daily Ritual.</span>
                        </h2>
                    </div>
                    <MagneticButton className="hidden md:block">
                        <button className="group flex items-center gap-4 text-xs font-mono tracking-widest uppercase pb-2 border-b border-[#1A1A1A]/20 hover:border-[#1A1A1A] transition-colors hover-target">
                            View All Routine <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                        </button>
                    </MagneticButton>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
                    {PRODUCTS.map((item) => (
                        <div key={item.id} className="group cursor-pointer hover-target flex flex-col">

                            {/* Image Container with Hover Effects */}
                            <div className="w-full aspect-[4/5] overflow-hidden bg-zinc-100 mb-6 relative rounded-sm">
                                <img
                                    src={item.img}
                                    alt={item.name}
                                    className="w-full h-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105"
                                />

                                {/* Add to Bag Reveal Slider */}
                                <div className="absolute bottom-0 w-full translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] bg-white/90 backdrop-blur-md p-4">
                                    <button className="w-full py-4 bg-[#1A1A1A] text-[#FAF9F6] font-mono text-[10px] tracking-widest uppercase hover:bg-black transition-colors rounded-sm flex justify-between px-6 items-center">
                                        <span>Add to Bag</span>
                                        <span>{item.price}</span>
                                    </button>
                                </div>
                            </div>

                            {/* Typography Details */}
                            <div className="flex flex-col gap-2">
                                <h3 className="text-2xl font-serif text-[#1A1A1A] group-hover:text-[#1A1A1A]/70 transition-colors">
                                    {item.name}
                                </h3>
                                <div className="flex justify-between items-center text-xs font-mono tracking-widest text-[#1A1A1A]/50 uppercase">
                                    <span>{item.size}</span>
                                    <span>{item.price}</span>
                                </div>
                            </div>

                        </div>
                    ))}
                </div>

                {/* Mobile View All */}
                <div className="mt-16 block md:hidden flex justify-center">
                    <button className="group flex items-center gap-4 text-xs font-mono tracking-widest uppercase pb-2 border-b border-[#1A1A1A]/20 hover:border-[#1A1A1A] transition-colors hover-target">
                        View All Routine <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                    </button>
                </div>

            </div>
        </section>
    );
}
