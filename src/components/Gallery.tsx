import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Maximize2, X, Image as ImageIcon } from "lucide-react";
import { GALLERY_ITEMS } from "../data";
import { GalleryItem } from "../types";

export default function Gallery() {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  return (
    <section className="py-24 bg-slate-50/20 relative overflow-hidden" id="galeri">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600 block">
            Potret Dapur & Sajian
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 leading-tight">
            Galeri Makanan Premium DapurNusantara
          </h2>
          <p className="text-slate-500 text-sm sm:text-base max-w-2xl mx-auto">
            Intip potret kebersihan area olahan, detail kemasan hampa udara, serta renyahnya hasil gorengan kemilau dapur kami.
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-blue-600 to-emerald-500 mx-auto rounded-full" />
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 auto-rows-[250px]">
          {GALLERY_ITEMS.map((item) => (
            <motion.div
              layoutId={`gallery-card-${item.id}`}
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className={`rounded-[28px] overflow-hidden group relative cursor-pointer border border-slate-100 shadow-sm hover:shadow-xl hover:border-slate-200 transition-all ${
                item.gridSpan || "col-span-1"
              }`}
            >
              {/* Photo */}
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              
              {/* Dark overlay with contents showing on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/85 via-slate-900/35 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-6" />

              {/* Tag indicator left top (always shown lightly, highlighted on hover) */}
              <div className="absolute top-4 left-4 z-10">
                <span className="px-3 py-1 bg-white/80 group-hover:bg-blue-600 group-hover:text-white backdrop-blur-md text-[10px] font-extrabold uppercase tracking-widest rounded-full text-slate-800 transition-colors shadow">
                  {item.category}
                </span>
              </div>

              {/* Glass magnifier button */}
              <div className="absolute top-4 right-4 z-10 scale-90 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300">
                <div className="p-2.5 rounded-full bg-white/20 backdrop-blur-md border border-white/20 text-white shadow-lg">
                  <Maximize2 className="w-4 h-4" />
                </div>
              </div>

              {/* Captions sliding up on hover */}
              <div className="absolute inset-x-0 bottom-0 p-6 z-10 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none">
                <h3 className="font-display font-bold text-white text-base leading-tight md:text-lg">
                  {item.title}
                </h3>
                <p className="text-slate-300 text-[11px] mt-1 font-sans">
                  Sentuh untuk memperbesar foto
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Fullscreen Lightbox Frame */}
      <AnimatePresence>
        {selectedItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedItem(null)}
              className="absolute inset-0 bg-slate-950/90 backdrop-blur-md"
              id="lightbox-backdrop"
            />

            {/* Content Card container */}
            <motion.div
              layoutId={`gallery-card-${selectedItem.id}`}
              className="relative max-w-4xl w-full rounded-3xl overflow-hidden bg-transparent flex flex-col items-center justify-center max-h-[85vh] z-10"
              id="lightbox-content-card"
            >
              {/* Image Frame */}
              <div className="relative rounded-3xl overflow-hidden max-h-[75vh] w-full border border-white/10 shadow-2xl">
                <img
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  className="w-full h-full object-contain max-h-[75vh] mx-auto rounded-3xl"
                  referrerPolicy="no-referrer"
                />

                {/* Info Bar at bottom of card */}
                <div className="absolute bottom-0 inset-x-0 p-6 bg-gradient-to-t from-slate-950/95 via-slate-950/40 to-transparent text-white">
                  <span className="px-3 py-1 bg-emerald-500 text-white text-[9px] font-extrabold uppercase tracking-widest rounded-full shadow">
                    {selectedItem.category}
                  </span>
                  <h3 className="font-display font-extrabold text-xl sm:text-2xl mt-2.5">
                    {selectedItem.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Dipotret langsung secara autentik di dapur pusat DapurNusantara Kebayoran Baru.
                  </p>
                </div>
              </div>

              {/* Close Button top-right of image frame */}
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-950/60 hover:bg-slate-900 border border-white/10 text-white hover:text-slate-300 transition-all cursor-pointer shadow-lg z-20"
                id="btn-close-lightbox"
                aria-label="Close Lightbox"
              >
                <X className="w-5 h-5" />
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
