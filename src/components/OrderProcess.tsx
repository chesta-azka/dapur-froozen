import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ShoppingBag, PhoneCall, HelpCircle, ArrowRightCircle, CheckCircle2 } from "lucide-react";
import { ORDER_STEPS } from "../data";

export default function OrderProcess() {
  const [activeStep, setActiveStep] = useState<number>(1);

  const stepIcons = [
    ShoppingBag,
    PhoneCall,
    HelpCircle, // maps to recap/confirm
    ArrowRightCircle, // maps to shipping
    CheckCircle2, // maps to done serve
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden" id="proses-order">
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-50/15 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600 block">
            Alur Belanja Praktis
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 leading-tight">
            5 Langkah Mudah Sajikan Kehangatan di Rumah
          </h2>
          <p className="text-slate-500 text-sm sm:text-base max-w-2xl mx-auto">
            Kami merancang alur pemesanan sesederhana mungkin agar menghemat waktu dapur Anda yang padat.
          </p>
          <div className="w-12 h-1 bg-blue-600 rounded-full mx-auto" />
        </div>

        {/* Roadmap Display - Connected Dots */}
        <div className="relative mb-16 hidden lg:block" id="roadmap-container">
          {/* Connection Line */}
          <div className="absolute top-1/2 left-4 right-4 h-1 bg-slate-100 -translate-y-1/2 -z-10 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${((activeStep - 1) / 4) * 100}%` }}
              viewport={{ once: true }}
              className="h-full bg-gradient-to-r from-blue-600 to-emerald-500 transition-all duration-500"
            />
          </div>

          {/* Stepper Buttons Row */}
          <div className="flex justify-between items-center relative z-10">
            {ORDER_STEPS.map((step, idx) => {
              const IconComp = stepIcons[idx] || ShoppingBag;
              const isPassed = step.id < activeStep;
              const isActive = step.id === activeStep;

              return (
                <button
                  key={step.id}
                  onClick={() => setActiveStep(step.id)}
                  className="flex flex-col items-center group cursor-pointer"
                  aria-label={`Go to step ${step.id}: ${step.title}`}
                >
                  {/* Outer circle layout */}
                  <div
                    className={`w-14 h-14 rounded-full border-4 flex items-center justify-center transition-all duration-300 relative ${
                      isActive
                        ? "bg-blue-600 text-white border-blue-500 shadow-xl shadow-blue-500/20 scale-110"
                        : isPassed
                        ? "bg-emerald-500 text-white border-emerald-400"
                        : "bg-white text-slate-400 border-slate-100 hover:border-slate-200"
                    }`}
                  >
                    <IconComp className="w-5 h-5 stroke-[2.2]" />
                    
                    {/* Badge Number indicator */}
                    <span className="absolute -top-1 -right-1 bg-slate-900 text-white font-mono font-bold text-[9px] px-1.5 py-0.5 rounded-full">
                      {step.id}
                    </span>
                  </div>

                  {/* Title Label */}
                  <span
                    className={`text-xs font-bold font-display mt-4 transition-colors ${
                      isActive
                        ? "text-blue-600"
                        : isPassed
                        ? "text-emerald-600"
                        : "text-slate-500 group-hover:text-slate-800"
                    }`}
                  >
                    {step.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Detailed Stage Content (Smooth transition with Framer Motion) */}
        <div className="max-w-4xl mx-auto hidden lg:block">
          <AnimatePresence mode="wait">
            {ORDER_STEPS.map(
              (step) =>
                step.id === activeStep && (
                  <motion.div
                    key={step.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3 }}
                    className="p-8 rounded-[32px] border border-slate-100 bg-slate-50/40 grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
                  >
                    <div className="md:col-span-8 space-y-4">
                      <span className="px-3.5 py-1.5 rounded-full bg-blue-50 text-blue-600 font-extrabold text-[10px] uppercase tracking-widest border border-blue-100/35">
                        {step.badge}
                      </span>
                      <h3 className="font-display font-extrabold text-2xl text-slate-900 leading-snug">
                        Langkah {step.id}: {step.title}
                      </h3>
                      <p className="text-slate-500 text-sm leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                    
                    {/* Callout information box */}
                    <div className="md:col-span-4 p-5 rounded-2xl bg-white border border-slate-100 shadow-sm flex flex-col justify-between h-full">
                      <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Tips & Catatan:</span>
                      <p className="text-xs text-slate-600 mt-2 italic leading-relaxed">
                        &ldquo;{step.detail}&rdquo;
                      </p>
                    </div>
                  </motion.div>
                )
            )}
          </AnimatePresence>
        </div>

        {/* Mobile Accordion View (Beautifully styled list of steps) */}
        <div className="space-y-4 lg:hidden" id="mobile-order-process">
          {ORDER_STEPS.map((step, idx) => {
            const IconComp = stepIcons[idx] || ShoppingBag;
            return (
              <div
                key={step.id}
                className="p-6 rounded-3xl bg-white border border-slate-100 shadow-sm flex gap-4 items-start"
              >
                <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 border border-blue-100 flex items-center justify-center shrink-0 font-mono font-bold text-xs">
                  <IconComp className="w-4.5 h-4.5 stroke-[2.2]" />
                </div>
                <div className="space-y-1.5">
                  <span className="text-[9px] uppercase font-bold tracking-wider text-blue-500 block">
                    {step.badge}
                  </span>
                  <h3 className="font-display font-extrabold text-base text-slate-900">
                    {step.id}. {step.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {step.description}
                  </p>
                  <p className="text-[10px] text-slate-400 italic mt-2 pt-2 border-t border-slate-50 leading-relaxed">
                    Catatan: {step.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
