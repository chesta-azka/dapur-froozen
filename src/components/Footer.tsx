import { ChefHat, Mail, Phone, MapPin, Clock, Instagram, Facebook, Send, Award } from "lucide-react";

export default function Footer() {
  const currentYear = 2026;

  const quickLinks = [
    { name: "Halaman Utama", href: "#hero" },
    { name: "Pillar Keunggulan", href: "#keunggulan" },
    { name: "Katalog Produk", href: "#produk" },
    { name: "Mengapa Memilih Kami", href: "#mengapa-kami" },
  ];

  const infoLinks = [
    { name: "Tentang Kami", href: "#tentang-kami" },
    { name: "Sistem Order", href: "#proses-order" },
    { name: "Daftar FAQ", href: "#faq" },
    { name: "Hubungi WhatsApp", href: "https://api.whatsapp.com/send?phone=6281234567890" },
  ];

  return (
    <footer className="bg-slate-900 text-slate-400 pt-16 pb-8 border-t border-slate-800" id="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Upper footer grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 md:gap-8 pb-12 border-b border-slate-850">
          
          {/* Logo & Bio Brand */}
          <div className="lg:col-span-4 space-y-5">
            <a href="#hero" className="flex items-center gap-3 group block w-fit">
              <div className="relative w-10 h-10 rounded-xl bg-gradient-to-tr from-orange-500 to-amber-400 flex items-center justify-center text-white">
                <ChefHat className="w-5 h-5 text-white" />
              </div>
              <span className="font-display font-black text-lg tracking-tight text-white leading-none block">
                Dapur<span className="text-orange-500">Nusantara</span>
              </span>
            </a>
            <p className="text-xs sm:text-sm text-slate-400 font-light leading-relaxed font-sans">
              DapurNusantara adalah UMKM kuliner beku premium rumahan asli Indonesia yang berkomitmen menyajikan kelezatan masakan keluarga tanpa bahan pengawet berbahaya & bersertifikat Halal.
            </p>
            
            {/* Social handles circle graphics */}
            <div className="flex items-center gap-3 pt-2">
              {[
                { icon: Instagram, url: "https://instagram.com", name: "Instagram" },
                { icon: Facebook, url: "https://facebook.com", name: "Facebook" },
                { icon: Send, url: "https://t.me", name: "Telegram" },
              ].map((soc, i) => {
                const SocIcon = soc.icon;
                return (
                  <a
                    key={i}
                    href={soc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-full bg-slate-800 hover:bg-blue-650 hover:text-white transition-all text-slate-400"
                    title={soc.name}
                  >
                    <SocIcon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display font-bold text-xs uppercase tracking-widest text-white">
              Tautan Navigasi
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="hover:text-white transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Info Links Column */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display font-bold text-xs uppercase tracking-widest text-white">
              Pusat Informasi
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {infoLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="hover:text-white transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts and Coordinates Column */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-display font-bold text-xs uppercase tracking-widest text-white">
              Detail Kontak & Lokasi
            </h3>
            
            <ul className="space-y-3.5 text-xs sm:text-sm">
              {/* Address Map text */}
              <li className="flex gap-2.5 items-start">
                <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <span className="font-sans font-light leading-snug">
                  Jl. Wolter Monginsidi No. 42B, Kebayoran Baru, Jakarta Selatan, DKI Jakarta 12170
                </span>
              </li>

              {/* Operating Hours */}
              <li className="flex gap-2.5 items-center">
                <Clock className="w-4 h-4 text-emerald-450 shrink-0" />
                <span className="font-sans font-light">
                  Senin - Minggu (08:00 - 18:00 WIB)
                </span>
              </li>

              {/* Phone text */}
              <li className="flex gap-2.5 items-center">
                <Phone className="w-4 h-4 text-indigo-400 shrink-0" />
                <a href="tel:6281234567890" className="hover:text-white transition-colors font-mono">
                  +62 812-3456-7890 (CS WhatsApp)
                </a>
              </li>

              {/* Email text */}
              <li className="flex gap-2.5 items-center">
                <Mail className="w-4 h-4 text-pink-400 shrink-0" />
                <a href="mailto:halo@dapurnusantara.com" className="hover:text-white transition-colors">
                  halo@dapurnusantara.com
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Lower footer copyright block */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          
          {/* Copyright notice */}
          <p className="font-light text-slate-500 font-sans text-center sm:text-left">
            © {currentYear} DapurNusantara Premium Frozen Food. Hak Cipta dilindungi undang-undang.
          </p>

          {/* Verification labels */}
          <div className="flex items-center gap-1 bg-slate-950 px-3 py-1.5 rounded-full text-slate-400 text-[10px] uppercase font-bold tracking-wider border border-slate-800 font-mono">
            <Award className="w-3.5 h-3.5 text-blue-500 fill-current animate-pulse" />
            <span>Premium Indonesian UMKM</span>
          </div>

        </div>

      </div>
    </footer>
  );
}
