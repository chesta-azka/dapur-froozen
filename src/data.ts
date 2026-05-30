import { Product, Testimonial, WhyUsItem, OrderStep, FAQItem, GalleryItem } from "./types";

export const PRODUCTS: Product[] = [
  {
    id: "prod-risoles-mayo",
    name: "Risoles Mayo Premium",
    description: "Risoles renyah dengan isian potongan smoked beef import, telur rebus parut, keju cheddar lumer, dan racikan saus mayones creamy buatan tangan kami yang lezat dan gurih manis.",
    category: "gorengan",
    price: 38000,
    originalPrice: 45000,
    rating: 4.9,
    reviewsCount: 248,
    image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&q=80&w=600",
    tag: "Best Seller",
    packSize: "Isi 10 pcs",
    prepTime: "Goreng 5-7 Menit",
    ingredients: ["Tepung Roti Kasar", "Smoked Beef", "Keju Kraft Cheddar", "Telur Ayam Organik", "Saus Mayo Racikan", "Kulit Crepe Susu"]
  },
  {
    id: "prod-dimsum-ayam",
    name: "Siomay Dimsum Ayam Premium",
    description: "Siomay dimsum kukus bertekstur kenyal-padat yang dibuat menggunakan 90% daging ayam paha giling segar pilihan, bertabur wortel manis, lengkap dengan cocolan saus dimsum asam manis pedas.",
    category: "dimsum",
    price: 42000,
    rating: 4.9,
    reviewsCount: 312,
    image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&q=80&w=600",
    tag: "Terlaris",
    packSize: "Isi 12 pcs",
    prepTime: "Kukus 10 Menit",
    ingredients: ["Paha Ayam Giling", "Kulit Siomay Tipis", "Wortel Segar", "Minyak Wijen", "Bumbu Rempah", "Saus Merah Spesial"]
  },
  {
    id: "prod-pastel-ayam",
    name: "Pastel Isi Ayam & Sayur",
    description: "Pastel goreng legendaris dengan kulit pastry renyah berulir rapi (pastry shell). Berisi tumisan ayam cincanggurih, wortel gandum manis, bihun sutra kenyal, dan potongan telur rebus.",
    category: "gorengan",
    price: 35000,
    rating: 4.8,
    reviewsCount: 156,
    image: "https://images.unsplash.com/photo-1628191139360-40835e4d03fd?auto=format&fit=crop&q=80&w=600",
    tag: "Favorit",
    packSize: "Isi 8 pcs",
    prepTime: "Goreng 8 Menit",
    ingredients: ["Kulit Pastry Renyah", "Ayam Suwir Cincang", "Wortel & Kentang dadu", "Bihun Jagung", "Telur Rebus", "Seledri & Bawang Merah"]
  },
  {
    id: "prod-nugget-homemade",
    name: "Chicken Nugget Homemade",
    description: "Nugget ayam rumahan premium tanpa MSG, tanpa bahan pengawet sintetis, dan rendah gluten. Dibuat hanya dari dada ayam cincang padat dan susu cair segar, dilapisi tepung roti halus keemasan.",
    category: "lauk",
    price: 45000,
    originalPrice: 55000,
    rating: 5.0,
    reviewsCount: 194,
    image: "https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?auto=format&fit=crop&q=80&w=600",
    tag: "Best Seller",
    packSize: "Berat 400 gram",
    prepTime: "Goreng/Airfry 5 Menit",
    ingredients: ["Dada Ayam Fillet", "Susu Sapi Segar", "Tepung Roti Non-MSG", "Telur", "Bawang Putih Bubuk", "Garam & Lada Putih"]
  },
  {
    id: "prod-lumpia-ayam",
    name: "Lumpia Semarang Classic",
    description: "Lumpia renyah legendaris rasa autentik khas Semarang dengan isian rebung manis segar tanpa bau pesing, ayam suwir berbumbu manis gurih, disajikan lengkap dengan saus kanji manis pedas.",
    category: "gorengan",
    price: 32000,
    rating: 4.7,
    reviewsCount: 89,
    image: "https://images.unsplash.com/photo-1608897013039-887f21d8c804?auto=format&fit=crop&q=80&w=600",
    tag: "Baru",
    packSize: "Isi 8 pcs",
    prepTime: "Goreng 6 Menit",
    ingredients: ["Kulit Lumpia Tipis", "Rebung Rebus Segar", "Daging Ayam Suwir", "Telur Orak-Arik", "Bawang Merah & Putih", "Saus Kanji Cocolan"]
  },
  {
    id: "prod-cireng-isi",
    name: "Cireng Mercon Ayam Suwir",
    description: "Cireng premium berbahan aci kenyal gurih rasa ketumbar daun bawang dengan kulit krispi tipis. Isian taburan penuh ayam suwir super pedas bumbu cabai rawit merah segar (mercon).",
    category: "camilan",
    price: 25000,
    rating: 4.8,
    reviewsCount: 172,
    image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&q=80&w=600",
    tag: "Terlaris",
    packSize: "Isi 10 pcs",
    prepTime: "Goreng 4 Menit",
    ingredients: ["Tepung Tapioka Premium", "Ayam Suwir Pedas", "Garam & Kaldu Jamur", "Cabai Rawit Setan asli", "Daun Jeruk Purut", "Daun Bawang"]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "testi-1",
    name: "Riana Amalia",
    role: "Ibu Rumah Tangga",
    age: 32,
    location: "Jakarta Selatan",
    content: "Sangat bersyukur nemu Chicken Nugget Homemade dari DapurNusantara ini! Anakku yang berumur 4 tahun doyan banget. Biasanya takut kalau beli nungget kemasan minimarket karena bumbu pengawetnya keras, tapi yang ini super alami & serat dadanya keliatan banget pas dipotong.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1548142813-c348350df52b?auto=format&fit=crop&q=80&w=200",
    productFavorit: "Chicken Nugget Homemade"
  },
  {
    id: "testi-2",
    name: "Aditya Pratama",
    role: "Karyawan Swasta",
    age: 28,
    location: "Tangerang",
    content: "Sebagai anak kos, stock Risoles Mayo dan Dimsum di kulkas kantor & kosan adalah penyelamat hidup. Tinggal digoreng atau ditaruh di air fryer 8 menit pas sarapan buru-buru berangkat kerja. Rasanya mewah, mayonya melimpah ruah dan keju di risolesnya ga pelit sama sekali!",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?auto=format&fit=crop&q=80&w=200",
    productFavorit: "Risoles Mayo Premium"
  },
  {
    id: "testi-3",
    name: "Siti Rahmawati",
    role: "Keluarga Muda",
    age: 26,
    location: "Bandung",
    content: "Suamiku hobi banget ngemil sore-sore. Dulu sering go-food pastel atau lumpia goreng, sekarang tinggal goreng pastel isi sayur DapurNusantara pas masih anget. Jauh lebih hemat, bersih, rasanya asli enaaak gurih & kulit pastelnya kriuk banget biarpun udah dingin.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1588516903720-8ceb67f9ef84?auto=format&fit=crop&q=80&w=200",
    productFavorit: "Pastel Isi Ayam & Sayur"
  },
  {
    id: "testi-4",
    name: "Kevin Sanjaya",
    role: "Mahasiswa",
    age: 21,
    location: "Yogyakarta",
    content: "Harganya bener-bener ramah di kantong mahasiswa buat porsi isi 10. Cireng mercon isian ayamnya beneran meledak pedas gurih wangi jeruk purut, mantap nemenin nugas malam hari pas lagi bokek. Pengiriman sehari langsung sampai pakai travel kilat & bubble wrap tebal.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&q=80&w=200",
    productFavorit: "Cireng Mercon Ayam Suwir"
  },
  {
    id: "testi-5",
    name: "Dewi Lestari",
    role: "Wiraswasta",
    age: 41,
    location: "Surabaya",
    content: "Sering saya jadikan hidangan kumpul arisan keluarga maupun rapat kantor. Semuanya pada nanya beli dimsum di restoran mana karena rasanya se-padat ayam restoran bintang 5. Sangat direkomendasikan karena kemasannya rapi, bersegel kedap udara (vacuum packed).",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&q=80&w=200",
    productFavorit: "Siomay Dimsum Ayam Premium"
  },
  {
    id: "testi-6",
    name: "Fahri Hamzah",
    role: "Keluarga Muda",
    age: 35,
    location: "Bekasi",
    content: "Sangat praktis pas kepepet ga sempet masak buat bekel anak sekolah pagi-pagi sekali. Dimsum ayam tinggal dikukus pas saya lagi mandiin anak, sekejap mateng langsung santap. Sausnya juga nikmat rasanya pas ga cuma pedas tapi gurih segar aroma jeruk nipis manis porsi pas.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=200",
    productFavorit: "Siomay Dimsum Ayam Premium"
  }
];

