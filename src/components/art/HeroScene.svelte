<script>
  // Full-width illustrated hero background in four layers. Back layers drift
  // slower than the page as you scroll, which gives the parallax depth.
  // Placeholder art: swap for a real photo of the greenhouse later.
  import { onMount } from 'svelte';

  // Share of the scroll distance each layer lags behind (0 = moves with the page).
  const speeds = [0.45, 0.3, 0.15, 0];
  let layers = $state([]);

  // Potted plants grow out of their pots as the hero scrolls away. Each one
  // scales from its pot rim; [center x in pot units, max extra size, delay].
  const growth = [
    [30, 0.55, 0],
    [35, 0.6, 0.08],
    [32, 0.5, 0.16],
    [29, 0.75, 0.04]
  ];
  let plants = $state([]);

  onMount(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      // Never negative: the bounce above the page top on Mac and phones must not
      // pull the layers up and uncover the section behind them.
      const y = Math.max(0, Math.min(scrollY, innerHeight * 1.2));
      layers.forEach((el, i) => el && (el.style.transform = `translate3d(0, ${(y * speeds[i]).toFixed(1)}px, 0)`));
      const progress = y / (innerHeight * 0.6);
      plants.forEach((el, i) => {
        if (!el) return;
        const [cx, extra, delay] = growth[i];
        const t = Math.min(1, Math.max(0, (progress - delay) / (1 - delay)));
        const eased = 1 - (1 - t) ** 2;
        const sx = 1 + extra * 0.6 * eased;
        const sy = 1 + extra * eased;
        el.setAttribute('transform', `translate(${cx} 0) scale(${sx.toFixed(3)} ${sy.toFixed(3)}) translate(${-cx} 0)`);
      });
    };
    const onScroll = () => (frame ||= requestAnimationFrame(update));
    addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => {
      removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  });

  // overflow-visible: each layer's art reaches above its box (the sky starts
  // well above the top), so moving a layer down never uncovers a gap.
  const box = 'absolute inset-0 h-full w-full overflow-visible will-change-transform';
  // On phones, frame the right part of the scene so the greenhouse stays whole.
  let narrow = $state(false);
  onMount(() => {
    const mq = matchMedia('(max-width: 640px)');
    const set = () => (narrow = mq.matches);
    set();
    mq.addEventListener('change', set);
    return () => mq.removeEventListener('change', set);
  });
  const vb = $derived(narrow ? '760 0 840 900' : '0 0 1600 900');
  const ar = $derived(narrow ? 'xMidYMax slice' : 'xMaxYMax slice');
</script>

