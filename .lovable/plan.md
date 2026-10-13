# SafeSphere Tamil Nadu Heritage Redesign

## Goal
Replace SafeSphere’s current visual presentation with an immersive Tamil Nadu heritage travel experience while retaining its existing routes, navigation, content, safety information, map, alerts, assistant, emergency actions, and profile.

## Design and implementation
- Establish a Tamil heritage visual system: terracotta, sandstone, bronze, temple red, turmeric gold, deep green, and ivory, with editorial typography, temple carving details, textile/kolam motifs, and restrained transitions instead of neon/glass effects.
- Turn the existing home route into a scroll-led journey through Tamil Nadu, preserving the existing safety score, risk/weather/crowd/trend information, nearby safe places, contacts, and AI entry within journey sections rather than restoring a conventional dashboard.
- Redesign onboarding, map, assistant, alerts, profile, and SOS in the shared heritage style. Keep every existing route and its current content/actions; do not add backend services or change data/business behavior.
- Add a reusable React Three Fiber scenic element for Tamil architecture and travel artifacts. Use an original bundled scenic visual asset and a small, stylized procedural temple composition if a verified CC0 gopuram model is unavailable.
- Use GSAP ScrollTrigger on the journey page for section reveals, layered parallax, and a scroll-progress signal that guides the 3D camera/object. Load browser-only animation and 3D modules after hydration, clean up triggers/timelines, and respect reduced motion.
- Keep mobile/lightweight rendering inexpensive: cap device pixel ratio, limit scene geometry and animation work, and use a simplified static/low-motion treatment on mobile or reduced-motion devices. Retain readable, accessible DOM controls above the canvas.
- Define semantic color and typography tokens in the global stylesheet and remove the old neon/glass visual language from the redesigned screens.
- Give every content route its own descriptive title, description, Open Graph title/description/type, and Twitter card metadata.

## Technical details
- Use React Three Fiber v9 with Three.js and GSAP/ScrollTrigger as browser-only dependencies; keep route-level UI SSR-safe and dynamically mount the scene after hydration.
- Keep route files and existing navigation destinations; implement the cinematic, GSAP-controlled scroll experience on the existing `/app/` route.
- Use CSS/semantic tokens for interface styling and retain DOM-rendered forms, links, and buttons for accessibility.

## Verification
- Confirm all existing routes still render and preserve their current named sections, route links, and data/actions.
- Use the running browser preview to check the journey’s scroll-controlled sections and rendered 3D scene, plus the mobile layout and navigation.
- Check preview diagnostics and the build after changes; resolve errors before completion.