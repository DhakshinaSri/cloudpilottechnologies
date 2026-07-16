import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

export default function Home() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles = [];
    const particleCount = 40;

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.radius = Math.random() * 2 + 1;
        this.vx = (Math.random() - 0.5) * 0.3;
        this.vy = (Math.random() - 0.5) * 0.3;
        this.z = Math.random() * 2;
      }
      update() {
        this.x += this.vx * (this.z + 0.5);
        this.y += this.vy * (this.z + 0.5);
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius * this.z, 0, Math.PI * 2);
        ctx.fillStyle = this.z > 1.2 ? '#0D75D6' : '#0352AE';
        ctx.globalAlpha = 0.06;
        ctx.fill();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.strokeStyle = 'rgba(13, 117, 214, 0.015)';
      ctx.lineWidth = 1;
      const gridSize = 100;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
      particles.forEach((p) => {
        p.update();
        p.draw();
      });
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const expertiseList = [
    "Cloud Consulting & Migration",
    "Enterprise Software Development",
    "Mobile & Web Applications",
    "Artificial Intelligence",
    "Data Analytics & Business Intelligence",
    "Cybersecurity Solutions",
    "DevOps & Infrastructure Automation",
    "IT Infrastructure Management",
    "Digital Transformation Consulting",
    "Managed IT Services"
  ];

  const bentoSpans = [
    "lg:col-span-3",
    "lg:col-span-3",
    "lg:col-span-2",
    "lg:col-span-2",
    "lg:col-span-4",
    "lg:col-span-2",
    "lg:col-span-4",
    "lg:col-span-3",
    "lg:col-span-3",
    "lg:col-span-2"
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
    <div className="relative min-h-screen w-full bg-white text-slate-900 font-sans overflow-x-hidden selection:bg-[#0D75D6]/20 selection:text-[#0352AE]">
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-0" />

      {/* SECTION 1: HERO & STATEMENT */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
        className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-16 md:pt-32 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
      >
        <div className="lg:col-span-7 space-y-8">
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1 text-xs font-semibold tracking-wider text-[#0352AE] uppercase bg-[#0D75D6]/5 rounded-full border border-[#0D75D6]/10">
            Next-Gen Technology Partner
          </motion.div>
          
          <motion.h1 variants={itemVariants} className="text-4xl md:text-6xl font-black tracking-tight text-transparent bg-clip-text bg-linear-to-r from-[#0352AE] via-[#0D75D6] to-[#0352AE] leading-tight">
            Navigating Your Business to the Future of Cloud Innovation
          </motion.h1>
          
          <motion.h2 variants={itemVariants} className="text-xl md:text-2xl font-semibold text-[#0352AE] tracking-wide">
            Guiding Businesses Toward a Smarter Digital Future
          </motion.h2>
          
          <motion.p variants={itemVariants} className="text-base md:text-lg text-slate-600 leading-relaxed max-w-2xl border-l-2 border-[#0D75D6] pl-4">
            Cloud Pilot Technologies is a next-generation technology company delivering innovative cloud solutions, enterprise software, digital transformation services, cybersecurity, data analytics, artificial intelligence, and IT consulting. We help organizations modernize their technology infrastructure, improve operational efficiency, and accelerate business growth through reliable, scalable, and secure digital solutions.
          </motion.p>
        </div>

        <motion.div variants={itemVariants} className="lg:col-span-5 relative mt-8 lg:mt-0">
          <div className="absolute -inset-1 bg-linear-to-r from-[#0D75D6] to-[#0352AE] rounded-2xl blur opacity-10"></div>
          <div className="relative p-8 bg-white/60 backdrop-blur-md rounded-xl border border-slate-100 shadow-xl space-y-6">
            <p className="text-sm md:text-base text-slate-600 leading-relaxed">
              In today's competitive business environment, organizations require technology that is flexible, intelligent, and capable of adapting to changing market demands. Cloud Pilot Technologies serves as a trusted technology partner, helping businesses navigate every stage of their digital transformation journey—from strategic planning and cloud migration to application modernization, automation, and ongoing technology management.
            </p>
            <div className="pt-4 border-t border-slate-100">
              <p className="text-sm md:text-base text-slate-700 font-medium italic">
                Our experienced team combines technical expertise with business understanding to develop customized solutions that align with organizational goals, ensuring long-term success and sustainable growth.
              </p>
            </div>
          </div>
        </motion.div>
      </motion.section>

      {/* SECTION 2: COMPACT BENTO GRID */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
        className="relative z-10 max-w-7xl mx-auto px-6 py-16 md:py-24"
      >
        <motion.div variants={itemVariants} className="mb-12 pb-6 border-b border-slate-100">
          <h3 className="text-3xl md:text-5xl font-black text-[#0352AE] mt-1">Our Expertise</h3>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-8 gap-4">
          {expertiseList.map((item, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.015, y: -2 }}
              className={`group relative border border-slate-100 p-6 rounded-2xl bg-white shadow-sm transition-all duration-300 hover:shadow-md hover:border-[#0D75D6]/30 flex flex-col justify-between min-h-27.5 ${bentoSpans[index]}`}
            >
              <div>
                <h4 className="text-base md:text-lg font-bold text-slate-800 group-hover:text-[#0352AE] transition-colors tracking-tight leading-snug">
                  {item}
                </h4>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>
    </div>
  );
}