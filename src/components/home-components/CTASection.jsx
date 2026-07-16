import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Link } from "react-router-dom";

export default function CorporateCTA() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px 0px" });

  return (
    <section 
      ref={ref} 
      className="bg-[#0f2356] text-white py-28 w-full font-sans selection:bg-[#0D75D6]/20 selection:text-[#0D75D6] relative overflow-hidden"
    >
      {/* Subtle background technical grid line overlay */}
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none" 
        style={{
          backgroundImage: "linear-gradient(to right, rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "40px 40px"
        }}
        aria-hidden
      />

      <div className="max-w-7xl mx-auto px-6 sm:px-14 lg:px-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Premium Brutalist Typography */}
          <div className="lg:col-span-8 space-y-4">
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none"
            >
              Ready to architect <br />
              <span className="text-[#0D75D6]">your cloud destiny?</span>
            </motion.h2>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="text-slate-400 text-sm md:text-base max-w-xl leading-relaxed font-medium"
            >
              Connect with our solutions engineering group to deploy high-performance, automated structures tailored to your corporate operational models.
            </motion.p>
          </div>

          {/* Right Column: Clean Action Buttons Stack */}
          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-4 sm:items-center lg:items-stretch justify-end">
            
            {/* Action 1: Primary Contact Pipeline */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Link
                to="/contact"
                className="flex items-center justify-between px-6 py-4 bg-[#0D75D6] text-white font-black text-xs uppercase tracking-widest hover:bg-[#0352AE] transition-colors duration-300 group rounded-xs"
              >
                <span>Schedule a Consultation</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="stroke-white group-hover:translate-x-1 transition-transform">
                  <path d="M3 8h10M9 4l4 4-4 4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
            </motion.div>

            {/* Action 2: Secondary Capability Blueprint Links */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <Link
                to="/services"
                className="flex items-center justify-between px-6 py-4 border border-slate-700 text-white font-bold text-xs uppercase tracking-widest hover:border-white transition-colors duration-300 group rounded-xs"
              >
                <span>Explore Services</span>
              </Link>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}