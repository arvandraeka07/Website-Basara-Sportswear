/**
 * BASARA SPORTSWEAR — data katalog.
 *
 * SUMBER VERIFIKASI (Instagram @basara_sportswear, diakses 26 Nov 2026):
 *   Bio : "CUSTOM JERSEY BOLA & FUTSAL · JERSEY BERKUALITAS · FREE DESIGN
 *          · MINIMAL ORDER 10 PCS · ORDER DM ADMIN · OPEN 08.00 - 17.00 · SURAKARTA"
 *   Highlight: REALPICT, TESTIMONI, PROSES PRINT, CUSTOM KAOS, BAHAN KAIN
 *   Stats: 166 followers / 99 following / 288 posts
 *
 * Yang BELUM ada (jangan diarang-arang — isi saat tersedia):
 *   - nama produk resmi, harga, spesifikasi bahan, daftar ukuran per produk
 *   - nomor WhatsApp, alamat jalan, tahun berdiri, visi/misi resmi
 *   - foto produk (semua `image` di bawah adalah placeholder `assets/placeholder-*`)
 *
 * CARA UPDATE: tambah / ubah objek di PRODUCTS, lalu `npm run build`.
 */

export type ProductCategory =
  | "jersey-bola"
  | "jersey-futsal"
  | "apparel";

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  /** Harga asli. Kosongkan (null) bila belum ada — UI menampilkan "Harga: tanya admin". */
  price: string | null;
  /** Ukuran. Kosongkan ([]) bila belum diketahui — UI menyembunyikan pilihan ukuran. */
  sizes: string[];
  images: string[];
  /** Deskripsi asli. Kosongkan (null) bila belum ada. */
  description: string | null;
  /** Catatan placeholder yang tampil di kartu, mis. "Foto & detail segera hadir". */
  placeholderNote?: string;
}

export const CATEGORY_LABELS: Record<ProductCategory, string> = {
  "jersey-bola": "Jersey Bola",
  "jersey-futsal": "Jersey Futsal",
  apparel: "Jersey Custom",
};

/**
 * Placeholder katalog — sengaja netral & mudah diganti.
 * Ganti `name`, `price`, `sizes`, `images`, `description` dengan data asli,
 * atau hapus baris yang belum punya produk nyata.
 */
export const PRODUCTS: Product[] = [
  {
    id: "slot-01",
    name: "Jersey Bola",
    category: "jersey-bola",
    price: null,
    sizes: [],
    images: ["/assets/placeholder-jersey-bola.jpg"],
    description: null,
    placeholderNote: "Foto & detail segera hadir",
  },
  {
    id: "slot-02",
    name: "Jersey Futsal",
    category: "jersey-futsal",
    price: null,
    sizes: [],
    images: ["/assets/placeholder-jersey-futsal.jpg"],
    description: null,
    placeholderNote: "Foto & detail segera hadir",
  },
  {
    id: "slot-04",
    name: "Jersey Custom",
    category: "apparel",
    price: null,
    sizes: [],
    images: ["/assets/placeholder-apparel.jpg"],
    description: null,
    placeholderNote: "Foto & detail segera hadir",
  },
];

/**
 * Galeri — slot foto dari konten Instagram yang sudah ada.
 * Semua `src` masih placeholder; ganti dengan file asli (unduh dari IG,
 * simpan di /public/assets, lalu ubah path).
 */
export interface GalleryItem {
  id: string;
  caption: string;
  src: string;
  /** "proses" | "produk" | "bahan" | "testimoni" */
  kind: "proses" | "produk" | "bahan" | "testimoni";
}

export const GALLERY: GalleryItem[] = [
  { id: "g1", caption: "Foto asli", src: "/assets/placeholder-gallery-1.mp4", kind: "produk" },
  { id: "g2", caption: "Testimoni tim", src: "/assets/placeholder-gallery-2.jpg", kind: "testimoni" },
  { id: "g3", caption: "Proses cetak", src: "/assets/placeholder-gallery-3.mp4", kind: "proses" },
];

/** Kontak resmi. WhatsApp/telepon/alamat: kosongkan bila belum ada data asli. */
export const CONTACT = {
  instagramHandle: "basara_sportswear",
  instagramUrl: "https://www.instagram.com/basara_sportswear/",
  /** Isi dengan "https://wa.me/62xxxxxxxxxx" bila sudah ada nomor resmi. */
  whatsappUrl: "",
  /** Alamat tampil hanya jika diisi. */
  address: "",
  /** Jam operasional dari bio IG. */
  hours: "08.00 – 17.00",
  /** Minimum order dari bio IG. */
  minOrder: "10 pcs",
  city: "Surakarta",
};
