<script>
  // Night scene behind the Holiday Train card, in three parallax layers:
  // sky and stars (farthest), lit trees, then the track and train.
  import { parallax } from '../../lib/parallax.js';

  // Layers are taller than the card so their edges never show while moving.
  const layer = 'absolute inset-x-0 -top-[14%] -bottom-[14%] h-[128%] w-full';
  const vb = '0 0 600 540';
  const ar = 'xMidYMid slice';
</script>

<div class="absolute inset-0 overflow-hidden bg-[#1b3326]" aria-hidden="true">
  <svg class={layer} viewBox={vb} preserveAspectRatio={ar} use:parallax={{ depth: 0.22, max: 70 }}>
    <rect y="-100" width="600" height="740" fill="#1b3326" />
    <g fill="#fff" opacity=".7">
      <circle cx="60" cy="60" r="2" /><circle cx="160" cy="110" r="1.6" /><circle cx="300" cy="50" r="2.2" /><circle cx="420" cy="90" r="1.6" />
      <circle cx="540" cy="40" r="2" /><circle cx="500" cy="160" r="1.4" /><circle cx="230" cy="170" r="1.6" />
      <circle cx="110" cy="10" r="1.4" /><circle cx="370" cy="-20" r="1.8" /><circle cx="580" cy="120" r="1.4" /><circle cx="20" cy="150" r="1.6" />
    </g>
    <circle cx="470" cy="70" r="22" fill="#f7e9c2" opacity=".9" />
    <circle cx="480" cy="64" r="20" fill="#1b3326" />
  </svg>
  <svg class={layer} viewBox={vb} preserveAspectRatio={ar} use:parallax={{ depth: 0.1, max: 40 }}>
    <path d="M80 330 l50-110 l50 110z M420 320 l60-140 l60 140z" fill="#2f5a35" />
    <path d="M0 330 l30-60 l30 60z M560 330 l25-55 l25 55z" fill="#264a2d" />
    <g fill="#e9b949">
      <circle cx="110" cy="290" r="4" /><circle cx="150" cy="300" r="4" /><circle cx="130" cy="260" r="4" />
      <circle cx="460" cy="280" r="4" /><circle cx="500" cy="250" r="4" /><circle cx="520" cy="295" r="4" />
    </g>
  </svg>
  <svg class={layer} viewBox={vb} preserveAspectRatio={ar}>
    <rect y="333" width="600" height="300" fill="#16291d" />
    <path d="M0 330 H600" stroke="#6b5a48" stroke-width="6" />
    <path d="M0 340 H600" stroke="#6b5a48" stroke-width="3" stroke-dasharray="14 10" />
    <g transform="translate(150 240)">
      <rect x="0" y="20" width="110" height="60" rx="8" fill="#c8623a" />
      <rect x="70" y="-10" width="40" height="40" rx="5" fill="#a94e2b" />
      <rect x="12" y="0" width="22" height="26" rx="3" fill="#2f2f2f" />
      <rect x="78" y="0" width="24" height="20" rx="3" fill="#f7d9a8" />
      <circle cx="25" cy="84" r="13" fill="#2b2b2b" /><circle cx="85" cy="84" r="13" fill="#2b2b2b" />
      <rect x="120" y="30" width="90" height="50" rx="6" fill="#4f7d4a" />
      <circle cx="140" cy="84" r="11" fill="#2b2b2b" /><circle cx="190" cy="84" r="11" fill="#2b2b2b" />
      <rect x="220" y="30" width="90" height="50" rx="6" fill="#e9b949" />
      <circle cx="240" cy="84" r="11" fill="#2b2b2b" /><circle cx="290" cy="84" r="11" fill="#2b2b2b" />
      <g fill="#fff" opacity=".9"><circle cx="20" cy="-14" r="10" /><circle cx="6" cy="-34" r="13" /><circle cx="-10" cy="-58" r="16" /></g>
    </g>
  </svg>
</div>
