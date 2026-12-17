/**
 * Mock vendor POS catalog for 67 Sneakers Solo.
 *
 * This is the single source of truth for the built-in mock implementation of
 * VendorApiService (ambilArtikelVendor / sinkronStokVendor). The seed script
 * imports it so the database starts in sync with the "vendor".
 *
 * Prices are in Rupiah. Sizes are EU sizes. `stokVendor` is the physical store stock
 * per size as reported by the vendor POS.
 */

export type ArtikelVendor = {
  kodeArtikelVendor: string;
  brand: string;
  namaModel: string;
  kategori: string;
  warna: string;
  harga: number;
  deskripsi: string;
  /** slug used for the product image at /products/{slug}.svg */
  slug: string;
  /** hex colours used by the placeholder artwork: [upper, accent, sole] */
  palet: [string, string, string];
  statusProduk: "Ready" | "PreOrder";
  /** days from "now" until PO stock is expected (Pre-Order only) */
  estimasiTibaHari?: number;
  stokVendor: Record<string, number>;
};

export const MOCK_VENDOR_CATALOG: ArtikelVendor[] = [
  {
    kodeArtikelVendor: "VND-DD1391-100",
    brand: "Nike",
    namaModel: "Dunk Low Retro 'Panda'",
    kategori: "Lifestyle",
    warna: "White / Black",
    harga: 1_729_000,
    deskripsi:
      "Ikon basket era 80-an yang jadi andalan harian anak Solo. Upper kulit hitam-putih yang gampang dipadukan, sol karet cupsole yang awet untuk nongkrong di Ngarsopuro sampai ngampus.",
    slug: "nike-dunk-low-panda",
    palet: ["#FFFFFF", "#18181B", "#F4F4F5"],
    statusProduk: "Ready",
    stokVendor: { "39": 2, "40": 4, "40.5": 3, "41": 5, "42": 6, "42.5": 3, "43": 4, "44": 2 },
  },
  {
    kodeArtikelVendor: "VND-CW2288-111",
    brand: "Nike",
    namaModel: "Air Force 1 '07 'Triple White'",
    kategori: "Lifestyle",
    warna: "White / White",
    harga: 1_549_000,
    deskripsi:
      "Sepatu putih paling klasik sepanjang masa. Unit Air tersembunyi di midsole bikin empuk seharian, cocok buat outfit kondangan casual sampai streetwear.",
    slug: "nike-air-force-1-white",
    palet: ["#FFFFFF", "#E5E7EB", "#FFFFFF"],
    statusProduk: "Ready",
    stokVendor: { "39": 3, "40": 5, "41": 6, "42": 7, "43": 5, "44": 3, "45": 1 },
  },
  {
    kodeArtikelVendor: "VND-B75806",
    brand: "Adidas",
    namaModel: "Samba OG 'Cloud White'",
    kategori: "Terrace",
    warna: "Cloud White / Core Black / Gum",
    harga: 2_200_000,
    deskripsi:
      "Siluet terrace legendaris dengan T-toe suede dan sol gum. Masih jadi model paling dicari di 67 Sneakers sepanjang 2026.",
    slug: "adidas-samba-og-white",
    palet: ["#FAFAFA", "#18181B", "#C8A27A"],
    statusProduk: "Ready",
    stokVendor: { "38": 2, "39": 3, "40": 2, "40.5": 1, "41": 3, "42": 2, "43": 1, "44": 0 },
  },
  {
    kodeArtikelVendor: "VND-IG1640",
    brand: "Adidas",
    namaModel: "Gazelle Indoor 'Blue Fusion'",
    kategori: "Terrace",
    warna: "Blue Fusion / Cloud White / Gum",
    harga: 2_000_000,
    deskripsi:
      "Gazelle versi indoor dengan suede biru cerah dan sol gum transparan. Statement piece buat yang suka warna tapi tetap kalem.",
    slug: "adidas-gazelle-indoor-blue",
    palet: ["#3B5BDB", "#FFFFFF", "#C8A27A"],
    statusProduk: "Ready",
    stokVendor: { "38": 1, "39": 2, "40": 3, "41": 2, "42": 2, "43": 1 },
  },
  {
    kodeArtikelVendor: "VND-MR530SG",
    brand: "New Balance",
    namaModel: "530 'White Silver Navy'",
    kategori: "Running Retro",
    warna: "White / Silver / Navy",
    harga: 1_699_000,
    deskripsi:
      "Dad shoe era 2000-an dengan mesh breathable dan overlay metalik. Bantalan ABZORB bikin nyaman dipakai keliling Pasar Gede seharian.",
    slug: "new-balance-530-white-silver",
    palet: ["#F4F4F5", "#9CA3AF", "#1E3A8A"],
    statusProduk: "Ready",
    stokVendor: { "37": 2, "38": 3, "39": 4, "40": 4, "41": 5, "42": 4, "43": 2, "44": 1 },
  },
  {
    kodeArtikelVendor: "VND-BB550WT1",
    brand: "New Balance",
    namaModel: "550 'White Green'",
    kategori: "Basketball Retro",
    warna: "White / Green",
    harga: 1_999_000,
    deskripsi:
      "Basket retro 1989 yang kembali naik daun. Upper kulit premium dengan aksen hijau khas, siluet chunky yang tetap rapi.",
    slug: "new-balance-550-white-green",
    palet: ["#FFFFFF", "#15803D", "#F4F4F5"],
    statusProduk: "Ready",
    stokVendor: { "39": 1, "40": 2, "41": 3, "42": 3, "43": 2, "44": 1 },
  },
  {
    kodeArtikelVendor: "VND-162050C",
    brand: "Converse",
    namaModel: "Chuck 70 Hi 'Black'",
    kategori: "Canvas",
    warna: "Black / Egret",
    harga: 1_099_000,
    deskripsi:
      "Versi premium dari Chuck Taylor: kanvas lebih tebal, insole lebih empuk, dan foxing mengilap. Teman setia gigs dan skena musik Solo.",
    slug: "converse-chuck-70-hi-black",
    palet: ["#18181B", "#F5F0E6", "#F5F0E6"],
    statusProduk: "Ready",
    stokVendor: { "37": 2, "38": 3, "39": 4, "40": 4, "41": 3, "42": 3, "43": 2, "44": 1 },
  },
  {
    kodeArtikelVendor: "VND-VN000D3HY28",
    brand: "Vans",
    namaModel: "Old Skool 'Black White'",
    kategori: "Skate",
    warna: "Black / True White",
    harga: 999_000,
    deskripsi:
      "Sidestripe ikonik dengan kombinasi suede dan kanvas. Sol waffle yang grippy, siap diajak skate di Manahan.",
    slug: "vans-old-skool-black",
    palet: ["#18181B", "#FFFFFF", "#FFFFFF"],
    statusProduk: "Ready",
    stokVendor: { "38": 3, "39": 4, "40": 5, "41": 5, "42": 4, "43": 3, "44": 2 },
  },
  {
    kodeArtikelVendor: "VND-1183C102-751",
    brand: "Onitsuka Tiger",
    namaModel: "Mexico 66 'Yellow Black'",
    kategori: "Heritage",
    warna: "Yellow / Black",
    harga: 1_899_000,
    deskripsi:
      "Siluet tipis Jepang dengan Tiger Stripes ikonik. Ringan, low-profile, dan langsung mencuri perhatian.",
    slug: "onitsuka-mexico-66-yellow",
    palet: ["#FACC15", "#18181B", "#F5F0E6"],
    statusProduk: "Ready",
    stokVendor: { "37": 1, "38": 2, "39": 2, "40": 1, "41": 2, "42": 1, "43": 0 },
  },
  {
    kodeArtikelVendor: "VND-1201A019-107",
    brand: "ASICS",
    namaModel: "GEL-Kayano 14 'Cream Black'",
    kategori: "Running Retro",
    warna: "Cream / Black / Silver",
    harga: 2_499_000,
    deskripsi:
      "Runner Y2K dengan teknologi GEL dan overlay metalik. Sedang Pre-Order — stok batch baru dari distributor dalam perjalanan.",
    slug: "asics-gel-kayano-14-cream",
    palet: ["#F5F0E6", "#18181B", "#D4D4D8"],
    statusProduk: "PreOrder",
    estimasiTibaHari: 10,
    stokVendor: { "39": 0, "40": 0, "41": 0, "42": 0, "43": 0, "44": 0 },
  },
  {
    kodeArtikelVendor: "VND-398846-01",
    brand: "Puma",
    namaModel: "Speedcat OG 'Red White'",
    kategori: "Motorsport",
    warna: "For All Time Red / White",
    harga: 1_799_000,
    deskripsi:
      "Sepatu motorsport low-profile yang jadi tren 2026. Suede merah dengan sol tipis, sangat nyaman dan stylish.",
    slug: "puma-speedcat-og-red",
    palet: ["#C83232", "#FFFFFF", "#F4F4F5"],
    statusProduk: "PreOrder",
    estimasiTibaHari: 14,
    stokVendor: { "37": 0, "38": 0, "39": 0, "40": 0, "41": 0, "42": 0 },
  },
  {
    kodeArtikelVendor: "VND-CMP-GZL-LOW-BW",
    brand: "Compass",
    namaModel: "Gazelle Low 'Black White'",
    kategori: "Lokal Pride",
    warna: "Black / White",
    harga: 438_000,
    deskripsi:
      "Kebanggaan lokal dari Bandung. Kanvas vulkanisir dengan sol tebal khas Compass — harga bersahabat, kualitas juara.",
    slug: "compass-gazelle-low-black",
    palet: ["#18181B", "#FFFFFF", "#FFFFFF"],
    statusProduk: "Ready",
    stokVendor: { "38": 4, "39": 5, "40": 6, "41": 6, "42": 5, "43": 4, "44": 2 },
  },
];

/** Vote Drop candidates that are NOT in the catalog yet (wishlist models). */
export const MOCK_VOTE_CANDIDATES = [
  { brand: "New Balance", namaModel: "1906R 'Silver Metallic'", slug: "vote-nb-1906r-silver", palet: ["#D4D4D8", "#71717A", "#F4F4F5"] },
  { brand: "Adidas", namaModel: "Taekwondo Lace 'Black Gum'", slug: "vote-adidas-taekwondo-black", palet: ["#18181B", "#FFFFFF", "#C8A27A"] },
  { brand: "Onitsuka Tiger", namaModel: "Mexico 66 SD 'Kill Bill'", slug: "vote-onitsuka-mexico-sd", palet: ["#FACC15", "#18181B", "#FACC15"] },
  { brand: "Nike", namaModel: "Air Max 1 '86 'Big Bubble Red'", slug: "vote-nike-airmax-1-86", palet: ["#FFFFFF", "#C83232", "#F4F4F5"] },
] as const;
