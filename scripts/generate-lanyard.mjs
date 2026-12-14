import sharp from "sharp";
import { mkdir, writeFile } from "node:fs/promises";

const output = new URL("../public/lanyard/", import.meta.url);
await mkdir(output, { recursive: true });
const portrait = await sharp(
  new URL("../src/assets/ajay.webp", import.meta.url).pathname,
)
  .png()
  .toBuffer();
const avatar = `data:image/png;base64,${portrait.toString("base64")}`;
const front = `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1440" viewBox="0 0 1024 1440">
<defs><linearGradient id="bg" x2="1" y2="1"><stop stop-color="#343d2c"/><stop offset="1" stop-color="#171d16"/></linearGradient><radialGradient id="halo"><stop stop-color="#eea16f" stop-opacity=".22"/><stop offset="1" stop-color="#eea16f" stop-opacity="0"/></radialGradient></defs>
<rect width="1024" height="1440" fill="url(#bg)"/>
<path d="M64 218H960M64 1136H960" stroke="#e5ddcb" stroke-opacity=".18"/>
<text x="70" y="160" fill="#eea16f" font-family="sans-serif" font-size="58" font-weight="700" letter-spacing="-3">ajay.</text>
<text x="954" y="151" text-anchor="end" fill="#d5d8c9" font-family="monospace" font-size="23" letter-spacing="3">DEVELOPER / 01</text>
<circle cx="512" cy="740" r="460" fill="url(#halo)"/>
<text x="50" y="680" fill="#e5ddcb" fill-opacity=".055" font-family="sans-serif" font-weight="700" font-size="480" letter-spacing="-45">ak.</text>
<image href="${avatar}" x="102" y="258" width="820" height="880" preserveAspectRatio="xMidYMax meet"/>
<text x="70" y="1204" fill="#eea16f" font-family="monospace" font-size="21" letter-spacing="4">FULL-STACK DEVELOPER</text>
<text x="66" y="1296" fill="#efede5" font-family="sans-serif" font-size="68" font-weight="600">Ajay Kandhare.</text>
<text x="70" y="1367" fill="#abb5a0" font-family="monospace" font-size="24">REACT · NODE.JS · POSTGRESQL</text><path d="M894 1333h60v60m-60 0 60-60" fill="none" stroke="#eea16f" stroke-width="6"/>
</svg>`;
const back = `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1440"><rect width="1024" height="1440" fill="#e5ddcb"/><text x="80" y="170" fill="#596544" font-family="monospace" font-size="24" letter-spacing="4">THE PERSON BEHIND THE PIXELS</text><text x="70" y="440" fill="#252e20" font-family="sans-serif" font-size="110" font-weight="700">THINK.</text><text x="70" y="580" fill="#252e20" font-family="sans-serif" font-size="110" font-weight="700">BUILD.</text><text x="70" y="720" fill="#67744d" font-family="sans-serif" font-size="110" font-weight="700">REFINE.</text><path d="M80 870H944" stroke="#596544" stroke-dasharray="8 8"/><text x="80" y="982" fill="#252e20" font-family="sans-serif" font-size="52">Ajay Kandhare</text><text x="80" y="1054" fill="#596544" font-family="monospace" font-size="25">FULL-STACK DEVELOPER</text><text x="80" y="1235" fill="#596544" font-family="monospace" font-size="24">GITHUB / AJAY120503</text><text x="80" y="1345" fill="#252e20" font-family="monospace" font-size="22">GOOD DESIGN. CLEAN CODE. REAL IMPACT.</text></svg>`;
await sharp(Buffer.from(front))
  .webp({ quality: 90 })
  .toFile(new URL("badge-front.webp", output).pathname);
await sharp(Buffer.from(back))
  .webp({ quality: 90 })
  .toFile(new URL("badge-back.webp", output).pathname);
await writeFile(
  new URL("strap.svg", output),
  `<svg xmlns="http://www.w3.org/2000/svg" width="768" height="128"><rect width="768" height="128" fill="#c7865b"/><path d="M0 8H768M0 120H768" stroke="#eac09d" stroke-width="2" stroke-dasharray="3 3"/><text x="35" y="80" fill="#242b20" font-family="sans-serif" font-size="42" font-weight="700" letter-spacing="5">AJAY KANDHARE ✳ BUILD WITH CURIOSITY ✳</text></svg>`,
);
