import { useState, useEffect, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Plus, Minus, Send, ShoppingBag, User, MapPin, Truck, HelpCircle } from "lucide-react";
import { Product } from "../types";

interface WhatsAppCheckoutModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  allProducts: Product[];
}

export default function WhatsAppCheckoutModal({
  product,
  isOpen,
  onClose,
  allProducts,
}: WhatsAppCheckoutModalProps) {
  const [orderItems, setOrderItems] = useState<{ [key: string]: number }>({});
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [shipping, setShipping] = useState("instant");
  const [phone, setPhone] = useState("");

  // Initialize order item when modal opens with a single product selected
  useEffect(() => {
    if (isOpen) {
      if (product) {
        setOrderItems({ [product.id]: 1 });
      } else {
        // If opened as general shopping cart, leave empty or populate default
        setOrderItems({});
      }
    }
  }, [isOpen, product]);

  const updateQuantity = (id: string, delta: number) => {
    setOrderItems((prev) => {
      const current = prev[id] || 0;
      const next = current + delta;
      if (next <= 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: next };
    });
  };

  const getSubtotal = () => {
    return Object.entries(orderItems).reduce((sum: number, [id, qty]): number => {
      const prod = allProducts.find((p) => p.id === id);
      return sum + (prod ? prod.price * (qty as number) : 0);
    }, 0);
  };

  const activeItemsCount = (Object.values(orderItems) as number[]).reduce((sum: number, v: number): number => sum + v, 0);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (activeItemsCount === 0) return;

    // Formatting string for WhatsApp API
    let itemsText = "";
    let grandTotal = 0;

    Object.entries(orderItems).forEach(([id, qty]) => {
      const p = allProducts.find((item) => item.id === id);
      if (p) {
        const qtyNum = qty as number;
        const itemSub = p.price * qtyNum;
        grandTotal += itemSub;
        itemsText += `• *${p.name}* (${p.packSize})\n   _${qtyNum} x Rp ${p.price.toLocaleString("id-ID")}_ → *Rp ${itemSub.toLocaleString("id-ID")}*\n`;
      }
    });

    const shippingText =
      shipping === "instant"
        ? "GoSend / Grab Instant-Kilat"
        : shipping === "sameday"
        ? "Grab / GoSend Same-Day"
        : "Paxel Insulated Cold-Chain (Luar Kota)";

    const message = `Halo DapurNusantara! 🥟🍢\nSaya ingin memesan frozen food premium untuk sajian keluarga:\n\n*DAFTAR BELANJA:*\n${itemsText}\n*TOTAL BELANJA:* _Rp ${grandTotal.toLocaleString("id-ID")}_\n\n*DATA PEMESAN:*\n• *Nama:* ${name || "-"}\n• *No. WhatsApp:* ${phone || "-"}\n• *Metode Pengiriman:* ${shippingText}\n• *Alamat Lengkap Mandiri:*\n${address || "-"}\n\nMohon segera dihitung estimasi ongkos kirim flat terbaik dan metode pembayaran QRIS/Transfer ya Min. Terima kasih banyak! ✨`;

    // Official Business WhatsApp number
    const waNumber = "6281234567890"; // Indonesian business number format
    const waUrl = `https://api.whatsapp.com/send?phone=${waNumber}&text=${encodeURIComponent(message)}`;

    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
            id="modal-backdrop"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl border border-slate-100 flex flex-col max-h-[90vh]"
            id="checkout-modal"
          >
            {/* Header */}
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-full bg-blue-50 text-blue-600">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-lg text-slate-900">
                    Keranjang Pemesanan
                  </h3>
                  <p className="text-xs text-slate-500">
                    Isi detail pesanan Anda & hubungi admin WhatsApp
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
                id="btn-close-modal"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Product Selection List */}
              <div className="space-y-3">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">
                  Daftar Belanja Anda
                </label>

                {activeItemsCount === 0 ? (
                  <div className="p-8 border border-dashed border-slate-200 rounded-2xl text-center space-y-3">
                    <p className="text-sm text-slate-400">Keranjang belanja kosong. Silakan tambah menu favorit Anda.</p>
                    <div className="flex flex-wrap justify-center gap-2">
                      {allProducts.slice(0, 3).map((p) => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => updateQuantity(p.id, 1)}
                          className="px-3 py-1.5 rounded-full bg-slate-100 hover:bg-blue-50 hover:text-blue-600 text-xs text-slate-600 transition-all font-medium cursor-pointer"
                        >
                          + {p.name}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                    {Object.entries(orderItems).map(([id, qty]) => {
                      const item = allProducts.find((p) => p.id === id);
                      if (!item) return null;
                      return (
                        <motion.div
                          layout
                          key={id}
                          className="flex items-center justify-between p-3.5 rounded-2xl border border-slate-100 bg-slate-50/30 hover:border-slate-200 transition-all"
                        >
                          <div className="flex items-center gap-3">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-12 h-12 rounded-xl object-cover border border-slate-100"
                              referrerPolicy="no-referrer"
                            />
                            <div>
                              <h4 className="font-semibold text-slate-800 text-sm leading-tight">
                                {item.name}
                              </h4>
                              <p className="text-xs text-slate-400 mt-0.5">
                                {item.packSize} • Rp {item.price.toLocaleString("id-ID")}
                              </p>
                            </div>
                          </div>
                          
                          {/* Stepper counter */}
                          <div className="flex items-center gap-2.5">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, -1)}
                              className="p-1 rounded-lg bg-white border border-slate-200 text-slate-500 hover:bg-slate-100 transition-colors disabled:opacity-50 cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="font-mono text-sm font-semibold w-6 text-center text-slate-800">
                              {qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, 1)}
                              className="p-1 rounded-lg bg-white border border-slate-200 text-slate-500 hover:bg-slate-100 transition-colors cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                )}

                {/* Subtotal Display */}
                {activeItemsCount > 0 && (
                  <div className="flex justify-between items-center p-4 bg-blue-50/50 rounded-2xl border border-blue-100/30">
                    <span className="text-slate-600 text-xs font-semibold uppercase tracking-wider block">
                      Subtotal Belanja ({activeItemsCount} Item)
                    </span>
                    <span className="font-display font-bold text-lg text-blue-600">
                      Rp {getSubtotal().toLocaleString("id-ID")}
                    </span>
                  </div>
                )}
              </div>

              {/* Customer Info Form */}
              <div className="space-y-4 pt-1">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">
                  Data Penerima & Pengiriman
                </label>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Name field */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-slate-700 flex items-center gap-2">
                      <User className="w-3.5 h-3.5 text-slate-400" /> Nama Lengkap
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Masukkan nama Anda"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all bg-slate-50/20"
                    />
                  </div>

                  {/* Phone field */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-slate-700 flex items-center gap-2">
                      <span className="text-slate-400 font-bold text-[10px] bg-slate-100 px-1 rounded">WA</span> No. WhatsApp Actif
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="Contoh: 081234567xxx"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all bg-slate-50/20"
                    />
                  </div>
                </div>

                {/* Shipping Method */}
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-slate-700 flex items-center gap-2">
                    <Truck className="w-3.5 h-3.5 text-slate-400" /> Metode Pengiriman
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[
                      { id: "instant", label: "Instant Delivery", desc: "GoSend / Grab Kila" },
                      { id: "sameday", label: "Same-Day", desc: "Tiba sore / hemat" },
                      { id: "paxel", label: "Paxel Coldbox", desc: "Logistik Luar Kota" },
                    ].map((opt) => (
                      <label
                        key={opt.id}
                        className={`p-3 rounded-xl border-2 cursor-pointer flex flex-col justify-between transition-all select-none ${
                          shipping === opt.id
                            ? "border-blue-500 bg-blue-50/30"
                            : "border-slate-100 hover:border-slate-200"
                        }`}
                      >
                        <input
                          type="radio"
                          name="shipping"
                          value={opt.id}
                          checked={shipping === opt.id}
                          onChange={() => setShipping(opt.id)}
                          className="sr-only"
                        />
                        <span className="text-xs font-semibold text-slate-800">{opt.label}</span>
                        <span className="text-[10px] text-slate-400 mt-1">{opt.desc}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Full Address */}
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-slate-700 flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" /> Alamat Lengkap Penerima
                  </label>
                  <textarea
                    required
                    rows={2}
                    placeholder="Tulis alamat jalan, nomor rumah, RT/RW, kelurahan, kecamatan, kota, dan patokan letak kurir."
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all bg-slate-50/20 resize-none"
                  />
                </div>
              </div>

              {/* Notice */}
              <div className="p-3.5 bg-amber-50 rounded-2xl border border-amber-100/40 flex items-start gap-2.5 text-amber-800 text-xs">
                <HelpCircle className="w-4 h-4 shrink-0 text-amber-600 mt-0.5" />
                <div>
                  <p className="font-semibold">Informasi Pengemasan Beku:</p>
                  <p className="text-[11px] text-amber-700 mt-0.5">
                    Demi menjaga keawetan cita rasa, semua kurir kami lengkapi dengan pelindung foil termal khusus GRATIS. Pemesanan setelah jam 14:00 berpotensi dikirim keesokan paginya guna memastikan kesegaran gizi.
                  </p>
                </div>
              </div>

              {/* Submit button inside form */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={activeItemsCount === 0}
                  className="w-full py-4 px-6 rounded-2xl bg-emerald-500 text-white font-semibold text-sm hover:bg-emerald-600 active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 disabled:grayscale disabled:opacity-50 cursor-pointer"
                  id="btn-send-whatsapp"
                >
                  <Send className="w-4 h-4" />
                  Kirim Pesanan ke WhatsApp Admin • Rp {getSubtotal().toLocaleString("id-ID")}
                </button>
                <p className="text-[10px] text-slate-400 text-center mt-2.5">
                  Dengan mengklik tombol, Anda setuju dialihkan langsung ke chat WhatsApp resmi DapurNusantara.
                </p>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
