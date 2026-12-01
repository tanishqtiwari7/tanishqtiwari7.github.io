// Every Pico looks towards the cursor. One listener, at most one update per frame.
export function watchWithPicos() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let x = 0;
  let y = 0;
  let queued = false;

  window.addEventListener("pointermove", (event) => {
    x = event.clientX;
    y = event.clientY;
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      document.querySelectorAll<HTMLElement>(".pico-sprite").forEach((sprite) => {
        const box = sprite.getBoundingClientRect();
        if (box.bottom < 0 || box.top > window.innerHeight) return;
        const dx = x - (box.left + box.width / 2);
        const dy = y - (box.top + box.height / 2);
        const distance = Math.hypot(dx, dy) || 1;
        const reach = box.width * 0.13;
        sprite.style.setProperty("--look-x", `${(dx / distance) * reach}px`);
        sprite.style.setProperty("--look-y", `${(dy / distance) * reach}px`);
      });
    });
  });
}
