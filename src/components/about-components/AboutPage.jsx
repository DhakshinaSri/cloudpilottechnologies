import React from 'react';
import { motion } from 'framer-motion';

export default function About() {
  const coreValues = [
    {
      title: "Innovation",
      desc: "We embrace creativity and continuously adopt emerging technologies to deliver forward-thinking solutions that address evolving business needs."
    },
    {
      title: "Customer Commitment",
      desc: "Our clients' success is the foundation of our success. We prioritize understanding their goals and delivering solutions that create measurable value."
    },
    {
      title: "Integrity",
      desc: "We build relationships through honesty, transparency, accountability, and ethical business practices."
    },
    {
      title: "Excellence",
      desc: "We are committed to maintaining the highest standards of quality, reliability, and professionalism in every project we undertake."
    },
    {
      title: "Collaboration",
      desc: "We believe exceptional outcomes are achieved through teamwork, open communication, and strong partnerships."
    },
    {
      title: "Continuous Improvement",
      desc: "Learning, innovation, and continuous enhancement enable us to stay ahead in an ever-changing technology landscape."
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.215, 0.610, 0.355, 1.000] }
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-white text-slate-900 font-sans overflow-x-hidden selection:bg-[#0D75D6]/20 selection:text-[#0352AE] py-16 md:py-24">
      
      {/* SECTION 1: CORE BRAND FOUNDATION */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
        className="relative z-10 max-w-7xl mx-auto px-6 mb-20 md:mb-32 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
      >
        <div className="lg:col-span-7 space-y-8">
          
          <motion.h1 variants={itemVariants} className="text-4xl md:text-6xl font-black tracking-tight text-transparent bg-clip-text bg-linear-to-r from-[#0352AE] via-[#0D75D6] to-[#0352AE] leading-tight">
            Your Trusted Partner for Cloud and Digital Transformation
          </motion.h1>
          
          <motion.p variants={itemVariants} className="text-base md:text-lg text-slate-600 leading-relaxed border-l-2 border-[#0D75D6] pl-4">
            Cloud Pilot Technologies was established with a clear vision—to simplify technology adoption and help organizations unlock the full potential of cloud computing and digital innovation. We believe that technology should empower businesses, streamline operations, and create new opportunities for growth rather than add complexity.
          </motion.p>

          <motion.p variants={itemVariants} className="text-base text-slate-600 leading-relaxed">
            Our name reflects our commitment to guiding businesses through the rapidly evolving digital landscape. Like an experienced pilot navigating every journey with confidence and precision, Cloud Pilot Technologies helps organizations adopt modern technologies safely, efficiently, and strategically.
          </motion.p>
        </div>

        <motion.div variants={itemVariants} className="lg:col-span-5 relative mt-8 lg:mt-0">
          <div className="absolute -inset-1 bg-linear-to-r from-[#0D75D6] to-[#0352AE] rounded-2xl blur opacity-10"></div>
          <div className="relative p-8 bg-white/60 backdrop-blur-md rounded-xl border border-slate-100 shadow-xl space-y-6">
            <p className="text-sm md:text-base text-slate-600 leading-relaxed">
              We specialize in delivering comprehensive technology services that include cloud infrastructure, enterprise application development, cybersecurity, artificial intelligence, automation, business intelligence, and IT consulting. Every solution we deliver is carefully designed to address business objectives while maintaining the highest standards of quality, security, and performance.
            </p>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed">
              Our team consists of experienced consultants, cloud architects, software engineers, cybersecurity professionals, project managers, and technology specialists who work collaboratively to deliver solutions that create measurable business value.
            </p>
            <div className="pt-4 border-t border-slate-100">
              <p className="text-sm md:text-base text-slate-700 font-medium italic">
                At Cloud Pilot Technologies, we build long-term relationships based on trust, transparency, innovation, and exceptional customer service. We are committed to supporting our clients throughout their digital journey, providing continuous guidance, technical expertise, and proactive support that enables sustainable business success.
              </p>
            </div>
          </div>
        </motion.div>
      </motion.section>

      {/* SECTION 2: MISSION & VISION STRATEGIC GRID */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
        className="relative z-10 max-w-7xl mx-auto px-6 mb-20 md:mb-32 grid grid-cols-1 lg:grid-cols-2 gap-8"
      >
        {/* MISSION BENTO STRIP */}
        <motion.div 
          variants={itemVariants}
          whileHover={{ y: -4 }}
          className="p-8 md:p-10 rounded-3xl border border-slate-100 bg-linear-to-br from-slate-50/50 to-white shadow-sm flex flex-col justify-between space-y-6 transition-all duration-300 hover:shadow-md hover:border-[#0D75D6]/20"
        >
          <div>
            <h2 className="text-2xl md:text-4xl font-black text-[#0352AE] mt-2 mb-6">OUR MISSION</h2>
            <p className="text-base md:text-lg text-slate-600 leading-relaxed mb-4 font-medium">
              Our mission is to empower organizations with innovative cloud technologies and digital solutions that simplify business operations, improve productivity, strengthen security, and accelerate sustainable growth.
            </p>
            <p className="text-base md:text-lg text-slate-600 leading-relaxed">
              We are committed to understanding each client's unique challenges and delivering customized solutions that combine advanced technology with practical business insight. Through continuous innovation, professional excellence, and customer-focused service, we strive to help businesses confidently navigate digital transformation while maximizing the value of their technology investments.
            </p>
          </div>
          <div className="pt-6 border-t border-slate-200/60">
            <p className="text-base text-slate-500 italic">
              Our mission extends beyond implementing technology. We aim to become a trusted strategic partner by delivering reliable support, continuous optimization, and future-ready solutions that enable organizations to remain competitive in a rapidly changing digital economy.
            </p>
          </div>
        </motion.div>

        {/* VISION BENTO STRIP */}
        <motion.div 
          variants={itemVariants}
          whileHover={{ y: -4 }}
          className="p-8 md:p-10 rounded-3xl border border-slate-100 bg-linear-to-tr from-slate-50/50 to-white shadow-sm flex flex-col justify-between space-y-6 transition-all duration-300 hover:shadow-md hover:border-[#0352AE]/20"
        >
          <div>
            <h2 className="text-2xl md:text-4xl font-black text-[#0352AE] mt-2 mb-6">OUR VISION</h2>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed mb-4 font-medium">
              Our vision is to become one of the most trusted global providers of cloud and digital transformation solutions, recognized for innovation, technical excellence, customer satisfaction, and long-term business partnerships.
            </p>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed">
              We envision a future where organizations of every size can seamlessly leverage cloud technologies, artificial intelligence, automation, and intelligent digital platforms to improve operational efficiency, foster innovation, and create exceptional customer experiences.
            </p>
          </div>
          <div className="pt-6 border-t border-slate-200/60">
            <p className="text-base text-slate-500 font-medium">
              Through continuous learning, technological advancement, and a commitment to quality, Cloud Pilot Technologies aims to contribute to building a smarter, more connected, and digitally empowered world.
            </p>
          </div>
        </motion.div>
      </motion.section>

      {/* SECTION 3: CORE VALUES DENSE HORIZONTAL BENTO GRID */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
        className="relative z-10 max-w-7xl mx-auto px-6"
      >
        <motion.div variants={itemVariants} className="mb-12 pb-6 border-b border-slate-100">
          <h3 className="text-3xl md:text-5xl font-black text-[#0352AE] mt-1">OUR CORE VALUES</h3>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
          {coreValues.map((value, index) => {
            // Distribute dynamic wide/compact grid sizing to keep layouts balanced horizontally without vertical dead space
            const sizeClass = (index === 0 || index === 3 || index === 4) ? "lg:col-span-3" : "lg:col-span-3";
            
            return (
              <motion.div 
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.015, y: -2 }}
                className={`group relative border border-slate-100 p-6 rounded-2xl bg-white shadow-sm transition-all duration-300 hover:shadow-md hover:border-[#0D75D6]/30 flex flex-col justify-between min-h-[160px] ${sizeClass}`}
              >

                <div className="space-y-2">
                  <h4 className="text-lg font-bold text-slate-800 group-hover:text-[#0352AE] transition-colors tracking-tight">
                    {value.title}
                  </h4>
                  <p className="text-base md:text-base text-slate-500 leading-relaxed">
                    {value.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.section>
    </div>
  );
}