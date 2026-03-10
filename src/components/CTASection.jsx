import React from 'react';
import { ArrowRight } from 'lucide-react';

const CTASection = () => {
  return (
    <section className="w-full py-12">
      {/* Purple Container */}
      <div className="mx-auto bg-[#7058e8] rounded-none py-16 px-6 flex flex-col items-center justify-center text-center space-y-8">
        
        {/* Main Heading */}
        <h2 className="text-white text-4xl md:text-4xl tracking-tight">
          Start Your BigCommerce Project Now!
        </h2>

        {/* Action Button */}
        <button className="group flex items-center gap-2 bg-white text-[#5b45d1] px-8 py-4 rounded-full font-bold text-sm tracking-widest uppercase transition-all duration-300 hover:bg-opacity-90 shadow-xl">
          Let's Connect
          <ArrowRight 
            size={20} 
            className="transition-transform duration-300 group-hover:translate-x-1" 
          />
        </button>
      </div>
    </section>
  );
};

export default CTASection;