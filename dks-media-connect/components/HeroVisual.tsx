import React from 'react';

const HeroVisual: React.FC = () => {
  return (
    <div className="relative w-full h-auto flex items-center justify-center lg:justify-end py-10 lg:py-0">
      {/* Background Decorative Element: Subtle Circle */}
      <div className="absolute top-10 right-10 w-64 h-64 bg-brand-sky/50 rounded-full blur-3xl -z-10 animate-float-delayed"></div>
      
      {/* Background Decorative Element: Subtle Dots */}
      <div className="absolute -bottom-10 -left-10 text-gray-200 -z-10">
        <svg width="100" height="100" viewBox="0 0 100 100" fill="currentColor">
          <pattern id="dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="2" />
          </pattern>
          <rect width="100" height="100" fill="url(#dots)" />
        </svg>
      </div>

      {/* Main Image Container */}
      <div className="relative z-10 w-full max-w-md lg:max-w-lg animate-float">
        {/* Photo Frame */}
        <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-slate-200 border-4 border-white">
          <img 
            // Authentic image of a creator at a desk, smiling, natural lighting
            src="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?q=80&w=2938&auto=format&fit=crop" 
            alt="Authentic Ed-Tech Creator working at desk" 
            className="w-full h-auto object-cover transform transition-transform duration-700 hover:scale-105"
          />
        </div>

        {/* Floating "Authentic" Badge - Minimal Design */}
        <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-lg border border-gray-100 flex items-center gap-4 max-w-[240px] animate-float-delayed">
            <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            </div>
            <div>
                <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">Verified Creator</p>
                <p className="text-sm font-bold text-brand-dark">Top 1% in AI Edu</p>
            </div>
        </div>

        {/* Floating "Live" Element - Clean */}
        <div className="absolute top-6 -right-6 bg-white py-2 px-4 rounded-lg shadow-lg border border-gray-100 flex items-center gap-2 animate-float-delayed">
            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
            <span className="text-xs font-bold text-gray-700">Recording Course...</span>
        </div>
      </div>
    </div>
  );
};

export default HeroVisual;