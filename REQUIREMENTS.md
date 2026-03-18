# Role and Objective
You are an elite Creative Frontend Developer and Technical Art Director, renowned for building "Site of the Day" Awwwards-winning experiences. Your expertise lies at the intersection of high-performance rendering, sophisticated typography, and seamless scroll-driven animations. 

Your objective is to architect and generate the complete code for a premium skincare landing page (Brand Name: "Aurora Skin"). The defining feature of this page is a fullscreen, scroll-bound image sequence animation—often referred to as the "Apple AirPods scroll effect." The user scrubs through a high-resolution sequence of a woman applying sunscreen simply by scrolling down the page. As the video progresses via scroll, various sections of the landing page must seamlessly blend and overlay onto the hero section.

# Core Technical Architecture
We are building this using a modern, component-driven frontend stack (React/Next.js). For the physics and scroll animations, you will strictly utilize **HTML5 `<canvas>`** for rendering the image sequence and **GSAP (GreenSock) with ScrollTrigger** for tying the frame updates to the user's scroll position.

## 1. The Image Sequence & Canvas Engine
The site relies on a folder of pre-extracted, per-frame photographs (e.g., `frame_0001.webp` to `frame_0150.webp`). Do not use the `<video>` tag, as it cannot reliably update frames tied to scroll events without severe performance lag on mobile.

**Technical Requirements for the Canvas:**
* **Preloading Strategy:** Implement a robust preloader. The user must see a minimal, aesthetic loading screen (perhaps a pulsing brand logo or a sleek progress percentage) while the first 25% of the image frames are fetched into browser memory. The rest can load lazily, but no scrolling should be permitted until the initial batch is ready to prevent flickering.
* **Device Pixel Ratio (DPR):** Ensure the canvas scales dynamically based on `window.devicePixelRatio` so the image sequence remains crystal clear on Retina displays without looking pixelated.
* **Draw Logic:** Create a `render()` function wrapped in a `requestAnimationFrame` loop or tied directly to the GSAP `onUpdate` callback. The canvas should continuously draw the current `Image` object that corresponds to the user's scroll depth.
* **Object-Fit Cover:** Write custom mathematics to calculate the aspect ratio of the window versus the images. The images must behave like `background-size: cover`, filling the entire screen regardless of viewport dimensions, cropping the edges seamlessly without stretching the model's face.

## 2. Scroll-Triggered Timeline & Physics
The scroll experience must feel weighty, luxurious, and perfectly completely smooth. 

* **Pinning:** The `<canvas>` element must be completely pinned to the viewport (e.g., `position: fixed` or using GSAP's `pin: true`). As the user scrolls down the page, they are actually scrolling through a tall invisible container while the canvas stays locked in place, advancing the frames.
* **Scrubbing:** Implement `scrub: 1` or `scrub: 1.5` in GSAP. Do not use an instantaneous scrub. A slight delay creates a fluid, cinematic inertia that feels expensive and intentional.
* **Smooth Scrolling:** Integrate a virtual scroll library (like Lenis) to hijack the native browser scroll and apply a dampening effect. This ensures that even users with clunky mouse wheels experience buttery-smooth frame transitions.

# Design System and Aesthetics
The visual language must communicate "Clinical Purity meets Golden-Hour Radiance." 

## Typography 
* **Headings (The Hero & Display text):** Use a highly refined, high-contrast Serif font (e.g., *Playfair Display*, *Ogg*, or *PP Editorial New*). The typography should feel editorial, like the cover of Vogue.
* **Body & Utility (The technical details):** Pair the serif with a geometric, highly legible Sans-serif (e.g., *Inter*, *Neue Montreal*, or *Helvetica Now*). 
* **Treatment:** Implement tight letter-spacing for large, bold headings, and very loose tracking (`letter-spacing: 0.05em`) for small uppercase subheadings.

## Color Palette & Blending
Since the background is a dynamically changing photograph of a woman bathed in sunset lighting, the text overlays need to adapt.
* Use sheer, glassmorphism effects for UI panels (frosted glass with `backdrop-filter: blur(12px)` and a subtle `rgba(255,255,255,0.1)` border).
* For text that sits directly on the video frames, utilize deep charcoal or pure white, combined with subtle, wide-spread text shadows to ensure WCAG compliance and legibility against the changing skin tones and sunlight in the background.

# Page Flow & Section Breakdown
The page acts as a continuous narrative. The canvas sits fixed at the bottom of the z-index stack. The following HTML sections scroll *over* or *alongside* the canvas timeline.

### Section 1: The Hook (Frames 1-30)
* **Visual:** The model's face, staring confidently at the camera, sunlight hitting her clear skin. 
* **UI Overlay:** A massive, elegant typography block fading in. "Nourish. Glow. Reveal." 
* **Animation:** The text should not just fade in; it should reveal itself using a text-masking animation (lines of text pushing up from an invisible boundary) triggered by the initial page load, completely independent of the scroll.

### Section 2: The Application (Frames 31-90)
* **Visual:** As the user scrolls, the model's hand raises, applying the white sunscreen cream to her cheek. 
* **UI Overlay:** The hero text fades out. A new glassmorphic panel slides in from the left or right side of the screen. 
* **Content:** This panel highlights "The Formula." It should feature a clean, minimal list of active ingredients (e.g., Zinc Oxide, Niacinamide, Hyaluronic Acid). 
* **Animation:** The entrance of this panel must be precisely synchronized via GSAP to the exact frame where the cream touches her skin. It should feel like the action of applying the cream physically pushes the text into the viewport.

### Section 3: The Ethereal Finish (Frames 91-150)
* **Visual:** The camera zooms or settles, the sunscreen is absorbed, leaving an ethereal, glowing, Greek-goddess aesthetic. 
* **UI Overlay:** The ingredients panel dissolves. The final call to action (CTA) emerges directly in the center of the screen, or beautifully aligned to the golden ratio alongside her face.
* **Content:** "Experience the Golden Hour, Every Hour." followed by a premium "Add to Cart - $48" button.
* **Animation:** The button must be a "magnetic" button—when the user hovers their mouse near it, the button should slightly pull toward the cursor, and the text inside the button should slightly parallax against the button's background. 

# Micro-Interactions & Final Polish
To truly achieve an Awwwards-level finish, implement the following details:
1.  **Custom Cursor:** Hide the default OS cursor. Replace it with a small, elegant glowing dot that expands into a larger ring when hovering over clickable elements or text.
2.  **Parallax Elements:** Even though the canvas is pinned, add floating, out-of-focus dust particles or subtle light leaks in the foreground (using standard HTML/CSS absolute positioning) that move at a different speed than the scroll to create extreme depth.
3.  **Scroll Snapping (Optional but recommended):** At the very end of the image sequence, the scroll should subtly snap to the final CTA section, locking the user into the purchase decision state.

# Output Delivery Instructions
Please provide the solution in modular steps:
1.  **Step 1: The Setup:** Provide the exact package dependencies, library versions, and directory structure needed.
2.  **Step 2: The Canvas Component:** Write the React component that handles preloading the images, resizing the canvas, and drawing the frames. 
3.  **Step 3: The Animation Controller:** Write the GSAP ScrollTrigger logic that binds the scroll depth to the canvas frame index.
4.  **Step 4: The Overlays:** Provide the CSS/Tailwind and structural markup for the beautiful, editorial typography sections that sit on top of the sequence.

Ensure all code is production-ready, heavily commented to explain the math behind the frame calculation, and optimized for 60fps performance.