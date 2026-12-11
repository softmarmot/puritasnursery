<script>
  // Night scene behind the Holiday Train card. The locomotive faces left, so
  // as the visitor scrolls the landscape slides right in layers (stars
  // slowest, near trees fastest), the sleepers rush past, the wheels turn and
  // the train rocks: it runs while you scroll and stops when you stop. The
  // chimney keeps puffing either way. Still under reduced motion.
  import { onMount } from 'svelte';

  let root;
  let running = $state(false);
  let slides = $state([]);
  let sleepers = $state();
  let rock = $state();
  let wheels = $state([]);

  // How far each layer travels per pixel scrolled, in scene units.
  const TRACK = 0.9;
  const speeds = [0.03, 0.14, 0.45];

  onMount(() => {
    const io = new IntersectionObserver(([e]) => (running = e.isIntersecting), { rootMargin: '200px' });
    io.observe(root);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return () => io.disconnect();

    let frame = 0;
    const update = () => {
      frame = 0;
      const box = root.getBoundingClientRect();
      if (box.bottom < -200 || box.top > innerHeight + 200) return;
      const d = Math.max(0, scrollY) * TRACK;
      // Each tile is 600 wide and drawn twice, so wrapping at 600 is seamless.
      slides.forEach((el, i) => el && el.setAttribute('transform', `translate(${(((d * speeds[i]) % 600) - 600).toFixed(2)} 0)`));
      sleepers?.setAttribute('stroke-dashoffset', (-(d % 24)).toFixed(2));
      rock?.setAttribute('transform', `translate(0 ${(Math.sin(d / 9) * 1.3).toFixed(2)})`);
      wheels.forEach((el, i) => {
        if (!el) return;
        const [cx, cy, r] = wheelSpecs[i];
        el.setAttribute('transform', `rotate(${((-d / r) * 57.2958) % 360} ${cx} ${cy})`);
      });
    };
    const onScroll = () => (frame ||= requestAnimationFrame(update));
    addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => {
      io.disconnect();
      removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  });

  const wheelSpecs = [[25, 84, 13], [85, 84, 13], [140, 84, 11], [190, 84, 11], [240, 84, 11], [290, 84, 11]];

  // One 600-wide tile per layer; each is drawn twice side by side and slides
  // left by exactly one tile, so the loop is seamless.
  const stars = [
    [30, 60, 2], [95, 140, 1.4], [160, 110, 1.6], [215, 30, 1.8], [250, 190, 1.4], [300, 50, 2.2], [350, 130, 1.4],
    [420, 90, 1.6], [470, 200, 1.4], [540, 40, 2], [575, 150, 1.6], [120, 215, 1.2], [385, 220, 1.2]
  ];
  const nearTrees = [
    [70, 110, 50], [235, 80, 38], [420, 140, 60], [545, 95, 44]
  ]; // [x, height, half width]
  const lights = ['#e9b949', '#f4a3b5', '#e9b949', '#fbe7b5'];
</script>

<div bind:this={root} class="train-scene absolute inset-0 overflow-hidden bg-[#1b3326]" class:running aria-hidden="true">
  <svg viewBox="0 0 600 540" preserveAspectRatio="xMidYMid slice" class="block h-full w-full">
    <defs>
      <linearGradient id="ts-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#14261c" /><stop offset="1" stop-color="#1f3d2b" />
      </linearGradient>
      <mask id="ts-crescent">
        <rect width="600" height="540" fill="#fff" />
        <circle cx="480" cy="64" r="20" fill="#000" />
      </mask>
    </defs>
    <rect width="600" height="540" fill="url(#ts-sky)" />

    <!-- moon: too far away to move -->
    <circle cx="470" cy="70" r="22" fill="#f7e9c2" opacity=".9" mask="url(#ts-crescent)" />

    <!-- stars -->
    <g bind:this={slides[0]} transform="translate(-600 0)">
      {#each [0, 600] as dx}
        <g transform="translate({dx} 0)" fill="#fff" opacity=".75">
          {#each stars as [x, y, r]}<circle cx={x} cy={y} {r} />{/each}
        </g>
      {/each}
    </g>

    <!-- far hills with distant trees -->
    <g bind:this={slides[1]} transform="translate(-600 0)">
      {#each [0, 600] as dx}
        <g transform="translate({dx} 0)">
          <path d="M0 300 Q75 255 150 285 T300 280 T450 270 T600 300 V340 H0Z" fill="#203f2a" />
          <g fill="#1a3624">
            <path d="M40 300 l14-34 l14 34z M190 290 l12-30 l12 30z M330 290 l16-38 l16 38z M500 288 l12-28 l12 28z" />
          </g>
        </g>
      {/each}
    </g>

    <!-- near trees with holiday lights -->
    <g bind:this={slides[2]} transform="translate(-600 0)">
      {#each [0, 600] as dx}
        <g transform="translate({dx} 0)">
          {#each nearTrees as [x, h, w], i}
            <path d="M{x - w} 330 L{x} {330 - h} L{x + w} 330Z" fill={i % 2 ? '#2b5239' : '#2f5a35'} />
            <g fill={lights[i]}>
              <circle cx={x - w * 0.4} cy={330 - h * 0.25} r="3.5" />
              <circle cx={x + w * 0.3} cy={330 - h * 0.4} r="3.5" />
              <circle cx={x - w * 0.1} cy={330 - h * 0.6} r="3.5" />
              <circle cx={x + w * 0.5} cy={330 - h * 0.12} r="3.5" />
            </g>
          {/each}
        </g>
      {/each}
    </g>

    <!-- ground and track: the rail is still, the sleepers rush past -->
    <rect y="333" width="600" height="207" fill="#16291d" />
    <path d="M0 330 H600" stroke="#6b5a48" stroke-width="6" />
    <path bind:this={sleepers} d="M0 340 H600" stroke="#6b5a48" stroke-width="3" stroke-dasharray="14 10" />

    <!-- train -->
    <g transform="translate(150 240)">
      <!-- steam from the chimney (front of the train is on the left, so it trails right) -->
      <g fill="#fff">
        {#each [0, 1, 2, 3] as i}
          <circle class="puff" style="animation-delay: {i * -0.6}s" cx="23" cy="-4" r="9" />
        {/each}
      </g>
      <g bind:this={rock}>
        <rect x="0" y="20" width="110" height="60" rx="8" fill="#c8623a" />
        <rect x="70" y="-10" width="40" height="40" rx="5" fill="#a94e2b" />
        <rect x="12" y="0" width="22" height="26" rx="3" fill="#2f2f2f" />
        <rect x="78" y="0" width="24" height="20" rx="3" fill="#f7d9a8" />
        <rect x="120" y="30" width="90" height="50" rx="6" fill="#4f7d4a" />
        <rect x="220" y="30" width="90" height="50" rx="6" fill="#e9b949" />
        <path d="M110 62 H120 M210 62 H220" stroke="#2b2b2b" stroke-width="4" />
      </g>
      {#each wheelSpecs as [cx, cy, r], i}
        <g bind:this={wheels[i]}>
          <circle {cx} {cy} {r} fill="#2b2b2b" />
          <path d="M{cx - r + 3} {cy} H{cx + r - 3} M{cx} {cy - r + 3} V{cy + r - 3}" stroke="#6b6b6b" stroke-width="2" />
          <circle {cx} {cy} r="2.5" fill="#9a9a9a" />
        </g>
      {/each}
    </g>
  </svg>
</div>

<style>
  .puff {
    opacity: 0;
    transform-box: fill-box;
    transform-origin: center;
    animation: puff 2.4s ease-out infinite;
    animation-play-state: paused;
  }
  .running .puff {
    animation-play-state: running;
  }
  @keyframes puff {
    0% {
      opacity: 0;
      transform: translate(0, 0) scale(0.4);
    }
    12% {
      opacity: 0.9;
    }
    100% {
      opacity: 0;
      transform: translate(45px, -85px) scale(2.2);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .puff {
      animation: none;
    }
    .puff:first-child {
      opacity: 0.9;
    }
  }
</style>
