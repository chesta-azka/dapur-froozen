import { useState, useEffect } from "react";
import { Menu, X, ShoppingBag, ChefHat, Star, Send } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface NavbarProps {
  onOpenCart: () => void;
  cartCount: number;
}

export default function Navbar({ onOpenCart, cartCount }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 15) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Beranda", href: "#hero" },
    { name: "Keunggulan", href: "#keunggulan" },
    { name: "Produk", href: "#produk" },
    { name: "Tentang Kami", href: "#tentang-kami" },
    { name: "Proses Order", href: "#proses-order" },
    { name: "FAQ", href: "#faq" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? "py-3 bg-white/85 backdrop-blur-md shadow-sm border-b border-slate-100"
            : "py-5 bg-transparent"
        }`}
        id="navbar"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#hero" className="flex items-center gap-3 group block">
              <div className="relative w-11 h-11 rounded-2xl bg-gradient-to-tr from-orange-500 to-amber-400 flex items-center justify-center text-white font-bold shadow-md shadow-orange-500/25 group-hover:scale-105 transition-all duration-300">
                <ChefHat className="w-5.5 h-5.5 text-white group-hover:rotate-6 transition-transform" />
                <span className="absolute -bottom-1 -right-1 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-emerald-500 text-[10px] font-extrabold text-white ring-2 ring-white" title="Premium Quality & Halal Certified">
                  ✓
                </span>
              </div>
              <div>
                <span className="font-display font-black text-xl tracking-tight text-slate-900 leading-none block">
                  Dapur<span className="text-orange-500">Nusantara</span>
                </span>
                <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-600 block mt-0.5 leading-none">
                  Premium Frozen Food
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="font-medium text-sm text-slate-600 hover:text-blue-600 transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-blue-600 hover:after:w-full after:transition-all"
                >
                  {link.name}
                </a>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-3">
              {/* WhatsApp Floating trigger */}
              <button
                onClick={onOpenCart}
                className="relative p-2 rounded-full hover:bg-slate-100 text-slate-700 transition-all cursor-pointer"
                id="btn-navbar-cart"
                aria-label="Open Shopping Cart"
              >
                <ShoppingBag className="w-5.5 h-5.5" />
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-0.5 -right-0.5 bg-blue-600 text-white font-mono text-[10px] font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center border-2 border-white"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </button>

              {/* Order Button */}
              <a
                href="#produk"
                className="hidden sm:flex items-center gap-2 px-5 py-2.5 rounded-full bg-blue-600 text-white font-semibold text-xs tracking-wide hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-600/15 active:scale-[0.98] transition-all block"
                id="btn-navbar-order"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                Daftar Menu
              </a>

              {/* Mobile Menu Icon */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-xl hover:bg-slate-100 text-slate-700 transition-colors cursor-pointer"
                id="btn-mobile-menu-toggle"
                aria-label="Toggle Mobile Menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer (Glassmorphism Slide Panel) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-30 lg:hidden">
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
              id="mobile-drawer-overlay"
            />

            {/* Menu Drawer Container */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", bounce: 0, duration: 0.4 }}
              className="absolute top-0 right-0 bottom-0 w-4/5 max-w-sm bg-white/95 backdrop-blur-md shadow-2xl p-6 flex flex-col justify-between border-l border-slate-100"
              id="mobile-drawer"
            >
              <div className="space-y-8 pt-16">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 block mb-2">
                    Navegasi Menu
                  </span>
                  <nav className="flex flex-col gap-4">
                    {navLinks.map((link) => (
                      <a
                        key={link.name}
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="font-display font-semibold text-lg text-slate-800 hover:text-blue-600 transition-colors py-1 block"
                      >
                        {link.name}
                      </a>
                    ))}
                  </nav>
                </div>

                <div className="border-t border-slate-100 pt-6 space-y-4">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 block mb-1">
                    Menu Favorit Hari Ini
                  </span>
                  <div className="flex items-center gap-3 bg-blue-50/50 p-3 rounded-2xl border border-blue-100/30">
                    <Star className="w-5 h-5 text-amber-500 fill-current shrink-0 animate-pulse" />
                    <div>
                      <p className="text-xs font-bold text-slate-800">Risoles Mayo Premium</p>
                      <p className="text-[10px] text-slate-500">Isi 10 pcs • Disc 15% off</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Callouts */}
              <div className="space-y-4 pb-4">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenCart();
                  }}
                  className="w-full py-3 px-5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-xs tracking-wider uppercase flex items-center justify-center gap-2 shadow-md shadow-emerald-500/10 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  Chat Admin WhatsApp
                </button>
                <div className="text-center">
                  <p className="text-[10px] text-slate-400">© 2026 DapurNusantara. Jakarta, Indonesia.</p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
