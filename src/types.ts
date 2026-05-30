export interface Product {
  id: string;
  name: string;
  description: string;
  category: "all" | "gorengan" | "dimsum" | "lauk" | "camilan";
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  image: string;
  tag?: "Best Seller" | "Terlaris" | "Favorit" | "Baru" | "Menu Baru";
  packSize: string; // e.g., "Isi 10 pcs" or "Berat 400g"
  prepTime: string; // e.g., "Goreng 5 Menit" or "Kukus 10 Menit"
  ingredients: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: "Ibu Rumah Tangga" | "Karyawan Swasta" | "Mahasiswa" | "Keluarga Muda" | "Wiraswasta";
  age: number;
  location: string;
  content: string;
  rating: number;
  avatar: string;
  productFavorit: string;
}

export interface WhyUsItem {
  id: string;
  title: string;
  description: string;
  iconName: string; // lucide icon name
}

export interface OrderStep {
  id: number;
  title: string;
  description: string;
  badge: string;
  detail: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  gridSpan?: string; // Tailwind class for item grid spans
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: "produk" | "pemesanan" | "pengiriman" | "lainnya";
}