<div class="absolute inset-0" aria-hidden="true">
  <!-- 1. sky and sun -->
  <svg bind:this={layers[0]} class={box} viewBox={vb} preserveAspectRatio={ar}>
    <defs>
      <linearGradient id="hs-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#f7d9a8" /><stop offset=".55" stop-color="#f3c58b" /><stop offset="1" stop-color="#e9a979" />
      </linearGradient>
    </defs>
    <rect x="0" y="-400" width="1600" height="1300" fill="url(#hs-sky)" />
    <circle cx="1240" cy="250" r="120" fill="#fbe7b5" opacity=".35" />
    <circle cx="1240" cy="250" r="82" fill="#fbe7b5" />
    <g fill="#fff6e4" opacity=".7">
      <ellipse cx="980" cy="170" rx="90" ry="22" /><ellipse cx="1030" cy="152" rx="56" ry="24" />
      <ellipse cx="1460" cy="320" rx="80" ry="18" /><ellipse cx="1500" cy="305" rx="44" ry="18" />
    </g>
  </svg>

  <!-- 2. far hills and distant trees -->
  <svg bind:this={layers[1]} class={box} viewBox={vb} preserveAspectRatio={ar}>
    <path d="M0 560 Q200 470 420 520 T860 500 T1260 470 T1600 500 V900 H0Z" fill="#a9c08f" />
    <g fill="#7fa36b">
      <circle cx="700" cy="500" r="26" /><circle cx="730" cy="508" r="20" />
      <circle cx="1380" cy="470" r="30" /><circle cx="1412" cy="480" r="22" />
    </g>
    <path d="M0 620 Q260 560 520 600 T1040 585 T1600 570 V900 H0Z" fill="#8fb07c" />
  </svg>

  <!-- 3. ground, greenhouse, trees -->
  <svg bind:this={layers[2]} class={box} viewBox={vb} preserveAspectRatio={ar}>
    <defs>
      <linearGradient id="hs-glass" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#e8f3ee" stop-opacity=".9" /><stop offset="1" stop-color="#bcd8c9" stop-opacity=".8" />
      </linearGradient>
      <linearGradient id="hs-ground" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#5c8a4f" /><stop offset="1" stop-color="#2f5a35" />
      </linearGradient>
    </defs>
    <path d="M0 680 Q300 630 620 665 T1200 650 T1600 640 V1100 H0Z" fill="url(#hs-ground)" />
    <!-- greenhouse -->
    <g transform="translate(985 400) scale(1.25)">
      <path d="M0 200 V110 L140 20 L280 110 V200Z" fill="url(#hs-glass)" stroke="#f8fbf8" stroke-width="5" stroke-linejoin="round" />
      <g stroke="#f8fbf8" stroke-width="3" opacity=".9">
        <path d="M70 200 V65 M140 200 V20 M210 200 V65" /><path d="M0 150 H280" /><path d="M35 88 L140 20 L245 88" fill="none" />
      </g>
      <rect x="115" y="140" width="50" height="60" rx="3" fill="#2f5a35" opacity=".85" />
      <g fill="#e9b949"><circle cx="30" cy="185" r="9" /><circle cx="48" cy="180" r="8" /><circle cx="235" cy="184" r="9" /><circle cx="252" cy="178" r="7" /></g>
      <g fill="#c8623a"><circle cx="90" cy="186" r="8" /><circle cx="196" cy="184" r="8" /></g>
    </g>
    <!-- trees -->
    <g><rect x="905" y="520" width="14" height="140" fill="#5a3d2b" /><circle cx="912" cy="500" r="64" fill="#3f6e3f" /><circle cx="880" cy="535" r="40" fill="#4f7d4a" /></g>
    <g><rect x="1468" y="490" width="16" height="170" fill="#5a3d2b" /><circle cx="1476" cy="460" r="78" fill="#3f6e3f" /><circle cx="1524" cy="505" r="48" fill="#4f7d4a" /></g>
    <g><rect x="340" y="560" width="10" height="100" fill="#5a3d2b" /><circle cx="345" cy="540" r="46" fill="#3f6e3f" /><circle cx="372" cy="565" r="30" fill="#4f7d4a" /></g>
  </svg>

  <!-- 4. foreground pots -->
  <svg bind:this={layers[3]} class={box} viewBox={vb} preserveAspectRatio={ar}>
    <path d="M0 840 Q400 800 800 825 T1600 815 V900 H0Z" fill="#2a4f30" />
    <g transform="translate(930 790)">
      <!-- Each plant is drawn behind its pot, so it grows up out of the soil. -->
      <g transform="translate(0 0)">
        <g bind:this={plants[0]}>
          <path d="M30 20 C28 0 18 -6 14 -18 M30 20 C32 0 34 -10 34 -26 M30 20 C34 2 46 -4 50 -14" stroke="#3f6e3f" stroke-width="4" fill="none" stroke-linecap="round" />
          <g fill="#f4a3b5"><circle cx="14" cy="-18" r="13" /><circle cx="34" cy="-26" r="14" /><circle cx="50" cy="-14" r="12" /></g>
        </g>
        <path d="M0 0 H60 L52 60 H8Z" fill="#c8623a" /><rect x="-4" y="-6" width="68" height="12" rx="3" fill="#a94e2b" />
      </g>
      <g transform="translate(150 6)">
        <g bind:this={plants[1]}>
          <path d="M35 20 C30 0 20 -8 16 -20 M35 20 C36 0 40 -14 40 -30 M35 20 C40 2 56 -6 60 -16" stroke="#3f6e3f" stroke-width="4" fill="none" stroke-linecap="round" />
          <g fill="#e9b949"><circle cx="16" cy="-20" r="15" /><circle cx="40" cy="-30" r="16" /><circle cx="60" cy="-16" r="13" /></g>
          <g fill="#a94e2b"><circle cx="16" cy="-20" r="5" /><circle cx="40" cy="-30" r="5" /><circle cx="60" cy="-16" r="4" /></g>
        </g>
        <path d="M0 0 H70 L60 60 H10Z" fill="#e5d3b3" /><rect x="-4" y="-6" width="78" height="12" rx="3" fill="#cdb995" />
      </g>
      <g transform="translate(310 -2)">
        <g bind:this={plants[2]}>
          <path d="M32 20 C28 0 18 -6 16 -18 M32 20 C33 0 34 -12 34 -28 M32 20 C36 2 48 -6 52 -16" stroke="#3f6e3f" stroke-width="4" fill="none" stroke-linecap="round" />
          <g fill="#8c5bb5"><circle cx="16" cy="-18" r="13" /><circle cx="34" cy="-28" r="14" /><circle cx="52" cy="-16" r="12" /></g>
        </g>
        <path d="M0 0 H64 L56 64 H8Z" fill="#c8623a" /><rect x="-4" y="-6" width="72" height="12" rx="3" fill="#a94e2b" />
      </g>
      <g transform="translate(470 6)">
        <g bind:this={plants[3]}>
          <path d="M29 20 C10 -40 0 -60 6 -70 M29 20 C30 -45 32 -60 30 -76 M29 20 C46 -40 56 -58 52 -70" stroke="#3f6e3f" stroke-width="6" fill="none" stroke-linecap="round" />
        </g>
        <path d="M0 0 H58 L50 56 H8Z" fill="#e5d3b3" /><rect x="-4" y="-6" width="66" height="12" rx="3" fill="#cdb995" />
      </g>
    </g>
  </svg>
</div>
