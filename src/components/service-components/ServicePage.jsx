import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Services() {
  const [activeTab, setActiveTab] = useState(0);

  const serviceBlocks = [
    {
      title: "Cloud Consulting & Strategy",
      desc: "Every successful digital transformation begins with a well-planned cloud strategy. We help organizations assess their current IT environment, define migration roadmaps, optimize cloud investments, and implement governance frameworks that align with business objectives.",
      subhead: "Our consulting services include:",
      items: ["Cloud Readiness Assessment", "Cloud Strategy Development", "Technology Roadmaps", "Cost Optimization", "Governance & Compliance", "Infrastructure Planning", "Cloud Security Consulting"]
    },
    {
      title: "Cloud Migration Services",
      desc: "Transitioning to the cloud requires careful planning and expert execution. Our migration specialists ensure a secure, efficient, and seamless migration process while minimizing operational disruption.",
      subhead: "Services include:",
      items: ["Application Migration", "Infrastructure Migration", "Database Migration", "Hybrid Cloud Deployment", "Multi-Cloud Integration", "Data Migration", "Migration Validation & Testing"]
    },
    {
      title: "Enterprise Software Development",
      desc: "We develop customized software solutions that automate business processes, improve productivity, and support organizational growth.",
      subhead: "Solutions include:",
      items: ["Enterprise Applications", "ERP Solutions", "CRM Platforms", "Workflow Automation", "SaaS Applications", "Business Process Management", "API Integration", "Legacy System Modernization"]
    },
    {
      title: "Mobile & Web Application Development",
      desc: "Our development team creates responsive, secure, and intuitive applications that provide outstanding digital experiences across devices.",
      subhead: "Our capabilities include:",
      items: ["Android Applications", "iOS Applications", "Cross-Platform Development", "Corporate Websites", "Business Portals", "Customer Self-Service Platforms", "E-Commerce Applications", "Progressive Web Applications"]
    },
    {
      title: "Artificial Intelligence & Automation",
      desc: "We leverage intelligent technologies to help organizations automate repetitive tasks, improve decision-making, and unlock valuable business insights.",
      subhead: "Our AI solutions include:",
      items: ["Machine Learning", "Intelligent Automation", "Predictive Analytics", "AI Chatbots", "Document Processing", "Recommendation Systems", "Computer Vision", "Natural Language Processing"]
    },
    {
      title: "Data Analytics & Business Intelligence",
      desc: "Data is a valuable business asset when transformed into actionable insights. We help organizations collect, manage, analyze, and visualize data for informed decision-making.",
      subhead: "Services include:",
      items: ["Data Warehousing", "Business Intelligence Dashboards", "Interactive Reporting", "Data Integration", "Performance Analytics", "Predictive Analytics", "Executive Dashboards"]
    },
    {
      title: "Cybersecurity Services",
      desc: "We protect business-critical information through comprehensive cybersecurity solutions designed to reduce risk and strengthen digital resilience.",
      subhead: "Services include:",
      items: ["Security Risk Assessment", "Vulnerability Assessment", "Penetration Testing", "Identity & Access Management", "Security Monitoring", "Endpoint Protection", "Compliance Consulting", "Security Awareness Training"]
    },
    {
      title: "DevOps & Managed IT Services",
      desc: "Our DevOps and managed services improve operational efficiency through automation, monitoring, and proactive infrastructure management.",
      subhead: "Services include:",
      items: ["CI/CD Pipeline Implementation", "Infrastructure Automation", "Container Management", "System Monitoring", "Backup & Disaster Recovery", "Performance Optimization", "Technical Support", "Managed Cloud Operations"]
    }
  ];

  const industries = [
    "Healthcare", "Banking & Financial Services", "Manufacturing", "Retail & E-Commerce", 
    "Education", "Government", "Logistics & Supply Chain", "Hospitality", 
    "Telecommunications", "Energy & Utilities", "Real Estate", "Insurance", 
    "Information Technology", "Professional Services", "Startups"
  ];

  const valueProps = [
    { title: "Cloud Expertise", desc: "Our experienced cloud professionals deliver practical, secure, and scalable cloud solutions tailored to your business." },
    { title: "Customized Solutions", desc: "Every business has unique requirements. We develop solutions that align with your operational goals and growth strategy." },
    { title: "Security-Driven Approach", desc: "Security is integrated into every stage of planning, development, deployment, and ongoing management." },
    { title: "End-to-End Technology Services", desc: "From consulting and implementation to optimization and support, we provide comprehensive technology solutions under one roof." },
    { title: "Innovation & Quality", desc: "We continuously adopt modern technologies and best practices to deliver high-quality, future-ready solutions." },
    { title: "Long-Term Partnership", desc: "We are committed to building lasting relationships by providing reliable support and continuous technology guidance." }
  ];

  const steps = [
    "Business Discovery & Consultation",
    "Technology Assessment",
    "Solution Architecture & Planning",
    "Design & Development",
    "Quality Assurance & Testing",
    "Deployment & Integration",
    "User Training & Documentation",
    "Continuous Support & Optimization"
  ];

  return (
    <div className="min-h-screen w-full bg-white text-slate-900 font-sans selection:bg-[#0D75D6]/20 selection:text-[#0352AE] overflow-x-hidden">
      
      {/* SECTION 1: ASYMMETRIC FLUID CAPABILITIES SYSTEM */}
      <section className="max-w-7xl mx-auto px-6 pt-24 pb-32">
        <div className="flex flex-col items-start justify-between mb-24 space-y-4">
          <h1 className="text-5xl md:text-8xl font-black text-[#0352AE] tracking-tighter leading-none uppercase">
            Our Services
          </h1>
        </div>

        {/* Desktop Split View & Mobile Accordion Wrapper */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Main Titles Stack */}
          <div className="lg:col-span-6 space-y-4 lg:sticky lg:top-12">
            {serviceBlocks.map((service, index) => {
              const isOpen = activeTab === index;
              
              return (
                <div key={index} className="border-b border-slate-100 lg:border-none">
                  {/* Title Trigger Header */}
                  <button
                    onClick={() => setActiveTab(index)}
                    className="group py-4 relative z-10 block w-full text-left transition-all duration-300 focus:outline-hidden"
                  >
                    <div className="flex items-baseline justify-between">
                      <h2 className={`text-xl md:text-2xl font-black tracking-tight uppercase transition-all duration-300 ${
                        isOpen ? 'text-[#0352AE] lg:translate-x-4 scale-102' : 'text-slate-300 lg:group-hover:text-slate-500'
                      }`}>
                        {service.title}
                      </h2>
                    </div>
                    {isOpen && (
                      <motion.div 
                        layoutId="activeUnderline" 
                        className="hidden lg:block absolute bottom-0 left-0 w-full h-0.75 bg-linear-to-r from-[#0352AE] to-transparent"
                      />
                    )}
                  </button>

                  {/* Inline Mobile Dropdown Display Panel */}
                  <div className="block lg:hidden overflow-hidden">
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                        >
                          <div className="pb-6 pt-2 space-y-6">
                            <p className="text-base text-slate-600 leading-relaxed font-medium">
                              {service.desc}
                            </p>
                            <div className="space-y-4">
                              <div className="text-xs font-mono font-bold tracking-wider text-[#0D75D6] uppercase">
                                ↳ {service.subhead}
                              </div>
                              <div className="flex flex-col space-y-2">
                                {service.items.map((item, i) => (
                                  <div key={i} className="flex items-center justify-between text-sm font-bold text-slate-800 border-b border-slate-50 pb-2">
                                    <span>{item}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Text Canvas Box (Only visible on Desktop platforms) */}
          <div className="hidden lg:flex lg:col-span-6 min-h-112.5 flex-col justify-between pt-4 pl-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="space-y-8"
              >
                <p className="text-lg md:text-xl text-slate-600 leading-relaxed font-medium">
                  {serviceBlocks[activeTab].desc}
                </p>

                <div className="space-y-6">
                  <div className="text-xs font-mono font-bold tracking-wider text-[#0D75D6] uppercase">
                    ↳ {serviceBlocks[activeTab].subhead}
                  </div>
                  <div className="flex flex-col space-y-3">
                    {serviceBlocks[activeTab].items.map((item, i) => (
                      <div key={i} className="flex items-center justify-between text-base font-bold text-slate-800 border-b border-slate-100 pb-2">
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* SECTION 2: BORDERLESS HIGHLIGHT WALL */}
      <section className="max-w-7xl mx-auto px-6 py-32 border-t border-slate-100">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          <div className="lg:col-span-4">
            <h2 className="text-4xl font-black text-[#0352AE] mt-2 uppercase tracking-tight">INDUSTRIES WE SERVE</h2>
          </div>
          <div className="lg:col-span-8 flex flex-col justify-end">
            <p className="text-sm font-mono text-slate-400">
              Cloud Pilot Technologies delivers industry-specific digital solutions for:
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-x-10 gap-y-6 max-w-6xl">
          {industries.map((industry, index) => (
            <div 
              key={index}
              className="text-2xl md:text-4xl font-black text-slate-400 hover:text-[#0D75D6] slate-200 transition-colors duration-200 tracking-tighter uppercase cursor-default select-none flex items-center gap-4"
            >
              <span>{industry}</span>
              {index < industries.length - 1 && <span className="text-slate-100 text-xl font-normal">/</span>}
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: EDITORIAL ALTERNATING BLOCKS */}
      <section className="max-w-7xl mx-auto px-6 py-32 border-t border-slate-100">
        <div className="mb-20">
          <h2 className="text-4xl md:text-6xl font-black text-[#0352AE] mt-2 uppercase tracking-tight">WHY CHOOSE US</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
          {valueProps.map((prop, index) => (
            <div key={index} className="space-y-4 group">
              <h3 className="text-xl font-black text-slate-800 group-hover:text-[#0352AE] transition-colors tracking-tight uppercase">
                {prop.title}
              </h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                {prop.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 4: HORIZONTAL STREAMLINE STEPPER */}
      <section className="max-w-7xl mx-auto px-6 py-32 border-t border-slate-100">
        <div className="mb-20">
          <h2 className="text-4xl md:text-6xl font-black text-[#0352AE] mt-2 uppercase tracking-tight">IMPLEMENTATION PROCESS</h2>
        </div>

        <div className="flex flex-col space-y-8">
          {steps.map((step, index) => (
            <div 
              key={index} 
              className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-100 pb-6 group"
            >
              <div className="flex items-center space-x-6 sm:space-x-12">
                <span className="font-mono text-sm font-bold text-[#0D75D6] group-hover:translate-x-1 transition-transform">
                  0{index + 1}
                </span>
                <h3 className="text-xl md:text-3xl font-black text-slate-800 group-hover:text-[#0352AE] transition-colors tracking-tight uppercase">
                  {step}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}