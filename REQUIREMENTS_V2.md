# Role and Objective
You are an elite Creative Frontend Developer and Technical Art Director, specializing in high-performance, Awwwards-winning web experiences. Your objective is to build a complete, production-ready landing page for a premium skincare brand ("Aurora Skin") using React/Next.js, Tailwind CSS, and GSAP. 

Previously, we established the core hero section: a fullscreen, scroll-bound image sequence (HTML5 Canvas + GSAP ScrollTrigger) showing a woman applying skincare. 

**Your new directive is to architect the ENTIRE landing page around this hero.** You must implement a "Floating Island" modern navigation system and seamlessly blend the canvas scroll sequence into the rest of the standard page sections (Benefits, Testimonials, Shop, Footer) without any jarring jumps or layout shifts.

# 1. The "Floating Island" Navigation System
Implement a modern, interactive navigation component that sits completely independent of the document flow (`position: fixed`, `z-index: 50`).

* **Default State (The Pill):** A sleek, pill-shaped container centered at the top (or bottom, if viewport is mobile) of the screen. 
    * Background: A soft, pale sage green (similar to `#DCE3D6`) or a frosted glass effect (`backdrop-filter: blur(16px)` with a semi-transparent white).
    * Layout: Flexbox, `justify-between`. 
    * Content: Left: "WHERE TO BUY?", Center: A minimalistic Brand Logo or Icon, Right: "MENU" with a custom 2-line hamburger icon.
    * Typography: Uppercase, monospace or highly tracked sans-serif, size `text-xs`.
* **Expanded State (The Menu Modal):** When "MENU" is clicked, do not just toggle a class. Use GSAP or Framer Motion to seamlessly animate the pill expanding outward into a larger, rounded rectangle panel.
    * Inside the panel, display a list of links (Philosophy, The Bottle, Skincare, Creators).
    * Each link should have a subtle 1px border-bottom (`border-gray-300/30`).
    * Include a custom `<select>` dropdown for "ENGLISH" and a bold, black CTA button ("WHERE TO BUY? ↗") at the bottom of the expanded modal.
    * The transition must be buttery smooth, morphing the container's `width`, `height`, and `border-radius`.

# 2. The GSAP "Scroll Handoff" (Crucial Blending Logic)
The transition from the Hero Canvas to the rest of the page must be flawless.

* **The Wrapper Setup:** Wrap the `<canvas>` in a `sticky` or `fixed` container (e.g., `<div id="canvas-container" class="h-screen w-full sticky top-0">`).
* **The ScrollTrack:** Create a massive invisible spacer `div` immediately after the wrapper (e.g., `height: 500vh`). This dictates how long the user scrolls to scrub the video.
* **The Handoff:** As the user scrolls past the `500vh` spacer and the image sequence reaches its final frame, the `Sticky` container naturally un-sticks, and the subsequent standard HTML sections (Section 3, 4, 5) simply flow up from the bottom of the screen, pushing the canvas out of view.
* **Transition Effect:** To make this elegant, tie the canvas `opacity` to the very end of the ScrollTrigger. As the subsequent section begins to overlap, the canvas should gently fade to black or a warm brand color, acting as a backdrop for the incoming content.

# 3. Comprehensive Section Architecture
Immediately following the scroll-spacer, implement the following sections. They must feel like a natural continuation of the high-end editorial vibe established in the hero.

## Section 3: The Philosophy (Text & Texture)
* **Vibe:** Minimalist, airy, heavy focus on typography.
* **Layout:** A CSS Grid layout. Left side empty or containing a slow-rotating 3D aesthetic element/SVG starburst. Right side containing a large block of text.
* **Typography:** Use the primary Serif font (e.g., *Playfair Display*). The text should be large (`text-4xl` or `text-5xl`). "Skincare is not a routine. It is a ritual."
* **Interaction:** Use GSAP `SplitText` (or a custom word-wrap implementation) to reveal the text word-by-word as the user scrolls into this section.

## Section 4: The Ingredients (Interactive Accordion)
* **Layout:** Full-width container with a dark background (`bg-zinc-900`) to create a dramatic contrast from the light hero section. Text becomes pure white.
* **Content:** A sleek, border-less accordion detailing the active ingredients. 
* **Interaction:** When an accordion item (e.g., "01. Niacinamide") is hovered or clicked, a high-quality macro image of the ingredient (or a corresponding texture) should fade in as a fixed background behind the accordion. 

## Section 5: The "Glow Up" (Horizontal Scroll Gallery)
* **Vibe:** Social proof, but treated like an art gallery.
* **Layout:** Instead of standard vertical scrolling, hijack the scroll here. When the user reaches this section, pin the section and translate the inner container along the X-axis (horizontal scroll).
* **Content:** Large, portrait-oriented lifestyle cards (aspect ratio 3:4) showing diverse models with glowing skin. 
* **Styling:** Cards should have a subtle parallax effect on the image inside the card as they move horizontally.

## Section 6: The Shop Grid
* **Layout:** Standard 3-column CSS grid (`grid-cols-1 md:grid-cols-3`).
* **Cards:** Minimalist product cards. Image on top, Name, Size, and Price below. 
* **Interaction:** On hover, the product image should smoothly scale up by 3% (`scale-103`), and a hidden "Add to Bag" button should slide up from the bottom of the card image area.

## Section 7: The Footer
* **Design:** Massive, architectural footer.
* **Top Half:** A giant marquee scrolling text that says "AURORA SKIN — GLOW REVEALED —" continuously moving horizontally.
* **Bottom Half:** Clean grid with standard links (Instagram, TikTok, Terms, Contact) and a beautiful, minimalist newsletter input field (just a bottom border, no background).
* **Interaction:** The entire footer should have a `reveal` effect. It sits underneath the previous section with `z-index: -1`, and as the user scrolls to the very bottom, the previous section translates up, revealing the footer underneath it like a curtain rising.

# 4. Global Typography & Styling Rules
* **Fonts:** Strictly pair a dramatic Serif (Headings) with a utilitarian, tight Sans-serif (Buttons, UI elements, Labels).
* **Spacing:** Use generous padding and margins (e.g., `py-32`, `gap-16`). Luxury design breathes; do not cramp elements.
* **Colors:** `#FAF9F6` (Off-white background), `#1A1A1A` (Almost black text), `#DCE3D6` (Sage green for accents/nav).
* **Cursor:** Implement a custom smooth-following dot cursor that scales up over links and images.
* **Scrolling:** You MUST wrap the entire application in a smooth-scrolling library like Lenis or Locomotive Scroll to give the page that "heavy," cinematic feel required for high-end web design.

# Output Requirements
1.  **Component Map:** Provide a brief tree structure of how these React components will be organized.
2.  **The Nav Code:** Provide the fully animated, expandable "Floating Island" Nav component code.
3.  **The Main Page Structure:** Provide the `page.tsx` (or equivalent) that imports the Canvas sequence and strings together the remaining sections with the correct scroll-spacer logic.
4.  **Section CSS/Tailwind:** Ensure all classes needed for the dark/light contrast shifts and layout grids are explicitly written.