import React, { useEffect, useState, useRef } from 'react';
import RevealOnScroll from './RevealOnScroll';

interface StatItemProps {
  target: number;
  suffix: string;
  label: string;
  isMain?: boolean;
}

const StatItem: React.FC<StatItemProps> = ({ target, suffix, label, isMain = false }) => {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          let startTime: number | null = null;
          const duration = 2000; // 2 seconds animation

          const animate = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = timestamp - startTime;
            const percentage = Math.min(progress / duration, 1);
            
            // Ease-out expo function for smooth effect
            const easeOut = 1 - Math.pow(2, -10 * percentage);
            
            setCount(Math.floor(easeOut * target));

            if (progress < duration) {
              requestAnimationFrame(animate);
            } else {
              setCount(target);
            }
          };

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 } // Trigger when 50% visible
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      if (elementRef.current) {
        observer.unobserve(elementRef.current);
      }
    };
  }, [target, hasAnimated]);

  return (
    <div ref={elementRef} className="flex flex-col items-center justify-center p-6 text-center">
      <div 
        className={`font-extrabold text-[#87CEEB] leading-tight mb-2 tracking-tight transition-all duration-500
          ${isMain ? 'text-6xl md:text-8xl scale-100 md:scale-110' : 'text-5xl md:text-7xl'}
        `}
      >
        {count}{suffix}
      </div>
      <div className="text-white font-medium text-base md:text-lg tracking-wide uppercase opacity-90">
        {label}
      </div>
    </div>
  );
};

const Stats: React.FC = () => {
  return (
    <section className="bg-black py-16 border-t border-gray-900 relative overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-32 bg-[#87CEEB]/10 blur-[100px] rounded-full pointer-events-none animate-pulse"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <RevealOnScroll>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4 divide-y md:divide-y-0 md:divide-x divide-gray-800 items-start md:items-center">
            
            {/* Metric 1: Main Highlight */}
            <StatItem 
              target={500} 
              suffix="+" 
              label="Educational Creators Onboarded" 
              isMain={true} 
            />
            
            {/* Metric 2: Reach */}
            <StatItem 
              target={50} 
              suffix="M+" 
              label="Total Student Reach" 
            />
            
            {/* Metric 3: Niche Focus */}
            <StatItem 
              target={100} 
              suffix="%" 
              label="Education & Tech Focused" 
            />
            
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};

export default Stats;