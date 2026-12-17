/**
 * Generates the placeholder artwork used by the seed:
 *   public/products/{slug}.svg      — one sneaker illustration per catalog / vote candidate
 *   public/uploads/seed/*.svg       — demo transfer proofs, QC photos, claim photos, etc.
 *
 * Run with: npm run assets:placeholders
 * The generated files are committed, so this only needs to run when the catalog changes.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { MOCK_VENDOR_CATALOG, MOCK_VOTE_CANDIDATES } from "../src/lib/vendor/mock-catalog";

// npm scripts run from the project root
const ROOT = process.cwd();
const PRODUCTS = join(ROOT, "public", "products");
const SEED = join(ROOT, "public", "uploads", "seed");
mkdirSync(PRODUCTS, { recursive: true });
mkdirSync(SEED, { recursive: true });

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/'/g, "&#39;");

/** Cross-stitch "×" pattern + soft aura behind a side-profile sneaker. */
function sneakerSvg(brand: string, model: string, [upper, accent, sole]: readonly string[]) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600" role="img" aria-label="${esc(brand)} ${esc(model)}">
  <defs>
    <radialGradient id="aura" cx="50%" cy="55%" r="50%">
      <stop offset="0%" stop-color="rgba(250,212,212,0.55)"/>
      <stop offset="70%" stop-color="rgba(255,255,255,0)"/>
    </radialGradient>
    <pattern id="stitch" width="24" height="24" patternUnits="userSpaceOnUse">
      <path d="M8 8 L16 16 M16 8 L8 16" stroke="#F3D6D6" stroke-width="1.2"/>
    </pattern>
  </defs>
  <rect width="800" height="600" fill="#FFFFFF"/>
  <rect width="800" height="600" fill="url(#stitch)" opacity="0.6"/>
  <ellipse cx="400" cy="330" rx="330" ry="210" fill="url(#aura)"/>
  <ellipse cx="400" cy="430" rx="250" ry="16" fill="#18181B" opacity="0.08"/>
  <!-- sole -->
  <path d="M150 390 Q150 425 190 428 L610 428 Q665 428 668 395 L668 378 L150 378 Z" fill="${sole}" stroke="#18181B" stroke-width="3"/>
  <path d="M150 400 L668 400" stroke="#18181B" stroke-width="2" stroke-dasharray="6 6" opacity="0.5"/>
  <!-- upper -->
  <path d="M160 378 C150 330 170 300 230 290 L330 270 C360 230 400 200 450 196 L520 196 C540 230 560 260 600 285 C650 305 668 335 668 378 Z" fill="${upper}" stroke="#18181B" stroke-width="3"/>
  <!-- toe cap & heel -->
  <path d="M160 378 C152 340 175 312 230 302 L250 378 Z" fill="${accent}" opacity="0.9" stroke="#18181B" stroke-width="2"/>
  <path d="M600 285 C650 305 668 335 668 378 L620 378 C622 340 610 310 590 290 Z" fill="${accent}" stroke="#18181B" stroke-width="2"/>
  <!-- side stripe -->
  <path d="M300 350 C380 300 470 280 560 300 C480 310 400 335 330 372 Z" fill="${accent}" stroke="#18181B" stroke-width="2"/>
  <!-- laces -->
  <g stroke="#18181B" stroke-width="3" stroke-linecap="round">
    <path d="M360 250 L392 266"/><path d="M385 232 L417 248"/><path d="M410 216 L442 232"/><path d="M438 204 L470 218"/>
  </g>
  <!-- stitch marks -->
  <g stroke="#C83232" stroke-width="2"><path d="M40 40 l12 12 M52 40 l-12 12"/><path d="M748 40 l12 12 M760 40 l-12 12"/><path d="M40 548 l12 12 M52 548 l-12 12"/><path d="M748 548 l12 12 M760 548 l-12 12"/></g>
  <text x="400" y="500" text-anchor="middle" font-family="'Plus Jakarta Sans', Arial, sans-serif" font-size="28" font-weight="800" letter-spacing="2" fill="#18181B">${esc(brand.toUpperCase())}</text>
  <text x="400" y="535" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="20" fill="#52525B">${esc(model)}</text>
