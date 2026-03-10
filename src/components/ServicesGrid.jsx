import React from 'react';
import { 
  Layout, Palette, Settings, Users, 
  ArrowLeftRight, Globe, Smartphone, 
  Cpu, ShoppingCart, ArrowRight 
} from 'lucide-react';

const ServicesGrid = () => {
  const services = [
    { id: "01", title: "Store Development & Setup", icon: <Layout className="w-6 h-6" /> },
    { id: "02", title: "Custom Theme Development", icon: <Palette className="w-6 h-6" /> },
    { id: "03", title: "Custom Development & Integrations", icon: <Settings className="w-6 h-6" /> },
    { id: "04", title: "BigCommerce B2B Development", icon: <Users className="w-6 h-6" /> },
    { id: "05", title: "BigCommerce Platform Migration", icon: <ArrowLeftRight className="w-6 h-6" /> },
    { id: "06", title: "Multi-Storefront & Internationalization", icon: <Globe className="w-6 h-6" /> },
    { id: "07", title: "App & Plugin Development", icon: <Smartphone className="w-6 h-6" /> },
    { id: "08", title: "Headless Commerce & API Development", icon: <Cpu className="w-6 h-6" /> },
    { id: "09", title: "Headless eCommerce", icon: <ShoppingCart className="w-6 h-6" /> },
  ];
  const description = "we specialize in designing, developing, and setting up BigCommerce stores that drive engagement, conversions, and repeat customers. Whether you're launching a new store or upgrading an existing one, we ensure a seamless.";

  return (
    <section className="relative py-20 px-6 bg-white overflow-hidden">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: `linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)`, backgroundSize: '40px 40px' }}>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <h1 className='text-[33px]'>Unlock Growth and Success with a</h1>
          <h2 className="text-3xl md:text-3xl font-semibold text-gray-900 max-w-4xl mx-auto leading-tight">
            Your full-service BigCommerce Development Partner
          </h2>
          <p className="text-black-500 max-w-3xl mx-auto text-sm md:text-base leading-relaxed">
            We design, develop, and optimize <strong>BigCommerce</strong>  websites to attract, <span className="text-gray-900 font-semibold">engage</span>, and convert loyal customers. Whether you need to <span className="text-gray-900 font-semibold">migrate</span>, build a custom store, integrate backend systems, or develop a custom app or headless solution, we've got you covered.
          </p>
        </div>

        {/* Grid Container */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div 
              key={service.id} 
              className="group bg-[#58597d] hover:bg-[#4a4b6d] p-8 rounded-lg transition-all duration-300 flex flex-col justify-between min-h-[320px] shadow-lg relative overflow-hidden"
            >
              {/* Card Header */}
              <div className="flex justify-between items-start">
                <div className="bg-white/10 p-3 rounded-md text-white">
                  {service.icon}
                </div>
                <span className="text-white/40 text-sm font-bold">{service.id}</span>
              </div>

              {/* Card Body */}
              <div className="mt-8 space-y-4">
                <h3 className="text-xl font-bold text-white leading-snug">
                  {service.title}
                </h3>
                <p className="text-white/70 text-sm leading-relaxed line-clamp-5">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Button */}
        <div className="mt-12 text-center">
          <button className="inline-flex items-center gap-2 border-2 border-blue-500 text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-blue-500 hover:text-white transition-all duration-300 group">
            DISCUSS A PROJECT
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;