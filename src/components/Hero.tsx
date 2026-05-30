import { motion } from "motion/react";
import { Star, ArrowRight, ShieldCheck, Zap, Heart, MessageCircle } from "lucide-react";

interface HeroProps {
  onOpenCart: () => void;
  onViewProducts: () => void;
}

export default function Hero({ onOpenCart, onViewProducts }: HeroProps) {
  return (
    <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden" id="hero">
      {/* Dynamic Background Gradients / Organic Orbs */}
      <div className="absolute top-0 left-1/4 w-[400px] h-[400px] rounded-full bg-blue-100/40 blur-3xl -z-10 animate-pulse-slow" />
      <div className="absolute bottom-10 right-10 w-[350px] h-[350px] rounded-full bg-emerald-50/40 blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Section Left - Copy & Callouts */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            {/* Tag / Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-600 border border-blue-100/35 mb-2"
            >
              <Star className="w-3.5 h-3.5 fill-current" />
              <span className="text-xs font-bold uppercase tracking-wider">Premium UMKM No. 1</span>
            </motion.div>

            {/* Headline */}
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-display font-extrabold text-4xl sm:text-5xl lg:text-5.5xl text-slate-900 leading-tight tracking-tight"
              >
                Makanan Frozen Rumahan{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-sky-500 to-emerald-500">
                  Favorit Keluarga
                </span>{" "}
                Indonesia
              </motion.h1>

              {/* Subheadline */}
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-slate-500 text-lg sm:text-xl font-normal leading-relaxed max-w-2xl mx-auto lg:mx-0 font-sans"
              >
                Nikmati berbagai pilihan frozen food berkualitas dengan rasa rumahan, praktis disajikan cuma dalam 5 menit, hangat & higienis kapan saja.
              </motion.p>
            </div>

            {/* Social Proof Stats */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-6 pt-1 text-slate-600"
            >
              {/* Rating representation */}
              <div className="flex items-center gap-2 border-r border-slate-200 pr-5 last:border-0">
                <div className="flex text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current text-amber-500" />
                  ))}
                </div>
                <span className="text-xs font-semibold font-mono text-slate-800">
                  4.9 <span className="text-slate-400 font-normal">(1.4k+ Ulasan)</span>
                </span>
              </div>

              {/* Order total */}
              <div className="flex items-center gap-1.5 border-r border-slate-200 pr-5 last:border-0">
                <span className="text-xs font-bold text-slate-800">12,500+</span>
                <span className="text-xs text-slate-400">Porsi Terkirim</span>
              </div>

              {/* Certified badge */}
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span className="text-xs font-semibold text-slate-700">100% Halal & Alami</span>
              </div>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2"
            >
              <button
                onClick={onOpenCart}
                className="w-full sm:w-auto px-8 py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-600/25 active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
                id="btn-hero-order"
              >
                Pesan Sekarang
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={onViewProducts}
                className="w-full sm:w-auto px-8 py-4 bg-slate-50 border border-slate-200 text-slate-700 font-semibold rounded-2xl hover:bg-slate-100 hover:border-slate-300 transition-all flex items-center justify-center gap-2 cursor-pointer"
                id="btn-hero-catalog"
              >
                Lihat Katalog Produk
              </button>
            </motion.div>
          </div>

          {/* Section Right - Premium Product Stack / Image Layout */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end mt-8 lg:mt-0">
            {/* Visual element placeholder background mesh */}
            <div className="absolute w-[360px] h-[360px] bg-gradient-to-tr from-blue-500/20 to-emerald-500/20 rounded-full blur-2xl -z-10 animate-float" />

            {/* Master Product Display Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative w-full max-w-sm rounded-[32px] overflow-hidden bg-white shadow-2xl border border-slate-100 p-4 transition-all hover:shadow-blue-500/5 group"
            >
              {/* Product Badge */}
              <div className="absolute top-7 left-7 z-10 p-1.5 px-3.5 rounded-full bg-amber-500 text-white text-[10px] font-extrabold uppercase tracking-widest shadow-md">
                Best Seller ⭐
              </div>

              {/* Master Food Image */}
              <div className="relative h-64 sm:h-72 w-full rounded-2xl overflow-hidden mb-5">
                <img
                  src="https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&q=80&w=600"
                  alt="Risoles Mayo Premium DapurNusantara"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-80" />
                
                {/* Floating Price tag overlay */}
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="text-[10px] uppercase font-semibold text-sky-300 tracking-wide">Mulai Dari</p>
                  <p className="font-display font-extrabold text-xl">Rp 25.000<span className="text-xs font-normal text-slate-350">/pack</span></p>
                </div>
              </div>

              {/* Card Footer details */}
              <div className="px-1.5 pb-2.5">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-display font-bold text-lg text-slate-800">Risoles Mayo Premium</h3>
                  <div className="flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-current text-amber-500" />
                    <span className="text-xs font-bold text-slate-700">4.9</span>
                  </div>
                </div>
                <p className="text-xs text-slate-400 font-sans leading-relaxed">
                  Isian penuh asap smoked beef import pilihan, telur parut gurih, lumeran keju cheddar, dan creamy mayo istimewa.
                </p>
              </div>

              {/* Visual Element: Floating statistic badge (Glassmorphism layout) */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute -top-4 -right-4 bg-white/75 backdrop-blur-md rounded-2xl shadow-xl p-3 border border-white/50 flex items-center gap-2.5 select-none"
              >
                <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
                  <Zap className="w-4 h-4 fill-current" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Kualitas</p>
                  <p className="text-xs font-bold text-slate-800">Fresh & Alami</p>
                </div>
              </motion.div>

              {/* Visual Element 2: Customer Review micro-badge */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 0.5 }}
                className="absolute -bottom-4 -left-4 bg-white/80 backdrop-blur-md rounded-2xl shadow-xl px-4 py-3 border border-white/50 flex items-center gap-3 select-none"
              >
                <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center">
                  <Heart className="w-4 h-4 fill-current text-blue-500" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-800">Rasa Selera Ibu</p>
                  <p className="text-[9px] text-slate-600">Gurih & Kriuk!</p>
                </div>
              </motion.div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
