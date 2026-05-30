/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import ProductCatalog from "./components/ProductCatalog";
import AboutUs from "./components/AboutUs";
import WhyChooseUs from "./components/WhyChooseUs";
import Testimonials from "./components/Testimonials";
import OrderProcess from "./components/OrderProcess";
import Gallery from "./components/Gallery";
import FAQ from "./components/FAQ";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import WhatsAppCheckoutModal from "./components/WhatsAppCheckoutModal";
import { PRODUCTS } from "./data";
import { Product } from "./types";
import { MessageCircle, X, Send } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showSupportWidget, setShowSupportWidget] = useState(false);

  // Opens cart for a specific product
  const handleOrderProduct = (product: Product) => {
    setSelectedProduct(product);
    setIsCartOpen(true);
  };

  // Opens cart as a general shopping bag (blank selection)
  const handleOpenCartGeneral = () => {
    setSelectedProduct(null);
    setIsCartOpen(true);
  };

  // Scrolls smoothly to product catalog
  const handleViewProducts = () => {
    const el = document.getElementById("produk");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSupportChat = () => {
    const msg = "Halo DapurNusantara! I ingin berkonsultasi seputar pemesanan paket catering / custom frozen food untuk acara arisan/kumpul keluarga.";
    window.open(`https://api.whatsapp.com/send?phone=6281234567890&text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="min-h-screen bg-white relative">
      {/* 1. Navbar Navigation Header */}
      <Navbar onOpenCart={handleOpenCartGeneral} cartCount={selectedProduct ? 1 : 0} />

      {/* 2. Structured Sections Stack */}
      <main className="relative">
        <Hero onOpenCart={handleOpenCartGeneral} onViewProducts={handleViewProducts} />
        <Features />
        <ProductCatalog onOrderProduct={handleOrderProduct} />
        <AboutUs />
        <WhyChooseUs />
        <Testimonials />
        <OrderProcess />
        <Gallery />
        <FAQ />
        <CTA onOpenCart={handleOpenCartGeneral} />
      </main>

      {/* 3. Comprehensive Brand Footer */}
      <Footer />

      {/* 4. Full Functional Checkout Modal */}
      <WhatsAppCheckoutModal
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        product={selectedProduct}
        allProducts={PRODUCTS}
      />

      {/* 5. Custom Floating Support Widget (WhatsApp Floating Bubble) */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 pointer-events-none" id="support-widget-panel">
        <AnimatePresence>
          {showSupportWidget && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 10 }}
              className="p-5 rounded-2.5xl bg-white shadow-2xl border border-slate-100 flex flex-col gap-3 max-w-xs relative pointer-events-auto"
              id="support-bubble-box"
            >
              <button
                onClick={() => setShowSupportWidget(false)}
                className="absolute top-2.5 right-2.5 p-1 rounded-full text-slate-400 hover:text-slate-650 hover:bg-slate-50 transition cursor-pointer"
                id="btn-close-support-widget"
              >
                <X className="w-4 h-4" />
              </button>
              
              <div className="flex items-center gap-2.5">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-600 block">
                  Admin DapurNusantara
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                Sore, Kak! Tanya-tanya seputar varian menu makanan atau pengiriman kilat? Silakan ngobrol langsung bersama kami ya!
              </p>
              <button
                onClick={handleSupportChat}
                className="w-full py-2.5 px-4 rounded-xl bg-emerald-500 text-white font-semibold text-xs tracking-wide hover:bg-emerald-600 transition-colors flex items-center justify-center gap-2 shadow-md shadow-emerald-500/10 cursor-pointer"
                id="btn-chat-support"
              >
                <Send className="w-3.5 h-3.5" />
                Hubungi Admin Sekarang
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Pulsing trigger bubble button */}
        <button
          onClick={() => setShowSupportWidget(!showSupportWidget)}
          className="p-4 rounded-full bg-emerald-500 text-white hover:bg-emerald-600 transition-all pointer-events-auto shadow-xl shadow-emerald-500/20 active:scale-95 flex items-center justify-center animate-bounce-slow cursor-pointer"
          id="btn-trigger-support-bubble"
          title="Butuh Bantuan?"
        >
          <MessageCircle className="w-6 h-6 fill-current" />
        </button>
      </div>
    </div>
  );
}
