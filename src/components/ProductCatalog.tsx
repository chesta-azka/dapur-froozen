import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, Clock, ShoppingCart, Info, CheckCircle2 } from "lucide-react";
import { Product } from "../types";
import { PRODUCTS } from "../data";

interface ProductCatalogProps {
  onOrderProduct: (product: Product) => void;
}

type CategoryType = "all" | "gorengan" | "dimsum" | "lauk" | "camilan";

export default function ProductCatalog({ onOrderProduct }: ProductCatalogProps) {
  const [activeTab, setActiveTab] = useState<CategoryType>("all");
  const [hoveredProduct, setHoveredProduct] = useState<string | null>(null);
  const [activeInfoProduct, setActiveInfoProduct] = useState<string | null>(null);

  const tabs: { id: CategoryType; label: string }[] = [
    { id: "all", label: "Semua Menu" },
    { id: "gorengan", label: "Aneka Gorengan" },
    { id: "dimsum", label: "Dimsum Kukus" },
    { id: "lauk", label: "Lauk Praktis" },
    { id: "camilan", label: "Camilan" },
  ];

  const filteredProducts = activeTab === "all" 
    ? PRODUCTS 
    : PRODUCTS.filter((p) => p.category === activeTab);

  return (
    <section className="py-24 bg-white relative overflow-hidden" id="produk">
      {/* Background blobs */}
      <div className="absolute top-1/3 left-0 w-[450px] h-[450px] bg-sky-50/30 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-12 right-0 w-[450px] h-[450px] bg-emerald-50/20 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-xs uppercase font-extrabold tracking-widest text-blue-600"
          >
            Sajian Favorit Terbaik
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1 }}
            className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 leading-tight"
          >
            Katalog Frozen Food Unggulan Kami
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.15 }}
            className="text-slate-500 text-sm sm:text-base max-w-2xl mx-auto"
          >
            Pilihlah hidangan beku olahan kami yang higienis, bergizi tinggi, halal, dan siap masak dalam hitungan menit untuk kepraktisan makan harian.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="w-16 h-1.5 bg-gradient-to-r from-blue-600 to-emerald-500 mx-auto rounded-full mt-2"
          />
        </div>

        {/* Tab Filter Button Row */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 rounded-full font-semibold text-xs sm:text-sm tracking-wide transition-all duration-300 relative cursor-pointer select-none ${
                activeTab === tab.id
                  ? "bg-blue-600 text-white shadow-xl shadow-blue-600/20 scale-105"
                  : "bg-slate-50 border border-slate-100/80 hover:bg-slate-100 text-slate-600 hover:text-slate-900"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((p) => {
              const discount = p.originalPrice 
                ? Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100) 
                : 0;

              return (
                <motion.div
                  layout
                  key={p.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  onMouseEnter={() => setHoveredProduct(p.id)}
                  onMouseLeave={() => {
                    setHoveredProduct(null);
                    setActiveInfoProduct(null); // auto-close details
                  }}
                  className="rounded-3xl border border-slate-100 bg-white p-4 hover:border-slate-200 transition-all shadow-md hover:shadow-2xl hover:shadow-slate-100/60 flex flex-col justify-between group h-full relative"
                >
                  {/* Image and badges wrapper */}
                  <div className="relative h-56 sm:h-64 w-full rounded-2xl overflow-hidden mb-6">
                    <img
                      src={p.image}
                      alt={p.name}
                      autoCapitalize="words"
                      className="w-full h-full object-cover transition-transform duration-700 aspect-video group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Shadow overlay top & bottom */}
                    <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-900/60 to-transparent" />
                    
                    {/* Floating top tags */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                      {p.tag && (
                        <span className="px-3 py-1 bg-amber-500 text-white text-[10px] font-extrabold uppercase tracking-widest rounded-full shadow-md z-10">
                          {p.tag}
                        </span>
                      )}
                      
                      {discount > 0 && (
                        <span className="px-3 py-1 bg-rose-500 text-white text-[10px] font-extrabold uppercase tracking-widest rounded-full shadow-md z-10 ml-auto">
                          Diskon {discount}%
                        </span>
                      )}
                    </div>

                    {/* Left overlay info */}
                    <div className="absolute bottom-4 left-4 text-white z-10 flex flex-col gap-1">
                      <span className="font-mono text-[10px] bg-white/20 backdrop-blur-sm px-2.5 py-0.5 rounded-full w-fit">
                        {p.packSize}
                      </span>
                      <span className="font-mono text-[10px] bg-blue-600/90 backdrop-blur-sm px-2.5 py-0.5 rounded-full w-fit flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {p.prepTime}
                      </span>
                    </div>

                    {/* Ingredients trigger button */}
                    <button
                      onClick={() => setActiveInfoProduct(activeInfoProduct === p.id ? null : p.id)}
                      className="absolute bottom-4 right-4 z-10 p-2 rounded-full bg-white/70 hover:bg-white backdrop-blur-md text-slate-700 hover:text-blue-600 transition-all cursor-pointer shadow"
                      title="Lihat Komposisi Bahan"
                    >
                      <Info className="w-4 h-4" />
                    </button>

                    {/* Ingredients sliding container overlay */}
                    <AnimatePresence>
                      {activeInfoProduct === p.id && (
                        <motion.div
                          initial={{ opacity: 0, y: "100%" }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: "105%" }}
                          className="absolute inset-0 bg-slate-900/95 backdrop-blur-sm p-5 text-white flex flex-col justify-between z-20"
                        >
                          <div>
                            <span className="text-[10px] text-sky-400 font-extrabold uppercase tracking-wider block mb-2">Komposisi Premium:</span>
                            <div className="grid grid-cols-2 gap-2">
                              {p.ingredients.map((ing, i) => (
                                <div key={i} className="flex items-center gap-1.5 text-xs text-slate-200">
                                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                                  <span className="truncate">{ing}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                          <button
                            onClick={() => setActiveInfoProduct(null)}
                            className="mt-4 py-1.5 px-3 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold text-center w-full transition-colors cursor-pointer"
                          >
                            Kembali ke Gambar
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Body Info */}
                  <div className="flex-1 flex flex-col justify-between space-y-4 px-1.5">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <h3 className="font-display font-extrabold text-lg text-slate-800 leading-snug group-hover:text-blue-600 transition-colors">
                          {p.name}
                        </h3>
                        <div className="flex items-center gap-1 shrink-0 font-semibold text-slate-700">
                          <Star className="w-4 h-4 fill-current text-amber-500" />
                          <span className="text-xs font-bold leading-none">{p.rating}</span>
                          <span className="text-[10px] text-slate-400 font-normal">({p.reviewsCount})</span>
                        </div>
                      </div>
                      <p className="text-slate-500 text-xs sm:text-sm font-normal line-clamp-2 leading-relaxed">
                        {p.description}
                      </p>
                    </div>

                    {/* Price and Add button */}
                    <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                      <div>
                        {p.originalPrice && (
                          <span className="text-xs text-slate-400 line-through block mb-0.5">
                            Rp {p.originalPrice.toLocaleString("id-ID")}
                          </span>
                        )}
                        <span className="font-display font-extrabold text-lg sm:text-xl text-slate-900 block">
                          Rp {p.price.toLocaleString("id-ID")}
                        </span>
                      </div>

                      <button
                        onClick={() => onOrderProduct(p)}
                        className="py-3 px-5 rounded-2xl bg-blue-600 font-bold text-xs tracking-wider text-white hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-600/15 transition-all flex items-center gap-2 active:scale-95 cursor-pointer"
                        id={`btn-order-${p.id}`}
                      >
                        <ShoppingCart className="w-3.5 h-3.5" />
                        Pesan
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
