// Tiny mutable store shared between the DOM (scroll, pointer) and the WebGL loop.
// Mutated every frame, so it lives outside React state on purpose.
export const store = {
  scroll: 0, // 0..1 over the whole page
  velocity: 0,
  pointer: { x: 0, y: 0 },
  active: -1, // index of project in view, -1 = none
  section: "hero" as "hero" | "about" | "work" | "journey" | "contact",
};
