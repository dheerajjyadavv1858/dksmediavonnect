import React from 'react';
import RevealOnScroll from './RevealOnScroll';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-brand-light overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Left Side: Content */}
          <div className="flex-1 space-y-10">
            <div className="space-y-6">
              <RevealOnScroll direction="left">
                <h2 className="text-3xl md:text-4xl font-bold text-brand-dark leading-tight">
                  More Than Just Views. <br />
                  <span className="text-brand-blue">We Drive Knowledge.</span>
                </h2>
              </RevealOnScroll>

              <RevealOnScroll delay={200} direction="left">
                <p className="text-lg text-brand-gray leading-relaxed font-light">
                  In a world full of noise, DKS Media Connect focuses on substance. 
                  Founded by <span className="font-semibold text-brand-dark">Dilip Kumar Sharma</span>, 
                  we are a specialized agency bridging the gap between top-tier Ed-Tech & AI brands 
                  and the creators who actually teach. We don't just chase viral trends; we build 
                  long-term value through educational storytelling.
                </p>
              </RevealOnScroll>
            </div>

            {/* Key Features List */}
            <div className="grid gap-6">
               {/* Feature 1 */}
               <RevealOnScroll delay={300}>
                 <div className="flex items-start gap-4 p-4 rounded-xl bg-white shadow-sm border border-gray-100 transition-shadow hover:shadow-md">
                   <div className="mt-1 w-10 h-10 rounded-full bg-brand-sky flex items-center justify-center flex-shrink-0 text-brand-blue">
                     <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                     </svg>
                   </div>
                   <div>
                     <h3 className="font-bold text-brand-dark text-lg">Niche Focus</h3>
                     <p className="text-sm text-brand-gray mt-1">Exclusively for Education, AI Tools, and Tech Learning.</p>
                   </div>
                 </div>
               </RevealOnScroll>
               
               {/* Feature 2 */}
               <RevealOnScroll delay={400}>
                 <div className="flex items-start gap-4 p-4 rounded-xl bg-white shadow-sm border border-gray-100 transition-shadow hover:shadow-md">
                   <div className="mt-1 w-10 h-10 rounded-full bg-brand-sky flex items-center justify-center flex-shrink-0 text-brand-blue">
                     <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                     </svg>
                   </div>
                   <div>
                     <h3 className="font-bold text-brand-dark text-lg">Authentic Voices</h3>
                     <p className="text-sm text-brand-gray mt-1">Creators who are experts, not just entertainers.</p>
                   </div>
                 </div>
               </RevealOnScroll>

               {/* Feature 3 */}
               <RevealOnScroll delay={500}>
                 <div className="flex items-start gap-4 p-4 rounded-xl bg-white shadow-sm border border-gray-100 transition-shadow hover:shadow-md">
                   <div className="mt-1 w-10 h-10 rounded-full bg-brand-sky flex items-center justify-center flex-shrink-0 text-brand-blue">
                     <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                     </svg>
                   </div>
                   <div>
                     <h3 className="font-bold text-brand-dark text-lg">Data-Driven</h3>
                     <p className="text-sm text-brand-gray mt-1">Campaigns backed by real learning metrics.</p>
                   </div>
                 </div>
               </RevealOnScroll>
            </div>

            {/* Founder Quote */}
            <RevealOnScroll delay={600}>
              <div className="relative border-l-4 border-brand-blue pl-6 py-4 bg-white/50">
                <span className="absolute -top-4 -left-3 text-6xl text-brand-blue/20 font-serif">"</span>
                <p className="text-xl font-serif italic text-brand-dark mb-3 relative z-10">
                  Our mission is to make learning products accessible to everyone through the right voices.
                </p>
                <p className="text-sm font-bold text-brand-blue uppercase tracking-widest">
                  — Dilip Kumar Sharma, Founder
                </p>
              </div>
            </RevealOnScroll>
          </div>

          {/* Right Side: Image/Visual */}
          <div className="flex-1 w-full relative">
            <RevealOnScroll direction="right" delay={300}>
              {/* Main Image - Professional/Clean Portrait Placeholder */}
              <div className="aspect-[4/5] rounded-lg overflow-hidden shadow-2xl bg-gray-200 relative z-10">
                 <img 
                   src="https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=2940&auto=format&fit=crop" 
                   alt="Dilip Kumar Sharma - DKS Founder"
                   className="w-full h-full object-cover transition-all duration-700 hover:scale-105"
                 />
                 
                 {/* Minimal Gradient Overlay at bottom for depth */}
                 <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-black/50 to-transparent"></div>
                 
                 {/* Founder Name Tag Overlay */}
                 <div className="absolute bottom-6 left-6 text-white">
                   <p className="font-bold text-lg">Dilip Kumar Sharma</p>
                   <p className="text-xs opacity-90 uppercase tracking-wider">Founder & CEO</p>
                 </div>
              </div>
            </RevealOnScroll>
            
            {/* Decorative minimalist graphic elements */}
            <div className="absolute -top-8 -right-8 w-32 h-32 bg-brand-sky rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float"></div>
            <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float-delayed"></div>
            
            {/* Geometric Grid Decoration */}
            <div className="absolute top-10 -right-10 w-full h-full border border-gray-200 rounded-lg -z-10 hidden lg:block"></div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;