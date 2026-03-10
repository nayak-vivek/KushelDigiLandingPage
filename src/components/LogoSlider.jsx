import React from 'react';

const LogoSlider = () => {
  const logos = [
    "https://res.cloudinary.com/dlnpna6xe/image/upload/v1772791620/EEZ_p69msr.png",
    "https://res.cloudinary.com/dlnpna6xe/image/upload/v1772791621/Defence_mjvzkn.png",
    "https://res.cloudinary.com/dlnpna6xe/image/upload/v1772791620/EEZ_p69msr.png",
    "https://res.cloudinary.com/dlnpna6xe/image/upload/v1772791620/madfish_kcmhuf.png",
    "https://res.cloudinary.com/dlnpna6xe/image/upload/v1772791620/Sites_s3mx0s.png",
    "https://res.cloudinary.com/dlnpna6xe/image/upload/v1772791620/Ride_a0xpwy.png",
    "https://res.cloudinary.com/dlnpna6xe/image/upload/v1772791620/Slides365_sbc1jy.png",
    "https://res.cloudinary.com/dlnpna6xe/image/upload/v1772785807/black_bqy4dn.png",
    "https://res.cloudinary.com/dlnpna6xe/image/upload/v1772791626/codePXL_g6hbtu.png",
  ];

  return (
    <section className="py-16 bg-white overflow-hidden">
      <div className="container mx-auto px-4 mb-10 text-center">
        <h2 className="text-3xl md:text-4xl text-gray-900">
          Trusted by Leading <span className="text-black font-bold">E-Commerce</span> <span className='font-semibold'>Brands</span>
        </h2>
      </div>
      <div className="flex flex-col gap-8">
        <div className="flex overflow-hidden group">
          <div className="flex animate-infinite-scroll-right whitespace-nowrap group-hover:[animation-play-state:paused]">
            {[...logos, ...logos].map((logo, index) => (
              <div key={index} className="inline-block mx-4 bg-slate-50 p-8 rounded-lg min-w-[200px] transition-transform hover:scale-105">
                <img src={logo} alt="brand" className="h-14 w-full object-contain " />
              </div>
            ))}
          </div>
        </div>

        <div className="flex overflow-hidden group">
          <div className="flex animate-infinite-scroll-left whitespace-nowrap group-hover:[animation-play-state:paused]">
            {[...logos, ...logos].map((logo, index) => (
              <div key={index} className="inline-block mx-4 bg-slate-50 p-8 rounded-lg min-w-[200px] transition-transform hover:scale-105">
                <img src={logo} alt="brand" className="h-12 w-full object-contain grayscale hover:grayscale-0" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LogoSlider;