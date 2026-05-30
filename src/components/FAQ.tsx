import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { HelpCircle, ChevronDown, Search, FilterX } from "lucide-react";
import { FAQS } from "../data";

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>("faq-1"); // initially open first Q
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCat, setActiveCat] = useState<string>("all");

  const categories = [
    { id: "all", label: "Semua Pertanyaan" },
    { id: "produk", label: "Tentang Produk" },
    { id: "pemesanan", label: "Cara Pemesanan" },
    { id: "pengiriman", label: "Sistem Pengiriman" },
  ];

  // Filtering FAQS based on search query and active tab
  const filteredFaqs = FAQS.filter((faq) => {
    const matchesSearch =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCat === "all" || faq.category === activeCat;
    return matchesSearch && matchesCategory;
  });

  const toggleAccordion = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="py-24 bg-white relative overflow-hidden" id="faq">
      {/* Structural meshes */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-blue-100/10 rounded-full blur-3xl -z-10" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600 block">
            Pusat Informasi
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 leading-tight">
            Pertanyaan yang Sering Diajukan (FAQ)
          </h2>
          <p className="text-slate-500 text-sm sm:text-base max-w-2xl mx-auto">
            Temukan jawaban lengkap seputar kealamian bahan, tips penyimpanan freezer, hingga panduan ongkos kirim.
          </p>
          <div className="w-12 h-1 bg-blue-600 rounded-full mx-auto" />
        </div>

        {/* Searching & Categorizing Dashboard */}
        <div className="space-y-6 mb-10">
          {/* Search Input bar */}
          <div className="relative rounded-2xl border border-slate-200/80 bg-slate-50/25 focus-within:ring-2 focus-within:ring-blue-500/10 focus-within:border-blue-500 hover:border-slate-350 transition-all">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-slate-400">
              <Search className="w-5 h-5" />
            </div>
            <input
              type="text"
              placeholder="Ketik pertanyaan atau kata kunci (contoh: vacuum, halal, paxel)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-6 py-4 rounded-2xl text-sm focus:outline-none bg-transparent"
            />
          </div>

          {/* Quick Categories filter */}
          <div className="flex flex-wrap gap-1.5 sm:gap-2 justify-center">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCat(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer select-none ${
                  activeCat === cat.id
                    ? "bg-blue-50 text-blue-600 border border-blue-200/50 font-bold"
                    : "bg-white border border-slate-100 hover:bg-slate-50 text-slate-550"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Accordion list */}
        <div className="space-y-4" id="faq-accordions-container">
          {filteredFaqs.length === 0 ? (
            <div className="p-12 text-center rounded-3xl border border-dashed border-slate-200 bg-slate-50/30 space-y-3">
              <FilterX className="w-8 h-8 text-slate-300 mx-auto" />
              <p className="text-sm font-semibold text-slate-600">Pertanyaan tidak ditemukan</p>
              <p className="text-xs text-slate-400">Silakan ganti kata kunci pencarian Anda atau reset filter kategori.</p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setActiveCat("all");
                }}
                className="px-4 py-2 mt-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-medium text-slate-700 transition"
              >
                Reset Pencarian
              </button>
            </div>
          ) : (
            filteredFaqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`rounded-2xl border transition-all duration-300 ${
                    isOpen
                      ? "border-blue-500/20 bg-blue-50/5 shadow-md shadow-blue-500/[0.01]"
                      : "border-slate-150/70 hover:border-slate-250 bg-white"
                  }`}
                >
                  {/* Trigger Header */}
                  <button
                    onClick={() => toggleAccordion(faq.id)}
                    className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 cursor-pointer select-none"
                    aria-expanded={isOpen}
                    id={`btn-faq-trigger-${faq.id}`}
                  >
                    <div className="flex items-center gap-3.5 pr-2">
                      <HelpCircle className={`w-5 h-5 shrink-0 transition-colors ${
                        isOpen ? "text-blue-600" : "text-slate-400"
                      }`} />
                      <span className="font-display font-bold text-slate-800 text-sm sm:text-base leading-snug">
                        {faq.question}
                      </span>
                    </div>
                    {/* Circle icon chevron */}
                    <div className={`p-1.5 rounded-full border border-slate-100 bg-slate-50 text-slate-500 transition-transform duration-300 ${
                      isOpen ? "rotate-180 bg-blue-50 text-blue-600 border-blue-100" : ""
                    }`}>
                      <ChevronDown className="w-4 h-4 shrink-0" />
                    </div>
                  </button>

                  {/* Accordion panel Content */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 sm:px-6 pb-6 pt-0 text-slate-500 text-xs sm:text-sm font-sans leading-relaxed border-t border-slate-50/60 mt-0">
                          <p className="whitespace-pre-line mt-4">
                            {faq.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })
          )}
        </div>

      </div>
    </section>
  );
}
