import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Link } from "react-router-dom";

function ServiceIntro() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px 0px" });

  const summaryItems = [
    { label: "Cloud Ecosystems", desc: "Strategy, assessment, and migration runtimes." },
    { label: "Intelligence & Data", desc: "Custom AI automation and analytics structures." },
    { label: "Secure Operations", desc: "Next-gen enterprise engineering and modern DevOps." }
  ];

  return (
    <section ref={ref} className="bg-white py-24 w-full border-t border-slate-100 font-sans selection:bg-[#0D75D6]/20 selection:text-[#0352AE]">
      <div className="max-w-7xl mx-auto px-6 sm:px-14 lg:px-20">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Typographic Anchors & CTA */}
          <div className="lg:col-span-5 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="space-y-2"
            >
              <h2 className="text-4xl md:text-5xl font-black text-[#0352AE] uppercase tracking-tight leading-none">
                Engineered for <br />Digital Scale
              </h2>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="text-slate-500 text-sm md:text-base leading-relaxed max-w-md"
            >
              We bypass traditional, rigid infrastructure configurations to deploy fluid, automated architectures. From multi-cloud migration frameworks to advanced business intelligence engines, we pilot your transformation seamlessly.
            </motion.p>

            {/* Custom Modern Navigation Button */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="pt-4"
            >
              <Link
                to="/services"
                className="inline-flex items-center gap-4 text-sm font-black text-slate-900 hover:text-[#0352AE] uppercase tracking-wider group focus:outline-none"
              >
                <span>Explore All Services</span>
                <span className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-[#0D75D6]/10 group-hover:translate-x-1.5 transition-all duration-300">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="stroke-slate-900 group-hover:stroke-[#0352AE] transition-colors">
                    <path d="M3 8h10M9 4l4 4-4 4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
              </Link>
            </motion.div>
          </div>

          {/* Right Column: Asymmetric Structural List (No Cards) */}
          <div className="lg:col-span-7 space-y-8 lg:pt-4">
            {summaryItems.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                className="flex items-start gap-6 border-b border-slate-100 pb-6 last:border-0 group"
              >
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-slate-800 tracking-tight uppercase transition-colors group-hover:text-[#0352AE]">
                    {item.label}
                  </h3>
                  <p className="text-sm text-slate-400 leading-normal">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}

export default ServiceIntro;