export const WHY_US: WhyUsItem[] = [
  {
    id: "why-fresh",
    title: "Fresh Setiap Hari",
    description: "Semua adonan digiling, diisi, dibentuk, dan langsung dibekukan cepat (flash frozen) sore hari yang sama guna mengunci kandungan gizi alami makanan.",
    iconName: "Sparkles"
  },
  {
    id: "why-halal",
    title: "100% Halal Thoyyiban",
    description: "Menggunakan bahan-bahan yang memiliki sertifikasi halal MUI yang valid, dari supplier daging bersertifikat hingga ke bumbu dapur harian kami.",
    iconName: "BadgeCheck"
  },
  {
    id: "why-premium",
    title: "Bahan Pilihan Berkualitas",
    description: "Hanya menggunakan dada/paha ayam segar berkualitas tanpa tumpukan kulit, digoreng dengan minyak kelapa premium, serta sayuran bebas pestisida.",
    iconName: "Award"
  },
  {
    id: "why-friendly",
    title: "Harga Sangat Bersahabat",
    description: "Dapatkan cita rasa serta kualitas makanan setara restoran bintang lima dengan porsi keluarga hemat bersahabat, tanpa membebani dompet rumah tangga.",
    iconName: "CirclePercent"
  },
  {
    id: "why-safe",
    title: "Kemasan Vacuum Aman",
    description: "Kemasan food grade kedap udara berstandar nasional tahan tekanan, menjamin keawetan produk bebas bakteri tanpa perlu tambahan bahan kimia pengawet.",
    iconName: "ShieldCheck"
  },
  {
    id: "why-responsive",
    title: "Admin WA Responsif",
    description: "Layanan pelanggan ramah dan gercep siap membantu rekomendasi menu, kustomisasi pesanan, serta pemantauan kurir kiriman frozen Anda.",
    iconName: "HeartHandshake"
  }
];

