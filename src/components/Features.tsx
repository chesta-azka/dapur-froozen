import { motion } from "motion/react";
import { Leaf, Sparkles, HelpCircle, Truck, CirclePercent, Users } from "lucide-react";

export default function Features() {
  const highlights = [
    {
      title: "Bahan Berkualitas Tinggi",
      description: "Daging ayam, beef iris, keju Kraft asli, dan minyak kelapa terbaik yang diganti berkala demi menjaga gizi.",
      icon: Leaf,
      color: "bg-emerald-50 text-emerald-600 border-emerald-100/30",
      delay: 0.1,
    },
    {
      title: "Tanpa Pengawet Kimia",
      description: "Keawetan murni bersandar pada pengemasan vacuum modern dan lemari pembeku bersuhu konstan -18°C.",
      icon: Sparkles,
      color: "bg-blue-50 text-blue-600 border-blue-100/30",
      delay: 0.2,
    },
    {
      title: "100% Halal Thoyyiban",
      description: "Seluruh rantai pasokan bahan baku dari hulu ke hilir dipastikan bersih, suci, dan tersertifikasi halal MUI.",
      icon: HelpCircle, // mapped to halal check / validation icon
      color: "bg-amber-50 text-amber-600 border-amber-100/30",
      delay: 0.3,
    },
    {
      title: "Pengiriman Super Cepat",
      description: "Armada kurir express (Same-Day / Instant) menjamin paket tiba di meja makan Anda dalam waktu singkat.",
      icon: Truck,
      color: "bg-purple-50 text-purple-600 border-purple-100/30",
      delay: 0.4,
    },
    {
      title: "Harga Sangat Bersahabat",
      description: "Cita rasa restoran bintang lima dengan porsi mumpuni yang sangat bersahabat di kantong keluarga.",
      icon: CirclePercent,
      color: "bg-rose-50 text-rose-600 border-rose-100/30",
      delay: 0.5,
    },
    {
      title: "Ribuan Pelanggan Puas",
      description: "Telah dipercaya oleh ribuan ibu rumah tangga, keluarga muda, anak kos, hingga perkantoran di Indonesia.",
      icon: Users,
      color: "bg-sky-50 text-sky-600 border-sky-100/30",
      delay: 0.6,
    },
  ];

  return (
    <section className="py-20 bg-slate-50/50 relative overflow-hidden" id="keunggulan">
      {/* Background design elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-50/20 rounded-full blur-3xl -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-xs uppercase font-extrabold tracking-widest text-blue-600"
          >
            Mengapa Memilih Kami
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1 }}
            className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 leading-tight"
          >
            Komitmen Kelezatan & Kesehatan Terbaik untuk Keluarga Anda
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="w-16 h-1.5 bg-gradient-to-r from-blue-600 to-emerald-500 mx-auto rounded-full mt-2"
          />
        </div>

        {/* Highlight Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {highlights.map((feat, idx) => {
            const IconComponent = feat.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: feat.delay }}
                whileHover={{ y: -6 }}
                className="group p-8 rounded-3xl bg-white border border-slate-100 hover:border-slate-200 transition-all hover:shadow-xl hover:shadow-slate-100/40 relative overflow-hidden"
              >
                {/* Decorative overlay on card hover */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-blue-500/5 to-transparent rounded-bl-full opacity-0 group-hover:opacity-105 transition-opacity" />

                {/* Icon wrapper */}
                <div className={`p-4 rounded-2xl ${feat.color} bg-white shadow-sm border border-slate-100 w-14 h-14 flex items-center justify-center transition-all group-hover:scale-110 mb-6`}>
                  <IconComponent className="w-6 h-6 stroke-[2.2]" />
                </div>

                {/* Copy */}
                <h3 className="font-display font-bold text-lg text-slate-800 mb-3 group-hover:text-blue-600 transition-colors leading-tight">
                  {feat.title}
                </h3>
                <p className="text-slate-500 text-xs sm:text-sm font-normal leading-relaxed">
                  {feat.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
