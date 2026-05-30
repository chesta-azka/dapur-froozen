import { motion } from "motion/react";
import { Sparkles, Trophy, HelpingHand, ShieldCheck, ThermometerSnowflake, Heart } from "lucide-react";
import { WHY_US } from "../data";

export default function WhyChooseUs() {
  const iconMap: { [key: string]: any } = {
    Sparkles: Sparkles,
    BadgeCheck: Trophy, // Mapped to Trophy
    Award: Heart, // Mapped to Heart
    CirclePercent: HelpingHand, // Mapped to HelpingHand
    ShieldCheck: ShieldCheck,
    HeartHandshake: ThermometerSnowflake, // Mapped to Temp Snowflake for cold chain CS
  };

  return (
    <section className="py-24 bg-white relative overflow-hidden" id="mengapa-kami">
      {/* Dynamic light gradient orb */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-emerald-100/20 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Visual Packaging Schematic Explaining Delivery Safety */}
          <div className="lg:col-span-5 space-y-6 order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="p-6 sm:p-8 rounded-[36px] bg-slate-900 text-white shadow-2xl relative overflow-hidden border border-slate-800"
            >
              {/* Outer grid decor */}
              <div className="absolute -right-20 -bottom-20 w-60 h-60 bg-blue-600/20 rounded-full blur-3xl -z-10" />
              
              <div className="space-y-6">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/15 mb-4 text-xs font-semibold uppercase tracking-wider">
                    Sistem Kemas Dingin
                  </div>
                  <h3 className="font-display font-extrabold text-2xl leading-snug">
                    Bagaimana Kami Menjamin Kesegaran Makanan?
                  </h3>
                  <p className="text-slate-400 text-xs sm:text-sm mt-2">
                    Kami melengkapi pengiriman Anda dengan standardisasi pengemasan es beku terakreditasi:
                  </p>
                </div>

                {/* Packaging layers */}
                <div className="space-y-4">
                  {[
                    { layer: "Lapisan 1: Vacuum Sealed Pack", desc: "Plastik nilon tebal BPA-free bersegel hampa udara guna menangkal dehidrasi freezer burn & bakteri.", active: true },
                    { layer: "Lapisan 2: Thermal Shield Foil", desc: "Kantong alumunium foil termal yang ditaruh di dalam wadah karton tebal guna menolak rambatan udara panas luar.", active: true },
                    { layer: "Lapisan 3: Ice Gel Pack Ekstra", desc: "Kami lampirkan kantong es gel pembeku dingin optimal (FOC) guna menyokong suhu beku -18°C awet sampai tujuan.", active: true },
                  ].map((lyr, index) => (
                    <div key={index} className="flex gap-4 p-3 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-500/15 text-blue-450 border border-blue-500/20 flex items-center justify-center font-mono font-bold text-xs">
                        0{index + 1}
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-slate-100">{lyr.layer}</h4>
                        <p className="text-[11px] sm:text-xs text-slate-400 mt-0.5">{lyr.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-2 border-t border-white/5 flex justify-between items-center text-[10px] text-slate-400 uppercase tracking-widest font-mono">
                  <span>Standardisasi Higienis</span>
                  <span className="text-emerald-400 font-bold font-sans">★ TAHAN 12 JAM</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Values Grid */}
          <div className="lg:col-span-7 space-y-12 order-1 lg:order-2">
            <div className="space-y-4 text-center lg:text-left">
              <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600 block">
                Mengapa Memilih Kami & DapurNusantara?
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 leading-tight">
                Standar Kualitas & Kenyamanan Pelayanan Terbaik
              </h2>
              <div className="w-12 h-1 bg-emerald-500 rounded-full mx-auto lg:mx-0" />
            </div>

            {/* Grid display */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {WHY_US.map((item) => {
                const SelectedIcon = iconMap[item.iconName] || ShieldCheck;
                return (
                  <div key={item.id} className="flex gap-4 items-start group">
                    <div className="p-3.5 rounded-2xl bg-slate-50 text-slate-800 border border-slate-100 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-sm">
                      <SelectedIcon className="w-5.5 h-5.5" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-base text-slate-800 group-hover:text-blue-600 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-500 mt-1 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