export const ORDER_STEPS: OrderStep[] = [
  {
    id: 1,
    title: "Pilih Menu Favorit",
    description: "Jelajahi kelezatan katalog frozen food premium kami, silakan pilih aneka kuliner yang sesuai dengan selera bersantap seluruh anggota keluarga tercinta.",
    badge: "01. EKSLORASI",
    detail: "Mulai dengan memilih produk idaman di atas lalu klik tombol pesan."
  },
  {
    id: 2,
    title: "Pemesanan via WhatsApp",
    description: "Sistem kami otomatis men-generate teks daftar belanja Anda dengan rapi. Cukup sekali klik untuk langsung terhubung ke layanan admin WhatsApp ramah kami.",
    badge: "02. HUBUNGI",
    detail: "Teks pesanan otomatis langsung terisi di layar HP Anda tanpa ketik ulang."
  },
  {
    id: 3,
    title: "Konfirmasi & Pembayaran",
    description: "Admin kami merekap total pesanan, menghitung ongkos kirim flat / instan paling ekonomis, dan memberikan detail info pembayaran (QRIS / Transfer Bank).",
    badge: "03. REKAP",
    detail: "Tersedia diskon ongkir instan spesial untuk order minimal Rp 100.000."
  },
  {
    id: 4,
    title: "Pengiriman Super Cepat",
    description: "Orderan Anda yang sudah dilapisi aluminium thermal bubble wrap dikirim menggunakan layanan kurir Instant / Same Day (GoSend, Grab, Paxel) dalam kondisi membeku prima.",
    badge: "04. KIRIM",
    detail: "Tahan aman hingga 12 jam perjalanan luar kota via logistik paxel beku."
  },
  {
    id: 5,
    title: "Sajikan Kehangatan Rumah",
    description: "Saat paket tiba, jika tidak segera disajikan langsung simpan di freezer. Kapanpun Anda sekeluarga lapar, cukup goreng/kukus dalam 5 menit dan nikmati kualitas restoran di meja makan Anda!",
    badge: "05. SAJIKAN",
    detail: "Camilan renyah, aman, higienis, siap santap kumpul keluarga."
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Pembuatan Risoles Higienis",
    category: "Proses Produksi",
    image: "https://images.unsplash.com/photo-1541518763669-27fef04b14ea?auto=format&fit=crop&q=80&w=600",
    gridSpan: "col-span-1 md:col-span-2 row-span-1"
  },
  {
    id: "gal-2",
    title: "Dimsum Kukus Panas Melimpah",
    category: "Penyajian",
    image: "https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?auto=format&fit=crop&q=80&w=600",
    gridSpan: "col-span-1 row-span-1"
  },
  {
    id: "gal-3",
    title: "Minyak Kelapa Jernih Gorengan",
    category: "Proses Dapur",
    image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=600",
    gridSpan: "col-span-1 row-span-1"
  },
  {
    id: "gal-4",
    title: "Pemberian Isian Daging Padat",
    category: "Proses Produksi",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=600",
    gridSpan: "col-span-1 md:col-span-2 row-span-1"
  },
  {
    id: "gal-5",
    title: "Pastry Pastel Terlipat Rapi",
    category: "Detail Produk",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=600",
    gridSpan: "col-span-1 row-span-1"
  },
  {
    id: "gal-6",
    title: "Pengemasan Vacuum Sealed Higienis",
    category: "Kemas Mandiri",
    image: "https://images.unsplash.com/photo-1608219990948-219ec2131447?auto=format&fit=crop&q=80&w=600",
    gridSpan: "col-span-1 row-span-1"
  }
];

