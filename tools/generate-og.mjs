/* global URL, Buffer, console */
// Generates the default Open Graph image (1200x630) into public/og/default.png.
// Run: node tools/generate-og.mjs
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';

const out = fileURLToPath(new URL('../public/og/default.png', import.meta.url));

const lines = Array.from({ length: 16 }, (_, i) =>
  `<text x="70" y="${120 + i * 34}" font-size="20" fill="#4E5157" text-anchor="end">${i + 1}</text>`,
).join('');

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs>
    <radialGradient id="g" cx="80%" cy="20%" r="70%">
      <stop offset="0" stop-color="#3574F0" stop-opacity=".35"/>
      <stop offset="1" stop-color="#1E1F22" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="#1E1F22"/>
  <rect width="1200" height="630" fill="url(#g)"/>
  <rect width="1200" height="56" fill="#2B2D30"/>
  <circle cx="34" cy="28" r="8" fill="#FF5F57"/><circle cx="60" cy="28" r="8" fill="#FEBC2E"/><circle cx="86" cy="28" r="8" fill="#28C840"/>
  <text x="600" y="36" font-family="Consolas, monospace" font-size="20" fill="#A4A8B0" text-anchor="middle">jakub-parczynski / portfolio</text>
  <g font-family="Consolas, monospace">${lines}</g>
  <line x1="92" y1="56" x2="92" y2="630" stroke="#393B40"/>
  <g font-family="Consolas, 'JetBrains Mono', monospace">
    <text x="130" y="190" font-size="30" fill="#6E9EF7">&gt; <tspan fill="#A4A8B0">whoami</tspan></text>
    <text x="130" y="300" font-size="88" font-weight="700" fill="#FFFFFF">Jakub Parczyński</text>
    <text x="130" y="370" font-size="38" fill="#56A8F5">Unreal Engine 5 &amp; XR Developer</text>
    <text x="130" y="470" font-size="26" fill="#7A7E85">// UE 5.6 · C++ · Meta Quest 3 · Mixed Reality</text>
  </g>
  <rect y="602" width="1200" height="28" fill="#2B2D30"/>
  <text x="20" y="622" font-family="Consolas, monospace" font-size="16" fill="#A4A8B0">main  •  UE 5.6 | C++ | Meta Quest 3  •  UTF-8</text>
</svg>`;

await sharp(Buffer.from(svg)).png().toFile(out);
console.log('OG image written to', out);
