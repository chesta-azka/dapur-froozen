import { motion } from "motion/react";
import { ArrowRight, ShoppingCart, MessageSquare, Zap } from "lucide-react";

interface CTAProps {
  onOpenCart: () => void;
}

export default function CTA({ onOpenCart }: CTAProps) {
  return (
    <section className="py-20 bg-white relative overflow-hidden" id="cta-akhir">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Dynamic decorative backdrop circles */}
        <div className="absolute top-0 right-1/4 w-[360px] h-[360px] rounded-full bg-blue-100/30 blur-3xl -z-10 animate-pulse-slow" />
        <div className="absolute -bottom-10 left-10 w-[300px] h-[300px] bg-emerald-50/40 rounded-full blur-3xl -z-10" />

        {/* Floating gradient box card container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative rounded-[40px] bg-gradient-to-tr from-slate-900 via-slate-900 to-blue-950 p-8 sm:p-14 md:p-16 text-center text-white overflow-hidden shadow-2xl border border-white/5"
          id="cta-gradient-box"
        >
          {/* Subtle grid mesh overlays */}
          <div className="absolute -left-12 -top-12 w-48 h-48 bg-gradient-to-br from-emerald-500/20 to-transparent rounded-full blur-2xl" />
          <div className="absolute -right-24 -bottom-24 w-72 h-72 bg-blue-600/25 rounded-full blur-3xl" />

          <div className="max-w-3xl mx-auto space-y-8 relative z-10">
            {/* Visual Micro Badge */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 text-xs font-semibold uppercase tracking-wider">
              <Zap className="w-3.5 h-3.5 fill-current animate-bounce" />
              Promo Minggu Ini: Cashback Ongkir
            </div>

            {/* Headline */}
            <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl leading-tight">
              Siap Menikmati Frozen Food Berkualitas Rasa Rumahan?
            </h2>

            {/* Subheading */}
            <p className="text-slate-350 text-sm sm:text-base md:text-lg font-light leading-relaxed font-sans max-w-2xl mx-auto">
              Sajikan hidangan lezat dan bernutrisi hanya dalam 5 menit saja. Tanpa ribet belanja basah, bebas bahan pengawet berbahaya, instan, halal & disukai seluruh anggota keluarga.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <button
                onClick={onOpenCart}
                className="w-full sm:w-auto px-8 py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-500 hover:shadow-xl hover:shadow-blue-500/30 active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-blue-600/15"
                id="btn-cta-order-now"
              >
                <ShoppingCart className="w-4 h-4" />
                Pesan Sekarang via WA
                <ArrowRight className="w-4 h-4" />
              </button>
              
              {/* Optional chat with admin */}
              <a
                href="https://api.whatsapp.com/send?phone=6281234567890&text=Halo%20DapurNusantara,%20saya%20ingin%20bertanya%20seputar%20reseller%20dan%20katalog%20frozen%20foodnya%20ya%20min."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-semibold rounded-2xl border border-white/10 hover:border-white/20 transition-all flex items-center justify-center gap-2 block cursor-pointer"
                id="btn-cta-chat-admin"
              >
                <MessageSquare className="w-4 h-4 text-sky-400" />
                Konsultasi Menu Saja
              </a>
            </div>

            {/* Trust factors bottom notice banner */}
            <div className="pt-6 border-t border-white/5 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[10px] sm:text-xs text-slate-400 uppercase tracking-widest font-mono">
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-500" /> 100% Homemade</span>
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-500" /> Packaging Higienis</span>
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-500" /> Garansi Anti Cair</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