export const FAQS: FAQItem[] = [
  {
    id: "faq-1",
    question: "Apakah makanan beku DapurNusantara benar-benar bebas pengawet?",
    answer: "Benar sekali! Kami sama sekali tidak menambahkan bahan pengawet kimiawi sintetik seperti natrium benzoat atau sejenisnya. Keawetan produk kami bersandar 100% pada teknik pendinginan beku ekstrem (flash frozen) dan kemasan hampa udara (vacuum sealed pack) berkepadatan tinggi yang mematikan perkembangan kuman pathogen secara biologis.",
    category: "produk"
  },
  {
    id: "faq-2",
    question: "Berapa lama produk frozen food bisa bertahan di dalam penyimpanan?",
    answer: "Dalam kondisi beku sempurna di dalam freezer (suhu di bawah -18°C), produk kami tahan selama 3 hingga 6 bulan tanpa mengalami penurunan rasa maupun kualitas gizi. Jika ditaruh di kulkas biasa (chiller), disarankan habis dikonsumsi dalam waktu 3-5 hari. Di suhu ruang terbuka pasca pencairan, sebaiknya digoreng dalam waktu maksimal 24 jam.",
    category: "produk"
  },
  {
    id: "faq-3",
    question: "Apakah produk-produk DapurNusantara dijamin Halal?",
    answer: "Ya, dijamin 100% Halal. Semua pasokan bahan baku kami, terutama potongan daging dada & paha ayam, smoked beef, keju, mayones, hingga kulit crepe, dipasok rutin dari supplier lokal yang mengantongi sertifikat Halal resmi dari MUI / BPJPH. Proses pengerjaan di lingkungan kompor UMKM kami pun berjalan bersih, suci, dan higienis.",
    category: "produk"
  },
  {
    id: "faq-4",
    question: "Bagaimana cara melakukan pemesanan via website ini?",
    answer: "Sangat mudah! Anda tinggal menelusuri katalog di bagian 'Produk Unggulan', lalu sentuh tombol 'Pesan'. Sebuah formulir interaktif di website kami akan muncul agar Anda bisa menentukan jumlah porsi belanjaan. Begitu Anda setuju, klik 'Kirim ke WhatsApp', seketika obrolan WA Anda bersama customer service kami akan otomatis te-rekap rapi tanpa Anda repot mengetik ulang nama makanan dan jumlah porsi belanjanya.",
    category: "pemesanan"
  },
  {
    id: "faq-5",
    question: "Apakah ada ketentuan batas minimum jumlah pembelian?",
    answer: "Tidak ada minimum pesanan! Anda bisa memesan mulai dari 1 pack saja. Namun, kami menawarkan promo spesial berupa cashback pengiriman instan untuk total akumulasi transaksi belanja minimal Rp 100.000 agar biaya distribusi/ongkir per pack Anda menjadi jauh lebih hemat.",
    category: "pemesanan"
  },
  {
    id: "faq-6",
    question: "Apa saja metode pembayaran yang didukung oleh DapurNusantara?",
    answer: "Kami melayani transaksi non-tunai secara digital super praktis menggunakan sistem QRIS (DANA, OVO, GoPay, ShopeePay, LinkAja) yang bisa dipindai instan lewat HP Anda, serta pengiriman dana manual transfer bank ke rekening bank umum nasional resmi kami (BCA, Mandiri, BNI, dan BRI).",
    category: "pemesanan"
  },
  {
    id: "faq-7",
    question: "Bagaimana sistem pengiriman paket frozen agar tidak cair di jalan?",
    answer: "Untuk menjaga stabilitas suhu beku makanan, kami menggunakan sistem double-layered shield: pelapis aluminium foil termal khusus dipadukan dengan plastik bubble wrap extra tebal di bagian luar kardus packing. Kami menyarankan pengiriman via GoSend/Grab Express (Instant atau Same-Day) untuk wilayah Jabodetabek dan Bandung, serta ekspedisi berinsulasi dingin khusus seperti Paxel Cold Chain untuk luar kota.",
    category: "pengiriman"
  },
  {
    id: "faq-8",
    question: "DapurNusantara berlokasi di mana? Apakah bisa melayani pesan ambil langsung (COD)?",
    answer: "Kami memproduksi aneka hidangan beku di dapur pusat kami di Kebayoran Baru, Jakarta Selatan. Untuk menjaga sterilisasi area produksi makanan harian, kami mohon maaf belum bisa melayani kunjungan santap di tempat (dine-in). Namun kami melayani pesanan COD dengan janji temu terlebih dahulu di pos jaga depan / pick-up point di dekat area perumahan kami lewat instruksi Admin WA.",
    category: "pengiriman"
  }
];
