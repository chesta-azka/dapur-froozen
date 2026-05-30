import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, ChevronLeft, ChevronRight, Quote, Plus } from "lucide-react";
import { TESTIMONIALS } from "../data";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const categories = [
    { id: "all", label: "Semua Cerita" },
    { id: "Ibu Rumah Tangga", label: "Ibu Rumah Tangga" },
    { id: "Karyawan Swasta", label: "Karyawan Swasta" },
    { id: "Mahasiswa", label: "Mahasiswa" },
    { id: "Keluarga Muda", label: "Keluarga Muda" },
  ];

  const filteredTestimonials = activeFilter === "all"
    ? TESTIMONIALS
    : TESTIMONIALS.filter((t) => t.role === activeFilter);

  // Auto-play interval for sliders
  useEffect(() => {
    setActiveIndex(0); // reset index when filter changes
  }, [activeFilter]);

  const handlePrev = () => {
    setActiveIndex((prev) => 
      prev === 0 ? filteredTestimonials.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => 
      prev === filteredTestimonials.length - 1 ? 0 : prev + 1
    );
  };

  const current = filteredTestimonials[activeIndex] || TESTIMONIALS[0];

  return (
    <section className="py-24 bg-slate-50/50 relative overflow-hidden" id="testimoni">
      <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-sky-50/40 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs uppercase font-extrabold tracking-widest text-emerald-600 block"
          >
            Ulasan Hangat Pelanggan
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 leading-tight"
          >
            Apa Kata Mereka Tentang DapurNusantara?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="text-slate-500 text-sm sm:text-base max-w-2xl mx-auto"
          >
            Telah dipercaya oleh ribuan keluarga, dari masakan bekel sekolah praktis hingga camilan begadang anak kos yang ekonomis.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="w-16 h-1.5 bg-gradient-to-r from-blue-600 to-emerald-500 mx-auto rounded-full mt-2"
          />
        </div>

        {/* Demographics Filters */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 mb-12 max-w-4xl mx-auto">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveFilter(cat.id)}
              className={`px-4.5 py-2.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 relative cursor-pointer select-none ${
                activeFilter === cat.id
                  ? "bg-slate-900 text-white shadow-md shadow-slate-900/10 scale-105"
                  : "bg-white border border-slate-100 hover:bg-slate-50 text-slate-500 hover:text-slate-800"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Interactive Slider Container */}
        <div className="max-w-4xl mx-auto relative px-0 sm:px-12">
          
          <AnimatePresence mode="wait">
            {current && (
              <motion.div
                key={`${current.id}-${activeIndex}`}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="p-8 sm:p-12 rounded-[36px] bg-white border border-slate-100 shadow-xl shadow-slate-100/30 flex flex-col md:flex-row gap-8 items-center relative"
              >
                {/* Visual Icon decor */}
                <Quote className="absolute top-8 right-8 w-12 h-12 text-slate-100 fill-current" />

                {/* Avatar Column */}
                <div className="flex-shrink-0 relative">
                  <div className="w-20 sm:w-24 h-20 sm:h-24 rounded-full overflow-hidden border-4 border-white shadow-xl relative z-10 bg-slate-100">
                    <img
                      src={current.avatar}
                      alt={current.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  {/* Glowing background ring */}
                  <div className="absolute inset-0 bg-blue-500/15 rounded-full blur-xl scale-125 -z-10" />
                </div>

                {/* Review Copy Column */}
                <div className="flex-1 space-y-4 text-center md:text-left">
                  {/* Stars Rating Meter */}
                  <div className="flex items-center justify-center md:justify-start text-amber-500 gap-1">
                    {[...Array(current.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current text-amber-500" />
                    ))}
                  </div>

                  {/* Testimonial body */}
                  <p className="text-slate-600 text-sm sm:text-base font-medium leading-relaxed italic">
                    &ldquo;{current.content}&rdquo;
                  </p>

                  {/* Customer credentials */}
                  <div className="pt-2 border-t border-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h4 className="font-display font-extrabold text-base text-slate-900 leading-snug">
                        {current.name}
                      </h4>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {current.role} • {current.age} Tahun • {current.location}
                      </p>
                    </div>

                    {/* Tag of favorite dish */}
                    <span className="sm:self-center px-3 py-1 rounded-full bg-emerald-50 text-emerald-600 font-bold text-[10px] uppercase tracking-wider border border-emerald-100/30 w-fit mx-auto sm:mx-0">
                      Favorit: {current.productFavorit}
                    </span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation Arrows for Slider (if reviews exist) */}
          {filteredTestimonials.length > 1 && (
            <div className="flex items-center justify-center gap-3 mt-8 sm:mt-0 sm:absolute sm:inset-y-0 sm:left-0 sm:right-0 sm:justify-between sm:pointer-events-none px-4">
              <button
                onClick={handlePrev}
                className="p-3 rounded-full bg-white border border-slate-100 shadow-md hover:shadow-xl text-slate-600 hover:text-blue-600 hover:border-blue-150 transition-all cursor-pointer pointer-events-auto active:scale-95"
                id="btn-slider-prev"
                aria-label="Previous Testimonial"
              >
                <ChevronLeft className="w-5 h-5 stroke-[2.2]" />
              </button>
              <button
                onClick={handleNext}
                className="p-3 rounded-full bg-white border border-slate-100 shadow-md hover:shadow-xl text-slate-600 hover:text-blue-600 hover:border-blue-150 transition-all cursor-pointer pointer-events-auto active:scale-95"
                id="btn-slider-next"
                aria-label="Next Testimonial"
              >
                <ChevronRight className="w-5 h-5 stroke-[2.2]" />
              </button>
            </div>
          )}
        </div>

        {/* Slide Indicators / Dots */}
        {filteredTestimonials.length > 1 && (
          <div className="flex items-center justify-center gap-1.5 mt-6">
            {filteredTestimonials.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`h-2 rounded-full cursor-pointer transition-all ${
                  activeIndex === idx ? "w-6 bg-blue-600" : "w-2 bg-slate-200"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
