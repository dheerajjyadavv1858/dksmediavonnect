import React from 'react';
import RevealOnScroll from './RevealOnScroll';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white pt-20 pb-10 border-t border-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid - 4 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* Column 1: Brand & Authority */}
          <RevealOnScroll delay={0}>
            <div className="space-y-6">
              <div>
                 <h2 className="text-2xl font-bold tracking-tight text-white">
                   DKS <span className="text-[#87CEEB]">Media Connect</span>
                 </h2>
                 <p className="mt-4 text-[#CCCCCC] text-sm leading-relaxed pr-4">
                   Bridging the gap between Ed-Tech brands and India's top educators.
                 </p>
              </div>
              
              {/* Highlight Metric */}
              <div className="pt-2">
                <div className="text-5xl font-extrabold text-[#87CEEB] tracking-tight">500+</div>
                <p className="text-sm font-medium text-[#CCCCCC] mt-2 uppercase tracking-wide">Verified Education Influencers</p>
              </div>
            </div>
          </RevealOnScroll>

          {/* Column 2: Our Top Voices */}
          <RevealOnScroll delay={200}>
            <div>
              <h3 className="text-lg font-bold text-white mb-6">Featured Creators</h3>
              <ul className="space-y-4">
                {['Sankalp Jauhari', 'Harshita Singh', 'Self Padai (Rohit Nagar)', '& Many More...'].map((name, index) => (
                  <li key={index} className="flex items-center gap-3 text-[#CCCCCC] group cursor-default">
                    <span className="text-[#87CEEB] flex-shrink-0">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    </span>
                    <span className="group-hover:text-white transition-colors text-sm font-medium">{name}</span>
                  </li>
                ))}
              </ul>
            </div>
          </RevealOnScroll>

          {/* Column 3: Quick Links */}
          <RevealOnScroll delay={400}>
            <div>
              <h3 className="text-lg font-bold text-white mb-6">Company</h3>
              <ul className="space-y-3">
                {[
                  { label: 'Home', href: '#' },
                  { label: 'For Brands', href: '#brands' },
                  { label: 'Join as Creator', href: '#creators' },
                  { label: 'About DKS', href: '#about' },
                  { label: 'Contact Us', href: '#contact' },
                ].map((link, index) => (
                  <li key={index}>
                    <a href={link.href} className="text-[#CCCCCC] hover:text-[#87CEEB] transition-colors text-sm flex items-center gap-2 group">
                      <span className="w-1.5 h-1.5 bg-[#87CEEB] rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </RevealOnScroll>

          {/* Column 4: Contact Info */}
          <RevealOnScroll delay={600}>
            <div>
              <h3 className="text-lg font-bold text-white mb-6">Get in Touch</h3>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3 text-[#CCCCCC] text-sm group">
                  <div className="w-8 h-8 rounded-full bg-gray-900 flex items-center justify-center flex-shrink-0 group-hover:bg-[#87CEEB] transition-colors duration-300">
                    <svg className="w-4 h-4 text-[#87CEEB] group-hover:text-black transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <span className="mt-1.5">contact@dksmediaconnect.com</span>
                </li>
                <li className="flex items-start gap-3 text-[#CCCCCC] text-sm group">
                   <div className="w-8 h-8 rounded-full bg-gray-900 flex items-center justify-center flex-shrink-0 group-hover:bg-[#87CEEB] transition-colors duration-300">
                    <svg className="w-4 h-4 text-[#87CEEB] group-hover:text-black transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <span className="mt-1.5">+91 98XXX XXXXX</span>
                </li>
              </ul>

              {/* Social Icons */}
              <div className="flex gap-3">
                 {/* LinkedIn */}
                 <a href="#" className="w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center text-white hover:bg-[#87CEEB] hover:text-black transition-all duration-300 transform hover:-translate-y-1">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                 </a>
                 {/* YouTube */}
                 <a href="#" className="w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center text-white hover:bg-[#87CEEB] hover:text-black transition-all duration-300 transform hover:-translate-y-1">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/></svg>
                 </a>
                 {/* Instagram */}
                 <a href="#" className="w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center text-white hover:bg-[#87CEEB] hover:text-black transition-all duration-300 transform hover:-translate-y-1">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                 </a>
              </div>
            </div>
          </RevealOnScroll>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-900 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <p className="text-[#CCCCCC] text-sm">
            &copy; {new Date().getFullYear()} DKS Media Connect. Designed by <span className="text-white font-semibold">Dilip Kumar Sharma</span>.
          </p>
          <div className="flex gap-6 text-xs text-[#CCCCCC]">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;