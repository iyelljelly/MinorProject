/**
 * Display labels for Prisma enums.
 *
 * Prisma enum identifiers cannot contain spaces or symbols, so the schema uses
 * PascalCase identifiers (e.g. `StaffStore`) and stores the exact spec label in the
 * database via @map. Use `label()` whenever an enum value is shown in the UI.
 */
import type {
  HasilQC,
  JenisKlaim,
  JenisPengiriman,
  JenisPromo,
  JenisTransaksiPoin,
  JenisVoucher,
  KategoriKomplain,
  KesesuaianUkuran,
  LabelHype,
  MetodePenerimaan,
  PeranAkun,
  StatusAkun,
  StatusItemPesanan,
  StatusItemRestock,
  StatusKampanye,
  StatusKlaim,
  StatusKomplain,
  StatusNotifikasi,
  StatusPembayaran,
  StatusPengiriman,
  StatusPesanan,
  StatusProduk,
  StatusPublikasi,
  StatusRefund,
  StatusRencana,
  StatusReward,
  StatusVerifikasi,
  StatusVoting,
  StatusVoucher,
  SumberRefund,
  SumberVoucher,
  TipeKampanye,
} from "@prisma/client";

export const LABELS = {
  PeranAkun: { Owner: "Owner", Admin: "Admin", StaffStore: "Staff Store" } satisfies Record<PeranAkun, string>,
  StatusAkun: { Aktif: "Aktif", Nonaktif: "Nonaktif" } satisfies Record<StatusAkun, string>,
  StatusVerifikasi: { BelumVerifikasi: "Belum Verifikasi", Terverifikasi: "Terverifikasi" } satisfies Record<StatusVerifikasi, string>,
  StatusProduk: { Ready: "Ready", PreOrder: "Pre-Order" } satisfies Record<StatusProduk, string>,
  StatusPublikasi: { Tampil: "Tampil", Disembunyikan: "Disembunyikan" } satisfies Record<StatusPublikasi, string>,
  MetodePenerimaan: { KirimKeAlamat: "Kirim ke Alamat", AmbilDiStore: "Ambil di Store" } satisfies Record<MetodePenerimaan, string>,
  StatusPesanan: {
    MenungguPembayaran: "Menunggu Pembayaran",
    MenungguVerifikasi: "Menunggu Verifikasi",
    PembayaranTidakSesuai: "Pembayaran Tidak Sesuai",
    Kedaluwarsa: "Kedaluwarsa",
    MenungguBarangDatang: "Menunggu Barang Datang",
    SiapDiproses: "Siap Diproses",
    SiapDikirim: "Siap Dikirim",
    SiapDiambil: "Siap Diambil",
    Dikirim: "Dikirim",
    Selesai: "Selesai",
    Dibatalkan: "Dibatalkan",
  } satisfies Record<StatusPesanan, string>,
  StatusPembayaran: {
    BelumBayar: "Belum Bayar",
    MenungguVerifikasi: "Menunggu Verifikasi",
    Sesuai: "Sesuai",
    TidakSesuai: "Tidak Sesuai",
  } satisfies Record<StatusPembayaran, string>,
  StatusItemPesanan: {
    MenungguQC: "Menunggu QC",
    LolosQC: "Lolos QC",
    QCGagal: "QC Gagal",
    MenungguPengganti: "Menunggu Pengganti",
  } satisfies Record<StatusItemPesanan, string>,
  KesesuaianUkuran: { Kekecilan: "Kekecilan", Pas: "Pas", Kebesaran: "Kebesaran" } satisfies Record<KesesuaianUkuran, string>,
  HasilQC: { Lulus: "Lulus", Gagal: "Gagal" } satisfies Record<HasilQC, string>,
  JenisPengiriman: {
    PengirimanAwal: "Pengiriman Awal",
    PengirimanPenggantiRetur: "Pengiriman Pengganti Retur",
    AmbilDiStore: "Ambil di Store",
  } satisfies Record<JenisPengiriman, string>,
  StatusPengiriman: { SiapDiambil: "Siap Diambil", Dikirim: "Dikirim", Diterima: "Diterima" } satisfies Record<StatusPengiriman, string>,
  JenisKlaim: { TukarUkuran: "Tukar Ukuran", GaransiBarangCacat: "Garansi Barang Cacat" } satisfies Record<JenisKlaim, string>,
  StatusKlaim: {
    MenungguPengecekan: "Menunggu Pengecekan",
    MenungguBarangRetur: "Menunggu Barang Retur",
    BarangDiterima: "Barang Diterima",
    PenggantiDikirim: "Pengganti Dikirim",
    MenungguRefund: "Menunggu Refund",
    Ditolak: "Ditolak",
    Selesai: "Selesai",
  } satisfies Record<StatusKlaim, string>,
  KategoriKomplain: {
    Produk: "Produk",
    Pengiriman: "Pengiriman",
    Pembayaran: "Pembayaran",
    Pelayanan: "Pelayanan",
    Lainnya: "Lainnya",
  } satisfies Record<KategoriKomplain, string>,
  StatusKomplain: {
    Baru: "Baru",
    DiprosesAdmin: "Diproses Admin",
    DieskalasiKeOwner: "Dieskalasi ke Owner",
    MenungguRefund: "Menunggu Refund",
    Selesai: "Selesai",
  } satisfies Record<StatusKomplain, string>,
  SumberRefund: {
    PembayaranTidakSesuai: "Pembayaran Tidak Sesuai",
    KelebihanTransfer: "Kelebihan Transfer",
    TransferKedaluwarsa: "Transfer Kedaluwarsa",
    QCGagal: "QC Gagal",
    Retur: "Retur",
    OngkirRetur: "Ongkir Retur",
    Komplain: "Komplain",
  } satisfies Record<SumberRefund, string>,
  StatusRefund: { MenungguRefund: "Menunggu Refund", RefundSelesai: "Refund Selesai" } satisfies Record<StatusRefund, string>,
  StatusRencana: {
    MenungguPersetujuan: "Menunggu Persetujuan",
    Disetujui: "Disetujui",
    DisetujuiSebagian: "Disetujui Sebagian",
    Ditolak: "Ditolak",
  } satisfies Record<StatusRencana, string>,
  LabelHype: { Hot: "Hot", Warm: "Warm", Cold: "Cold" } satisfies Record<LabelHype, string>,
  StatusItemRestock: { Menunggu: "Menunggu", Disetujui: "Disetujui", Ditolak: "Ditolak" } satisfies Record<StatusItemRestock, string>,
  StatusVoting: { Aktif: "Aktif", Selesai: "Selesai" } satisfies Record<StatusVoting, string>,
  TipeKampanye: {
    PromoDiskon: "Promo Diskon",
    LoyalitasPoin: "Loyalitas & Poin",
    HadiahVoucher: "Hadiah & Voucher",
    Referral: "Referral",
  } satisfies Record<TipeKampanye, string>,
  JenisPromo: { Persentase: "Persentase", Nominal: "Nominal" } satisfies Record<JenisPromo, string>,
  StatusKampanye: {
    Terjadwal: "Terjadwal",
    Berjalan: "Berjalan",
    Berakhir: "Berakhir",
    Aktif: "Aktif",
    Nonaktif: "Nonaktif",
  } satisfies Record<StatusKampanye, string>,
  StatusNotifikasi: { BelumDikirim: "Belum Dikirim", Terkirim: "Terkirim" } satisfies Record<StatusNotifikasi, string>,
  JenisVoucher: {
    PotonganHarga: "Potongan Harga",
    GratisOngkir: "Gratis Ongkir",
    KaosKakiGratis: "Kaos Kaki Gratis",
  } satisfies Record<JenisVoucher, string>,
  StatusReward: { Tersedia: "Tersedia", Habis: "Habis", Nonaktif: "Nonaktif" } satisfies Record<StatusReward, string>,
  SumberVoucher: { PenukaranPoin: "Penukaran Poin", PemberianAdmin: "Pemberian Admin" } satisfies Record<SumberVoucher, string>,
  StatusVoucher: {
    SiapDiklaim: "Siap Diklaim",
    SudahDiklaim: "Sudah Diklaim",
    Kedaluwarsa: "Kedaluwarsa",
  } satisfies Record<StatusVoucher, string>,
  JenisTransaksiPoin: {
    Perolehan: "Perolehan",
    Penukaran: "Penukaran",
    Pengembalian: "Pengembalian",
    BonusReferral: "Bonus Referral",
    PemberianAdmin: "Pemberian Admin",
  } satisfies Record<JenisTransaksiPoin, string>,
} as const;

export type EnumName = keyof typeof LABELS;

/** label("StatusPesanan", "SiapDikirim") → "Siap Dikirim" */
export function label<E extends EnumName>(enumName: E, value: keyof (typeof LABELS)[E]): string {
  return (LABELS[enumName] as Record<string, string>)[value as string] ?? String(value);
}