</svg>
`;
}

/** Simple document/photo placeholder for seeded uploads. */
function docSvg(title: string, lines: string[], tone: "neutral" | "danger" | "success" = "neutral") {
  const color = tone === "danger" ? "#B91C1C" : tone === "success" ? "#15803D" : "#C83232";
  const body = lines
    .map((l, i) => `<text x="60" y="${210 + i * 40}" font-family="'JetBrains Mono', monospace" font-size="22" fill="#52525B">${esc(l)}</text>`)
    .join("\n  ");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600" role="img" aria-label="${esc(title)}">
  <rect width="800" height="600" fill="#F8F8F9"/>
  <rect x="30" y="30" width="740" height="540" rx="16" fill="#FFFFFF" stroke="#E6B8B8" stroke-width="2" stroke-dasharray="10 8"/>
  <text x="60" y="110" font-family="'Plus Jakarta Sans', Arial, sans-serif" font-size="34" font-weight="800" letter-spacing="2" fill="#18181B">${esc(title.toUpperCase())}</text>
  <rect x="60" y="135" width="120" height="6" fill="${color}"/>
  ${body}
  <text x="60" y="540" font-family="'JetBrains Mono', monospace" font-size="16" fill="#9CA3AF">Placeholder demo · 67 Sneakers Solo</text>
</svg>
`;
}

for (const a of MOCK_VENDOR_CATALOG) {
  writeFileSync(join(PRODUCTS, `${a.slug}.svg`), sneakerSvg(a.brand, a.namaModel, a.palet));
}
for (const k of MOCK_VOTE_CANDIDATES) {
  writeFileSync(join(PRODUCTS, `${k.slug}.svg`), sneakerSvg(k.brand, k.namaModel, k.palet));
}

const uploads: Record<string, string> = {
  "bukti-transfer.svg": docSvg("Bukti Transfer", ["Bank: BCA → 67 Sneakers", "Status: BERHASIL", "Nominal sesuai total bayar"], "success"),
  "bukti-transfer-kurang.svg": docSvg("Bukti Transfer", ["Bank: BNI → 67 Sneakers", "Status: BERHASIL", "Nominal kurang dari total"], "danger"),
  "qc-tampak-samping.svg": docSvg("Foto QC · Samping", ["Artikel & ukuran sesuai", "Jahitan & lem rapi"], "success"),
  "qc-sol-dan-box.svg": docSvg("Foto QC · Sol & Box", ["Sol bersih, tanpa cacat", "Box & aksesori lengkap"], "success"),
  "qc-label-ukuran.svg": docSvg("Foto QC · Label", ["Label ukuran EU terlihat", "Kode artikel cocok"], "success"),
  "klaim-ukuran-kebesaran.svg": docSvg("Foto Klaim", ["Tukar ukuran", "Ada celah di tumit"]),
  "klaim-sol-lepas.svg": docSvg("Foto Klaim", ["Garansi barang cacat", "Sol depan mulai lepas"], "danger"),
  "klaim-bekas-pakai.svg": docSvg("Foto Klaim", ["Tukar ukuran", "Terlihat bekas pemakaian"], "danger"),
  "bukti-ongkir-retur.svg": docSvg("Bukti Ongkir Retur", ["Resi retur ke 67 Sneakers", "Ongkir dibayar customer"]),
  "bukti-transfer-refund.svg": docSvg("Bukti Refund", ["67 Sneakers → rekening customer", "Status: BERHASIL"], "success"),
  "bukti-komplain.svg": docSvg("Bukti Komplain", ["Tangkapan layar mutasi", "Lampiran dari customer"]),
  "foto-ulasan.svg": docSvg("Foto Ulasan", ["On-feet dari customer", "Terima kasih 67!"], "success"),
};
for (const [name, svg] of Object.entries(uploads)) writeFileSync(join(SEED, name), svg);

console.log(
  `Generated ${MOCK_VENDOR_CATALOG.length + MOCK_VOTE_CANDIDATES.length} product images and ${Object.keys(uploads).length} seed uploads.`,
);
