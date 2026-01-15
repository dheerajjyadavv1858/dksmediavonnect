import React from 'react';
import RevealOnScroll from './RevealOnScroll';

const Process: React.FC = () => {
  const steps = [
    {
      title: "Discovery & Strategy",
      description: "We analyze your brand goals and define the target student audience.",
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      )
    },
    {
      title: "Smart Matchmaking",
      description: <>We filter our database of <span className="font-bold text-black">500+ Verified Creators</span> to find the perfect voice for your product.</>,
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      )
    },
    {
      title: "Content & Quality Check",
      description: "Our team reviews scripts and videos to ensure factual accuracy and brand compliance before posting.",
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      )
    },
    {
      title: "Launch & Analytics",
      description: "Campaign goes live. We provide detailed reports on views, clicks, and engagement.",
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      )
    }
  ];

  return (
    <section className="py-24 bg-white border-t border-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <RevealOnScroll>
          <div className="text-center mb-20 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-dark">
              From Brief to Viral: Our 4-Step Process
            </h2>
            <p className="text-lg text-brand-gray font-light max-w-2xl mx-auto">
              A streamlined workflow designed for maximum ROI in the Education niche.
            </p>
          </div>
        </RevealOnScroll>

        {/* Timeline Container */}
        <div className="relative">
          
          {/* Dashed Connecting Line - Desktop (Horizontal) */}
          <div className="hidden md:block absolute top-10 left-0 w-full h-0.5 border-t-2 border-dashed border-[#87CEEB] z-0" aria-hidden="true"></div>
          
          {/* Dashed Connecting Line - Mobile (Vertical) */}
          <div className="md:hidden absolute top-0 bottom-0 left-10 w-0.5 border-l-2 border-dashed border-[#87CEEB] z-0" aria-hidden="true"></div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
            {steps.map((step, index) => (
              <RevealOnScroll key={index} delay={index * 200}>
                <div className="relative flex flex-row md:flex-col items-start md:items-center gap-6 md:gap-6 z-10 group">
                  
                  {/* Number/Icon Bubble */}
                  <div className="flex-shrink-0 w-20 h-20 rounded-full bg-white border-2 border-[#87CEEB] flex items-center justify-center text-[#87CEEB] shadow-sm group-hover:bg-[#E0F2FE] group-hover:scale-110 transition-all duration-300">
                    {step.icon}
                  </div>
                  
                  {/* Text Content */}
                  <div className="pt-2 md:pt-0 text-left md:text-center">
                    <span className="block text-xs font-bold text-[#87CEEB] uppercase tracking-wider mb-1">Step 0{index + 1}</span>
                    <h3 className="text-lg font-bold text-brand-dark mb-3">{step.title}</h3>
                    <p className="text-sm text-brand-gray leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                </div>
              </RevealOnScroll>
            ))}
          </div>

          {/* Get Started Action */}
          <RevealOnScroll delay={800}>
            <div className="mt-16 text-center">
               <a href="#contact" className="inline-flex items-center gap-2 text-[#87CEEB] font-bold text-lg hover:underline underline-offset-4 group transition-all">
                  Get Started
                  <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
               </a>
            </div>
          </RevealOnScroll>

        </div>

      </div>
    </section>
  );
};

export default Process;