import React from 'react';
import { Code2, Settings, Smartphone, Maximize, Headset } from 'lucide-react';

const WhyChooseUs = () => {
  const features = [
    { title: "Custom BigCommerce Development", desc: "Tailored solutions to match your brand and business goals.", icon: <Code2 className="text-blue-500" /> },
    { title: "Seamless Integrations", desc: "Connect your store with payment gateways, CRMs, and marketing tools effortlessly.", icon: <Settings className="text-blue-500" /> },
    { title: "Mobile-Optimized Designs", desc: "Ensure a flawless shopping experience on all devices.", icon: <Smartphone className="text-blue-500" /> },
    { title: "Scalable Solutions", desc: "Grow your store without worrying about performance bottlenecks.", icon: <Maximize className="text-blue-500" /> },
    { title: "Expert Support", desc: "Ongoing maintenance and optimization to keep your store running smoothly.", icon: <Headset className="text-blue-500" /> },
  ];

  return (
    <section className="bg-slate-50 py-20 px-6">
      <div className="max-w-7xl mx-auto text-center mb-16">
        <p className="italic text-[25px] mb-2 font-semibold decoration-blue-200">Why choose us</p>
        <h2 className="text-4xl  text-gray-900">Whats make us better</h2>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
        {features.map((f, i) => (
          <div key={i} className={`bg-white p-8 rounded-xl shadow-sm border border-gray-100  ${i >= 3 ? 'md:translate-x-1/2' : ''}`}>
            <div className="bg-blue-50 w-12 h-12 flex items-center justify-center rounded-lg mb-6">
              {f.icon}
            </div>
            <h3 className="text-xl font-bold mb-3">{f.title}</h3>
            <p className="text-gray-600 leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>
      
      <div className=" pt-16 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
        <div className="flex flex-col items-center">
          <img src="https://cdn-icons-png.flaticon.com/512/2620/2620971.png" className="w-12 h-12 mb-4 opacity-70" alt="icon" />
          <h4 className="text-2xl"><span className='font-bold'>110+</span> BigCommerce Projects Launch</h4>
        </div>
        <div className="flex flex-col items-center border-x-0 md:border-x border-gray-200 px-4">
          <img src="https://cdn-icons-png.flaticon.com/512/10433/10433048.png" className="w-12 h-12 mb-4 opacity-70" alt="icon" />
          <h4 className="text-2xl"><span className="font-bold">7+</span> Years Experience</h4>
        </div>
        <div className="flex flex-col items-center">
          <img src="https://cdn-icons-png.flaticon.com/512/1077/1077063.png" className="w-12 h-12 mb-4 opacity-70" alt="icon" />
          <h4 className="text-2xl"><span className="font-bold">90+</span> BigCommerce Clients</h4>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;