import { motion } from "motion/react";
import { Award, Timer, ShieldAlert, BadgePlus } from "lucide-react";

export default function AboutUs() {
  const stats = [
    { label: "Porsi Terkirim", val: "12,500+", desc: "Menghidupkan makan hangat se-Indonesia", icon: Award, color: "text-blue-600 bg-blue-50" },
    { label: "Bahan Sintetis", val: "0%", desc: "Bebas pewarna & pengawet membahayakan", icon: ShieldAlert, color: "text-emerald-600 bg-emerald-50" },
    { label: "Masa Pembekuan", val: "5 Mnt", desc: "Sajian rumahan tersaji kilat di meja", icon: Timer, color: "text-amber-600 bg-amber-50" },
    { label: "Reseller Aktif", val: "45+", desc: "Mitra sedia memasok kebutuhan harian", icon: BadgePlus, color: "text-purple-600 bg-purple-50" },
  ];

  return (
    <section className="py-24 bg-slate-50/50 relative overflow-hidden" id="tentang-kami">
      {/* Decorative vectors */}
      <div className="absolute top-1/2 left-12 w-96 h-96 bg-blue-100/20 rounded-full blur-3xl -z-10 animate-float" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 items-center">
          
          {/* Column Left - Visual Stacks */}
          <div className="lg:col-span-5 relative">
            <div className="grid grid-cols-12 gap-4">
              {/* Picture 1 */}
              <div className="col-span-8">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 15 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  className="rounded-3xl overflow-hidden shadow-lg border-4 border-white h-60 sm:h-72"
                >
                  <img
                    src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=600"
                    alt="Sanitasi Dapur DapurNusantara"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
              </div>

              {/* Picture 2 */}
              <div className="col-span-4 self-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: -15 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ delay: 0.15 }}
                  className="rounded-2xl overflow-hidden shadow-lg border-2 border-white h-40 sm:h-48"
                >
                  <img
                    src="https://images.unsplash.com/photo-1608219990948-219ec2131447?auto=format&fit=crop&q=80&w=600"
                    alt="Packaging vacuum beku"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
              </div>

              {/* Picture 3 */}
              <div className="col-span-4 self-start">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: -20 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ delay: 0.25 }}
                  className="rounded-2xl overflow-hidden shadow-lg border-2 border-white h-36 sm:h-44"
                >
                  <img
                    src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=600"
                    alt="Pastel rapi"
                    className="w-full h-full object-cover animate-pulse-slow"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
              </div>

              {/* Picture 4 */}
              <div className="col-span-8">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 15 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ delay: 0.3 }}
                  className="rounded-3xl overflow-hidden shadow-lg border-4 border-white h-48 sm:h-56"
                >
                  <img
                    src="https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=600"
                    alt="Pengolahan gorengan renyah"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
              </div>
            </div>
          </div>

          {/* Column Right - Text & Interactive Counter Cards */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600 block">
                Tentang DapurNusantara
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 leading-tight">
                Warisan Rasa Rumahan Autentik yang Melintasi Masa
              </h2>
              <div className="w-12 h-1 bg-blue-600 rounded-full" />
            </div>

            <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
              <p>
                DapurNusantara diawali dari dapur keluarga mungil di sudut sempit kota Jakarta pada pertengahan tahun 2019. Kami resah melihat maraknya frozen food di pasaran yang ditimbun dengan pengawet masif, pewarna kimia, serta MSG tebal, yang sangat riskan bila disajikan terus-menerus bagi buah hati tercinta dan keluarga tercinta harian.
              </p>
              <p className="font-medium text-slate-800">
                &ldquo;Kami membulatkan tekad: meramu masakan rumahan autentik, mengunci keawetannya murni lewat teknik dingin pembekuan flash-frozen, tanpa melunturkan cita rasanya sedikit pun.&rdquo;
              </p>
              <p>
                Kini, dari resep risoles mayo legendaris buatan Ibu dan kelezatan dimsum ayam porsi restoran yang dirintis penuh keringat, DapurNusantara telah berevolusi menyajikan ribuan porsi bulanan dengan mempekerjakan tetangga-tetangga sekitar sebagai wujud kontribusi pemberdayaan ekonomi UMKM lokal asli Indonesia.
              </p>
            </div>

            {/* Statistika Bento Matrix */}
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-4 pt-4">
              {stats.map((s, i) => {
                const IconComponent = s.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 * i }}
                    className="p-4 rounded-2xl bg-white border border-slate-100 flex flex-col justify-between hover:shadow-md transition-shadow"
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-display font-black text-2xl text-slate-900 leading-none">
                        {s.val}
                      </span>
                      <div className={`p-1.5 rounded-lg ${s.color}`}>
                        <IconComponent className="w-4 h-4" />
                      </div>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-800 leading-tight">{s.label}</p>
                      <p className="text-[10px] text-slate-400 mt-0.5 leading-snug">{s.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
