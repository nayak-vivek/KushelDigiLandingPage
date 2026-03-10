import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';

const PortfolioSection = () => {
  const projects = [
    {
      id: 1,
      title: "Top Brass Tactical",
      logo: "https://res.cloudinary.com/dlnpna6xe/image/upload/v1773129072/tactical_vvxdme.png", 
      tags: ["B2B", "Military & tactical industry"],
      description: "Magento to BigCommerce Migration, Data Migration, BigCommerce store Design, Custom Theme Development, SEO, Integration.",
      stats: [
        { label: "INCREASED CONVERSIONS", value: "+85%" }, 
        { label: "INCREASED REVENUE", value: "+58%" },
        { label: "INCREASED AOV", value: "+6%" },
      ],
      mainImage: "https://res.cloudinary.com/dlnpna6xe/image/upload/v1772784042/Device_lbkldw.png" 
    },
    {
      id: 2,
      title: "Sites And Scopes",
      logo: "https://res.cloudinary.com/dlnpna6xe/image/upload/v1773128367/sites_and_scope_erq1s1.png", 
      tags: ["B2B", "Firearms enthusiasts"],
      description: "Magento to BigCommerce Migration, Data Migration, BigCommerce store Design, Custom Theme Development, SEO, Integration.",
      stats: [
        { label: "INCREASED CONVERSIONS", value: "+30%" }, 
        { label: "INCREASED REVENUE", value: "+28%" },
        { label: "INCREASED AOV", value: "+20%" },
      ],
      mainImage: "https://res.cloudinary.com/dlnpna6xe/image/upload/v1772784964/laptop_ehonzz.png"
    },
    {
      id: 3,
      title: "Kick-EEZ",  
      logo: "https://res.cloudinary.com/dlnpna6xe/image/upload/v1773128907/KICK_bpr0ar.png", 
      tags: ["B2B", "Recoil pads and shooting supplies"],
      description: "Magento to BigCommerce Migration, Data Migration, BigCommerce store Design, Custom Theme Development, SEO, Integration.",
      stats: [
        { label: "INCREASED CONVERSIONS", value: "+69%" },
        { label: "INCREASED REVENUE", value: "+52%" },
        { label: "INCREASED AOV", value: "+6%" },
      ],
      // Aapki upload ki gayi image ka use
      mainImage: "https://res.cloudinary.com/dlnpna6xe/image/upload/v1772785617/LM_tza9zv.png" 
    },
    {
      id: 4,
      title: "Black Rahino Concealment",
      // Yahan aap apna logo link daal sakte hain
      logo: "https://res.cloudinary.com/dlnpna6xe/image/upload/v1773128701/BLACK_zdy55u.png", 
      tags: ["B2B", "Military & tactical industry"],
      description: "Magento to BigCommerce Migration, Data Migration, BigCommerce store Design, Custom Theme Development, SEO, Integration.",
      stats: [
        { label: "INCREASED CONVERSIONS", value: "+85%" },
        { label: "INCREASED REVENUE", value: "+58%" },
        { label: "INCREASED AOV", value: "+6%" },
      ],
      // Aapki upload ki gayi image ka use
      mainImage: "https://res.cloudinary.com/dlnpna6xe/image/upload/v1772785964/macbook_amwpek.png" 
    },
    {
      id: 5,
      title: "2nd Amendment Armory",
      // Yahan aap apna logo link daal sakte hain
      logo: "https://res.cloudinary.com/dlnpna6xe/image/upload/v1773128579/AA_lOGO_vtgkzq.png", 
      tags: ["B2B", "firearms and guns"],
      description: "Magento to BigCommerce Migration, Data Migration, BigCommerce store Design, Custom Theme Development, SEO, Integration.",
      stats: [
        { label: "INCREASED CONVERSIONS", value: "+143%" },
        { label: "INCREASED REVENUE", value: "+103%" },
        { label: "INCREASED AOV", value: "+453%" },
      ],
      // Aapki upload ki gayi image ka use
      mainImage: "https://res.cloudinary.com/dlnpna6xe/image/upload/v1772789245/LM_dci7xu.png" 
    },
    // Baaki projects yahan add kar sakte hain...
  ];

  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className="bg-[#f2fcf5] py-12 px-6 md:px-16 lg:px-24 font-sans min-h-screen">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
            Our BigCommerce Work
          </h1>
          <p className="text-lg md:text-xl text-gray-700 font-medium">
            Recent Websites We've Launched
          </p>
        </div>
        <div className="flex gap-4">
          <button className="p-3 border border-blue-600 rounded-full text-blue-600 hover:bg-blue-50 transition-colors">
            <ArrowLeft size={22} />
          </button>
          <button className="p-3 bg-blue-600 rounded-full text-white hover:bg-blue-700 transition-shadow shadow-lg">
            <ArrowRight size={22} />
          </button>
        </div>
      </div>

      {/* Navigation Tabs (Logos) */}
      <div className="flex flex-wrap justify-between items-center border-b border-gray-200 mb-16 gap-8 overflow-x-auto pb-4 scrollbar-hide">
        {projects.map((project, index) => (
          <div 
            key={project.id}
            onClick={() => setActiveTab(index)}
            className={`cursor-pointer transition-all duration-300 pb-4 relative min-w-[120px] flex justify-center ${
              activeTab === index ? 'opacity-100' : 'opacity-40 grayscale hover:opacity-70'
            }`}
          >
            <img src={project.logo} alt={project.title} className="h-20 object-contain" />
            {activeTab === index && (
              <div className="absolute bottom-[-2px] left-0 w-full h-[3px] bg-blue-600 shadow-[0_2px_10px_rgba(37,99,235,0.4)]" />
            )}
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Side: Mockup Image with View Button */}
        <div className="relative group flex justify-center">
          <div className="relative max-w-2xl">
            {/* Main Portfolio Image */}
            <img 
              src={projects[activeTab].mainImage} 
              alt="Device Mockups" 
              className="w-full h-auto drop-shadow-2xl transform transition-transform duration-500 group-hover:scale-[1.02]"
            />
            
            {/* View Button Overlay */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <button className="flex items-center gap-2 bg-[#40444e] text-white px-8 py-3 rounded-sm shadow-xl hover:bg-black transition-all font-semibold">
                View <ArrowUpRight size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Right Side: Details */}
        <div className="flex flex-col space-y-8">
          <div className="relative inline-block">
             {/* Developer Name Tag (Optional as per image) */}
             <span className="absolute -top-8 left-0 bg-purple-600 text-white text-[10px] px-2 py-0.5 rounded-md font-bold">
               naman Garg
             </span>
             <h2 className="text-4xl md:text-5xl font-[500] text-[#1a1a1a]">
               {projects[activeTab].title}
             </h2>
          </div>
          
          <div className="flex flex-wrap gap-3">
            {projects[activeTab].tags.map(tag => (
              <span key={tag} className="bg-white px-6 py-1.5 rounded-full text-lg font-semibold border border-gray-100 shadow-sm text-gray-700 font-Wix Madefor Display">
                {tag}
              </span>
            ))}
          </div>

          <p className="text-lg leading-relaxed text-gray-800 max-w-xl">
            <span className="font-bold text-[20px] font-Wix Madefor Display">What We Did:</span> {projects[activeTab].description}
          </p>

          <div className="space-y-6 pt-4 border-t border-gray-200">
            {projects[activeTab].stats.map((stat, idx) => (
              <div key={idx} className="flex justify-between items-end pb-3 border-b border-gray-300">
                <span className="text-[17px]  tracking-widest  uppercase">
                  {stat.label}
                </span>
                <span className="text-2xl text-gray-900 leading-none">
                  {stat.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;