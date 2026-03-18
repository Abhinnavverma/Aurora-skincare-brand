import CanvasSequence from "@/components/CanvasSequence";
import SmoothScroller from "@/components/SmoothScroller";
import CustomCursor from "@/components/CustomCursor";

import PhilosophySection from "@/components/PhilosophySection";
import AccordionSection from "@/components/AccordionSection";
import HorizontalGallery from "@/components/HorizontalGallery";
import ShopGrid from "@/components/ShopGrid";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <SmoothScroller>
      <CustomCursor />
      <main className="relative min-h-screen bg-[#FAF9F6] cursor-none overflow-x-hidden">

        {/*
          Z-Index architecture:
          Canvas is pinned, has higher z-index (30 or 40 depending on active state)
          Philosophy, Accordion, Gallery, Shop sit z-30
          Footer sits at z-10 bottom-0 fixed
        */}
        <div className="relative z-30 bg-[#FAF9F6] mb-[100vh]">
          {/* 
            The Canvas Sequence acts as the 500vh initial spacer.
            It wraps itself in a pin, then unsticks.
          */}
          <CanvasSequence />

          <PhilosophySection />
          <AccordionSection />
          <HorizontalGallery />
          <ShopGrid />
        </div>

        {/* 
          Architectural Footer Curtain Reveal 
          Because the content above has mb-[100vh] (equivalent to footer height) 
          and a higher z-index, when you scroll to the very bottom, it reveals 
          this sticky fixed footer underneath it.
        */}
        <div className="fixed bottom-0 left-0 w-full h-screen z-10 pointer-events-auto">
          <Footer />
        </div>

      </main>
    </SmoothScroller>
  );
}
