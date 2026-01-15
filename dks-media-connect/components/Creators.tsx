import React from 'react';
import Button from './Button';
import { ButtonVariant } from '../types';
import RevealOnScroll from './RevealOnScroll';

const Creators: React.FC = () => {
  return (
    <section id="creators" className="py-24 bg-[#F8F9FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <RevealOnScroll>
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-black tracking-tight">
              India's Most Trusted Education Voices.
            </h2>
            <p className="text-lg text-gray-600 font-medium max-w-2xl mx-auto">
              We work with creators who shape the future. From IIT-JEE to AI Learning.
            </p>
          </div>
        </RevealOnScroll>

        {/* Creator Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          
          {/* Card 1: Sankalp Jauhari */}
          <RevealOnScroll delay={100}>
            <div className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 h-full">
              <div className="aspect-[3/4] relative overflow-hidden bg-gray-200">
                <img 
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=2787&auto=format&fit=crop" 
                  alt="Sankalp Jauhari" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
                
                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-14 h-14 rounded-full bg-white/30 backdrop-blur-sm flex items-center justify-center border border-white/50 text-white shadow-lg">
                    <svg className="w-6 h-6 ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                  </div>
                </div>

                {/* Badge */}
                <div className="absolute top-4 left-4 flex items-center gap-1.5 bg-white/95 backdrop-blur px-3 py-1.5 rounded-full text-brand-blue text-xs font-bold shadow-sm">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/></svg>
                  Verified Partner
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                <p className="text-xs font-medium text-sky-200 uppercase tracking-wider mb-1">Education & Motivation</p>
                <h3 className="text-xl font-bold">Sankalp Jauhari</h3>
              </div>
            </div>
          </RevealOnScroll>

          {/* Card 2: Harshita Singh */}
          <RevealOnScroll delay={200}>
            <div className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 h-full">
              <div className="aspect-[3/4] relative overflow-hidden bg-gray-200">
                <img 
                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=2788&auto=format&fit=crop" 
                  alt="Harshita Singh" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>

                {/* Badge */}
                <div className="absolute top-4 left-4 bg-purple-100 px-3 py-1.5 rounded-full text-purple-700 text-xs font-bold shadow-sm border border-purple-200">
                  ★ Top Rated
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                <p className="text-xs font-medium text-purple-200 uppercase tracking-wider mb-1">Strategy & Learning</p>
                <h3 className="text-xl font-bold">Harshita Singh</h3>
              </div>
            </div>
          </RevealOnScroll>

          {/* Card 3: Rohit Nagar */}
          <RevealOnScroll delay={300}>
            <div className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 h-full">
              <div className="aspect-[3/4] relative overflow-hidden bg-gray-200">
                <img 
                  src="https://images.unsplash.com/photo-1600486913747-55e5470d6f40?q=80&w=2940&auto=format&fit=crop" 
                  alt="Rohit Nagar" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>

                {/* Badge */}
                <div className="absolute top-4 left-4 bg-green-100 px-3 py-1.5 rounded-full text-green-700 text-xs font-bold shadow-sm border border-green-200">
                  High Engagement
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                <p className="text-xs font-medium text-green-200 uppercase tracking-wider mb-1">Academic Excellence</p>
                <h3 className="text-xl font-bold">Rohit Nagar</h3>
                <p className="text-sm opacity-90 font-medium">(Self Padai)</p>
              </div>
            </div>
          </RevealOnScroll>

          {/* Card 4: View More */}
          <RevealOnScroll delay={400}>
            <div className="bg-white rounded-2xl border-2 border-dashed border-gray-300 hover:border-brand-blue flex flex-col items-center justify-center p-8 text-center transition-all duration-300 hover:bg-sky-50 group min-h-[400px] h-full sm:min-h-0 cursor-pointer">
               <div className="w-20 h-20 bg-brand-sky rounded-full flex items-center justify-center text-brand-blue mb-6 group-hover:scale-110 transition-transform duration-300">
                 <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                 </svg>
               </div>
               <h3 className="text-2xl font-bold text-gray-900 mb-2">+500 More</h3>
               <p className="text-gray-500 mb-8 max-w-[200px] leading-relaxed">Join the largest network of educational influencers.</p>
               <Button variant={ButtonVariant.PRIMARY} className="!w-auto">View All</Button>
            </div>
          </RevealOnScroll>

        </div>
      </div>
    </section>
  );
};

export default Creators;