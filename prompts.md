# Aurora System: Master AI Prompts Guide

This document contains the master generalized prompts used to generate the assets and structural code for an Awwwards-tier, cinematic scrolling website. You can use these prompts as a "plug-and-play" system to generate a similar aesthetic for any brand or product domain (e.g., tech hardware, automotive, high-end fashion, luxury hospitality).

---

## 1. Asset Generation Prompts (DALL-E 3 / Midjourney)

When generating assets for the site, maintaining a consistent lighting and textural language is critical to the premium feel.

### Hero Sequence (Image Sequence Generation)
* *If generating the scroll sequence frames via AI instead of 3D software:*
> **Prompt:** "A cinematic, photorealistic 3D render of a [Product Type] floating in an ethereal void. Warm, dramatic studio lighting casting soft reflections. The object is slowly rotating. Absolute minimalist luxury aesthetic. Rendered in Unreal Engine 5, 8k resolution, photorealistic."
*(Generate multiple angles and interpolate, or use a 3D tool like Blender to render a 240-frame sequence).*

### Section: The Ingredients (Macro Textures)
> **Prompt:** "Macro photography of [Target Element / Texture]. Extreme close-up showing intricate details and textures. Dramatic studio lighting, sharp reflections. High-end, scientific but beautiful and luxurious aesthetic. [Color profile, e.g., High-contrast black and white / Warm golden hour tones]."
* *Example:* "Macro photography of a single, perfectly spherical water droplet resting on a clean glass surface."

### Section: The Glow Up (Lifestyle & Environment Gallery)
> **Prompt:** "Editorial lifestyle photography. [Subject/Action, e.g., Close-up portrait of a subject with radiant skin / A sleek sports car on a coastal highway]. Soft golden hour lighting. Minimalist aesthetic, luxury campaign style. High resolution, [Color Profile, e.g., muted warm tones / cinematic teal and orange]."

### Section: The Shop Grid (Product Photography)
> **Prompt:** "Product photography. A luxurious, minimalist [Product container / object] sitting on a sleek, raw [Material, e.g., stone / brushed metal] pedestal. The brand label is completely blank. The lighting is dramatic, casting a soft shadow, with a faint glow from behind. High-end commercial photography. [Color Profile]."

---

## 2. Architecture & Code Generation Prompts (LLM)

Use these prompts to instruct an AI coding assistant (like Cursor, Copilot, or Antigravity) to build the structural components.

### Core Foundation: Lenis & GSAP Setup
> **Prompt:** "Initialize a Next.js App Router project with Tailwind CSS. Set up `@studio-freight/lenis` for global smooth scrolling physics. Then, create a `CanvasSequence` component that maps an array of 240 images to a full-screen `<canvas>`. Use `gsap` and `ScrollTrigger` to pin the canvas container and scrub through the image array based on the user's scroll depth over a `6000px` scroll distance."

### Component: The Floating Island Navigation
> **Prompt:** "Create a React component for a 'Floating Island' Navigation using Tailwind CSS and GSAP. By default, it should be a small, pill-shaped sticky navbar centered at the top of the viewport (`fixed`, `z-50`). It should contain a 'Menu' button. When clicked, use a GSAP timeline to smoothly animate the container's `width`, `height`, and `border-radius`, expanding it into a complete modal overlay. Stagger-fade in a list of navigation links inside the modal."

### Mechanics: The Scroll Handoff
> **Prompt:** "Implement a 'Scroll Handoff' to transition from the pinned GSAP Canvas sequence to a standard DOM layout. In `page.tsx`, give the canvas container wrapping div a `mb-[100vh]` spacer. Configure the GSAP ScrollTrigger timeline inside the Canvas component to animate its wrapper's `opacity` to `0` during the final 20% of the timeline. Place the standard React text and grid sections immediately after the Canvas wrapper component in the DOM so that the user seamlessly scrolls into them as the canvas fades out."

### Component: Text Reveal (Philosophy Section)
> **Prompt:** "Create a minimalist text section using React and Tailwind. Use a large, dramatic Serif font. Split the `<h2>` text into individual words, wrapping each word in a `<span>` with `overflow: hidden`, and an inner `<span>` containing the word itself, translated down (`translate-y-full`). Use GSAP ScrollTrigger to stagger-animate the inner spans to `y: 0` when the section scrolls into view."

### Component: The Horizontal Scroll Gallery
> **Prompt:** "Create a Horizontal Scroll Gallery using GSAP in React. The main container should be `100vh`. Inside, a wrapper `div` should contain an array of image cards placed horizontally side-by-side (`whitespace-nowrap`). Use GSAP ScrollTrigger to `pin` the main container, and translate the inner wrapper along the X-axis (`x: -[total width minus viewport width]`) tied to the `scrub` value, creating a fake horizontal scroll effect."

### Component: The Curtain Reveal Footer
> **Prompt:** "Build an Architectural Footer using React and Tailwind. It should be a standard footer element, but styled to take up `100vh` and sit at `fixed bottom-0 left-0` with `z-index: 10`. The main page wrapper above it should have a higher `z-index` (e.g., `z-30`) and a `margin-bottom` equal to the viewport height (`mb-[100vh]`). This CSS stacking will create a 'curtain reveal' effect, where the footer appears to be sitting statically underneath the page as the user scrolls past the bottom edge of the content."

### Micro-Interactions: Magnetic Button & Custom Cursor
> **Prompt:** "Create two React utility components using GSAP `quickTo` for high-performance physics:
> 1. A `CustomCursor` that replaces the OS pointer with a small, stylized dot. On `mousemove`, smoothly interpolate its position to the client coordinates.
> 2. A `MagneticButton` wrapper. On hover, the button element should elastically pull towards the mouse cursor's relative coordinates within the bounding box, returning to center with a bounce ease when the mouse leaves."
