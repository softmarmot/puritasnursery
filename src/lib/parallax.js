// Svelte action: moves an element vertically as its container scrolls past,
// for a parallax effect. One shared, passive scroll listener updates every
// element once per animation frame. Off under prefers-reduced-motion.
//
//   <div use:parallax={{ depth: 0.15 }}>
//
// depth > 0 lags behind the page (feels farther away), depth < 0 runs ahead
// (feels closer). The offset is measured from where the container is centered
// on screen and capped at `max` px, so give layers some overscan.

const items = new Set();
let frame = 0;
let listening = false;
const reduced = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

function update() {
  frame = 0;
  const mid = innerHeight / 2;
  for (const it of items) {
    const box = it.node.parentElement.getBoundingClientRect();
    if (box.bottom < -200 || box.top > innerHeight + 200) continue;
    const delta = box.top + box.height / 2 - mid;
    const y = Math.max(-it.max, Math.min(it.max, delta * it.depth));
    it.node.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
  }
}

const schedule = () => (frame ||= requestAnimationFrame(update));

export function parallax(node, { depth = 0.15, max = 80 } = {}) {
  if (reduced()) return {};
  const it = { node, depth, max };
  items.add(it);
  node.style.willChange = 'transform';
  if (!listening) {
    addEventListener('scroll', schedule, { passive: true });
    addEventListener('resize', schedule);
    listening = true;
  }
  schedule();
  return {
    update({ depth = 0.15, max = 80 } = {}) {
      Object.assign(it, { depth, max });
      schedule();
    },
    destroy() {
      items.delete(it);
      if (!items.size) {
        removeEventListener('scroll', schedule);
        removeEventListener('resize', schedule);
        listening = false;
      }
    }
  };
}
