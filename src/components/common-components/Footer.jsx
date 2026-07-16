import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const menus = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Contact", path: "/contact" },
  ];

  const servicesList = [
    { name: "Cloud Consulting & Strategy", path: "/services" },
    { name: "Cloud Migration Services", path: "/services" },
    { name: "Enterprise Software Development", path: "/services" },
    { name: "Mobile & Web Application Development", path: "/services" },
    { name: "Artificial Intelligence & Automation", path: "/services" },
    { name: "Data Analytics & Business Intelligence", path: "/services" },
    { name: "Cybersecurity Services", path: "/services" },
    { name: "DevOps & Managed IT Services", path: "/services" },
  ];

  return (
    <footer className="w-full bg-white text-slate-900 border-t border-slate-100 font-sans selection:bg-[#0D75D6]/20 selection:text-[#0352AE] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* ROW 1: INTRO, QUICK LINKS, SERVICES */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-100">
          
          {/* Intro Block */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xl font-black tracking-tighter text-[#0352AE] uppercase">
              Cloud Pilot Technologies
            </h4>
            <p className="text-base text-slate-500 leading-relaxed max-w-sm">
              A next-generation technology company delivering innovative cloud solutions, enterprise software, and digital transformation services safely, efficiently, and strategically.
            </p>
          </div>

          {/* Quick Links Nav */}
          <div className="md:col-span-2 space-y-4">
            <h5 className="text-xs font-mono font-bold uppercase tracking-wider text-[#0D75D6]">
              ↳ Quick Links
            </h5>
            <nav className="flex flex-col space-y-2.5 text-base font-bold text-slate-700">
              {menus.map((menu, index) => (
                <Link 
                  key={index} 
                  to={menu.path}
                  className="hover:text-[#0352AE] hover:translate-x-1 transition-all duration-200 w-fit"
                >
                  {menu.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Services List Nav (Split into Two Columns) */}
          <div className="md:col-span-6 space-y-4">
            <h5 className="text-xs font-mono font-bold uppercase tracking-wider text-[#0D75D6]">
              ↳ Our Services
            </h5>
            <nav className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-base font-medium text-slate-500">
              {servicesList.map((service, index) => (
                <Link 
                  key={index} 
                  to={service.path}
                  className="hover:text-[#0352AE] transition-colors duration-200 leading-tight"
                >
                  {service.name}
                </Link>
              ))}
            </nav>
          </div>

        </div>

        {/* ROW 2: ADDRESS, EMAIL, BUSINESS HOURS */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 py-12 border-b border-slate-100 text-base">
          
          {/* Corporate Info */}
          <div className="md:col-span-4 space-y-3">
            <div>
              <span className="text-xs font-mono text-slate-400 block">LOCATION</span>
              <p className="text-slate-700 font-medium mt-1">
                Address
              </p>
            </div>
            <div className="pt-2">
              <span className="text-xs font-mono text-slate-400 block">COMMUNICATIONS</span>
              <a 
                href="mailto:info@cloudpilottech.com" 
                className="text-slate-700 font-bold hover:text-[#0352AE] transition-colors mt-1 inline-block"
              >
                info@cloudpilottech.in
              </a>
            </div>
          </div>

          {/* Business Hours */}
          <div className="md:col-span-8 space-y-3">
            <span className="text-xs font-mono text-slate-400 block">BUSINESS HOURS</span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
              <div className="border-l border-slate-100 pl-4">
                <span className="text-xs text-slate-400 block">Mon – Fri</span>
                <span className="font-bold text-slate-700">9:00 AM – 6:00 PM</span>
              </div>
              <div className="border-l border-slate-100 pl-4">
                <span className="text-xs text-slate-400 block">Saturday</span>
                <span className="font-bold text-slate-700">9:00 AM – 1:00 PM</span>
              </div>
              <div className="border-l border-slate-100 pl-4">
                <span className="text-xs text-slate-400 block">Sunday</span>
                <span className="font-bold text-[#0D75D6]">Closed</span>
              </div>
            </div>
          </div>

        </div>

        {/* ROW 3: COPYRIGHTS */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-slate-400 gap-4">
          <div>
            &copy; {new Date().getFullYear()} Cloud Pilot Technologies. All rights reserved.
          </div>
        </div>

      </div>
    </footer>
  );
}