import React from 'react';
import RevealOnScroll from './RevealOnScroll';

const Services: React.FC = () => {
  const services = [
    {
      title: "Precise Matchmaking",
      description: "We don't just find influencers; we find educators. We connect you with creators who understand AI and Tech to ensure your message is accurate.",
      icon: (
        // Magnifying glass with node connection hint
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
        </svg>
      )
    },
    {
      title: "Campaign Strategy",
      description: "Scripting, compliance, and creative direction. We ensure the content is engaging for students and compliant for brands.",
      icon: (
        // Lightbulb
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      )
    },
    {
      title: "ROI & Analytics",
      description: "Transparent reporting. Track clicks, conversions, and brand awareness with our detailed performance dashboards.",
      icon: (
        // Rising bar graph
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      )
    }
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <RevealOnScroll>
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-dark">
              How We Accelerate Your Growth
            </h2>
            <p className="text-lg text-brand-gray font-light">
              End-to-end influencer marketing tailored for Education & AI products.
            </p>
          </div>
        </RevealOnScroll>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <RevealOnScroll key={index} delay={index * 150}>
              <div 
                className="group relative p-10 rounded-2xl bg-white border border-gray-100 transition-all duration-300 hover:border-brand-blue hover:shadow-[0_20px_40px_-15px_rgba(2,132,199,0.1)] hover:-translate-y-2 h-full"
              >
                {/* Icon Container */}
                <div className="w-14 h-14 rounded-xl bg-brand-sky/50 flex items-center justify-center text-brand-blue mb-8 group-hover:bg-brand-blue group-hover:text-white transition-colors duration-300">
                  {service.icon}
                </div>
                
                {/* Content */}
                <h3 className="text-xl font-bold text-brand-dark mb-4">
                  {service.title}
                </h3>
                <p className="text-brand-gray leading-relaxed text-sm">
                  {service.description}
                </p>
              </div>
            </RevealOnScroll>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;