import React from 'react';
import RevealOnScroll from './RevealOnScroll';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-[#87CEEB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Headings */}
        <RevealOnScroll>
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight drop-shadow-md">
              Ready to dominate the Ed-Tech space?
            </h2>
            <p className="text-lg md:text-xl text-white font-medium max-w-2xl mx-auto drop-shadow-sm">
              Join Dilip Kumar Sharma and the network of India's smartest creators.
            </p>
          </div>
        </RevealOnScroll>

        {/* Form Container */}
        <RevealOnScroll delay={200}>
          <div className="max-w-xl mx-auto bg-white rounded-2xl shadow-2xl p-8 md:p-10 relative">
            <form className="space-y-6">
              
              {/* Name Field */}
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-semibold text-gray-700">Full Name</label>
                <input 
                  type="text" 
                  id="name" 
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#87CEEB] focus:ring-2 focus:ring-[#87CEEB]/50 outline-none transition-all"
                />
              </div>

              {/* Email Field */}
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-semibold text-gray-700">Email Address</label>
                <input 
                  type="email" 
                  id="email" 
                  placeholder="you@company.com"
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#87CEEB] focus:ring-2 focus:ring-[#87CEEB]/50 outline-none transition-all"
                />
              </div>

              {/* Role Dropdown */}
              <div className="space-y-2">
                <label htmlFor="role" className="text-sm font-semibold text-gray-700">I am a...</label>
                <div className="relative">
                  <select 
                    id="role" 
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#87CEEB] focus:ring-2 focus:ring-[#87CEEB]/50 outline-none transition-all appearance-none bg-white text-gray-600"
                    defaultValue=""
                  >
                    <option value="" disabled>Select your role</option>
                    <option value="brand">Brand / Company</option>
                    <option value="creator">Creator / Influencer</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Message Field */}
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-semibold text-gray-700">Message</label>
                <textarea 
                  id="message" 
                  rows={4} 
                  placeholder="Tell us about your goals..."
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#87CEEB] focus:ring-2 focus:ring-[#87CEEB]/50 outline-none transition-all resize-none"
                ></textarea>
              </div>

              {/* Submit Button - Black Background */}
              <button 
                type="button"
                className="w-full bg-black text-white font-bold text-lg py-4 rounded-lg hover:bg-gray-900 transform transition-all active:scale-[0.98] shadow-lg hover:shadow-xl"
              >
                Send Message
              </button>

            </form>
          </div>
        </RevealOnScroll>

      </div>
    </section>
  );
};

export default Contact;