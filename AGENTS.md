# Project implementation rules

- Keep heritage-scene Three.js and GSAP browser-only by importing them from client effects, because the existing routes use TanStack Start SSR.
- Keep SafeSphere's existing routes and safety content as the source of truth when changing visual presentation, so redesigns do not silently change product behavior.