import React from 'react';
import Button from './Button';
import HeroVisual from './HeroVisual';
import { ButtonVariant } from '../types';
import RevealOnScroll from './RevealOnScroll';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-white">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          
          {/* Left Column: Text Content */}
          <div className="flex-1 text-center lg:text-left space-y-8">
            <RevealOnScroll delay={100}>
              {/* Subtle Tag */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-sky/50 text-brand-blue border border-brand-sky">
                  <span className="text-xs font-bold tracking-wide uppercase">#1 Agency for Ed-Tech</span>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={300}>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-brand-dark leading-[1.15] tracking-tight">
                Supercharge Your <br className="hidden lg:block" />
                Ed-Tech Brand with <br className="hidden lg:block" />
                <span className="text-brand-blue relative inline-block">
                  Authentic Creators.
                  <svg className="absolute w-full h-3 -bottom-1 left-0 text-brand-sky -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                     <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
                  </svg>
                </span>
              </h1>
            </RevealOnScroll>

            <RevealOnScroll delay={500}>
              <p className="text-lg text-brand-gray max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
                DKS Media Connect specializes in bridging education brands with influencers who genuinely teach AI and modern skills. Real reach, real results.
              </p>
            </RevealOnScroll>

            <RevealOnScroll delay={700}>
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <Button variant={ButtonVariant.PRIMARY} className="w-full sm:w-auto shadow-lg shadow-sky-100">
                  Find Creators
                </Button>
                <Button variant={ButtonVariant.SECONDARY} className="w-full sm:w-auto">
                  I'm a Creator
                </Button>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={900}>
              {/* Trust Indicators - Clean Grayscale */}
              <div className="pt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                  <p className="text-xs text-gray-400 font-semibold uppercase tracking-widest mb-2 sm:mb-0 sm:mr-4">Trusted Partners</p>
                  <div className="flex gap-6 opacity-40 grayscale transition-opacity duration-300 hover:opacity-100">
                     {/* Text Placeholders designed to look like logos */}
                     <span className="font-bold text-xl text-brand-dark font-serif italic">Edu<span className="text-brand-blue">Vance</span></span>
                     <span className="font-bold text-xl text-brand-dark tracking-tighter">Courser<span className="font-light">AI</span></span>
                     <span className="font-bold text-xl text-brand-dark">Skill<span className="border-b-2 border-brand-blue">Bridge</span></span>
                  </div>
              </div>
            </RevealOnScroll>
          </div>

          {/* Right Column: Visual */}
          <div className="flex-1 w-full">
            <RevealOnScroll delay={600} direction="right">
              <HeroVisual />
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;