import { prisma } from "@/lib/prisma";

// Phase 1 database health page: shows row counts for all 27 entities so the
// schema + seed can be checked in the browser. Replaced by the storefront in Phase 3.
export const dynamic = "force-dynamic";

async function getCounts(): Promise<[string, number][]> {
  const queries: Record<string, Promise<number>> = {
    AkunTim: prisma.akunTim.count(),
    Customer: prisma.customer.count(),
    Alamat: prisma.alamat.count(),
    Keranjang: prisma.keranjang.count(),
    ItemKeranjang: prisma.itemKeranjang.count(),
    Produk: prisma.produk.count(),
    UkuranProduk: prisma.ukuranProduk.count(),
    Pesanan: prisma.pesanan.count(),
    DetailPesanan: prisma.detailPesanan.count(),
    Ulasan: prisma.ulasan.count(),
    QualityControl: prisma.qualityControl.count(),
    Pengiriman: prisma.pengiriman.count(),
    KlaimRetur: prisma.klaimRetur.count(),
    Komplain: prisma.komplain.count(),
    Refund: prisma.refund.count(),
    RencanaRestock: prisma.rencanaRestock.count(),
    DetailRestock: prisma.detailRestock.count(),
    KandidatVoting: prisma.kandidatVoting.count(),
    Vote: prisma.vote.count(),
    Rekomendasi: prisma.rekomendasi.count(),
    Kampanye: prisma.kampanye.count(),
    ProdukKampanye: prisma.produkKampanye.count(),
    TargetKampanye: prisma.targetKampanye.count(),
    Tier: prisma.tier.count(),
    RewardVoucher: prisma.rewardVoucher.count(),
    VoucherCustomer: prisma.voucherCustomer.count(),
    TransaksiPoin: prisma.transaksiPoin.count(),
  };
  return Promise.all(Object.entries(queries).map(async ([name, q]) => [name, await q] as [string, number]));
}

export default async function Home() {
  const counts = await getCounts();
  return (
    <main className="mx-auto max-w-4xl px-6 py-12">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand">Phase 1 · Database</p>
      <h1 className="mt-2 text-3xl font-extrabold uppercase tracking-[0.06em]">67 Sneakers · MISSI</h1>
      <p className="mt-2 text-ink-secondary">
        Schema dan seed data aktif. Kartu di bawah menampilkan jumlah baris untuk ke-27 entitas.
      </p>
      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {counts.map(([name, count]) => (
          <div key={name} className="rounded-lg border border-dashed border-[#E6B8B8] bg-white p-4">
            <div className="text-sm text-ink-secondary">{name}</div>
            <div className="font-mono text-2xl font-bold">{count}</div>
          </div>
        ))}
      </div>
      <div className="mt-10 rounded-lg bg-surface p-5 text-sm">
        <p className="font-semibold">Akun demo (password: missi123)</p>
        <ul className="mt-2 space-y-1 font-mono">
          <li>Customer — customer@missi.demo</li>
          <li>Admin — admin@missi.demo</li>
          <li>Staff Store — staff@missi.demo</li>
          <li>Owner — owner@missi.demo</li>
        </ul>
      </div>
    </main>
  );
}
