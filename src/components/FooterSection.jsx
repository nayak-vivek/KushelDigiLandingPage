import React, { useState } from 'react';
import { Plus, Minus, Instagram, Linkedin, Facebook, Twitter, ChevronUp } from 'lucide-react';

const FooterSection = () => {
  const [openFaq, setOpenFaq] = useState(null);

  // Smooth scroll to top function
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const faqs = [
    { q: "Where are you located?", a: "We are based in the United States, providing global BigCommerce solutions." },
    { q: "What platforms do you work with?", a: "We specialize exclusively in BigCommerce development and migrations." },
    { q: "What size businesses do you usually work with?", a: "We work with small to enterprise-level eCommerce brands." },
    { q: "What is your project management process?", a: "We follow an agile process with regular updates and dedicated support." },
    { q: "Do you offer website maintenance services?", a: "Yes, we provide ongoing support and optimization packages." }
  ];

  return (
    <section className="bg-white pt-20">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* FAQ Section */}
        <div className="text-center mb-12">
          <p className="text-lg font-medium">Got Questions? We've Got Answers.</p>
          <h2 className="text-4xl font-bold mt-2">FAQs</h2>
        </div>

        <div className="max-w-4xl mx-auto mb-24">
          {faqs.map((faq, index) => (
            <div key={index} className="border-b border-gray-200">
              <button 
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
                className="w-full py-6 flex justify-between items-center text-left hover:text-blue-600 transition-colors"
              >
                <span className="text-lg font-medium text-gray-800">{faq.q}</span>
                {openFaq === index ? <Minus size={20} /> : <Plus size={20} />}
              </button>
              {openFaq === index && (
                <div className="pb-6 text-gray-600 animate-fadeIn">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Contact Form Section */}
        <div className="bg-[#1a56db] rounded-3xl p-8 md:p-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start shadow-2xl overflow-hidden mb-20">
          {/* Left Side Info */}
          <div className="text-white space-y-8">
            <div className="bg-blue-400/30 p-6 rounded-2xl inline-block w-full max-w-sm">
              <p className="text-xs uppercase tracking-widest mb-1">Call Us</p>
              <h3 className="text-2xl font-bold">+1-585-566-2070</h3>
              <p className="text-xs mt-1 opacity-80 font-bold">UNITED STATES</p>
            </div>
            
            <div className="space-y-4">
              <div className="bg-white p-4 rounded-xl flex justify-center h-16"><img src="https://res.cloudinary.com/dlnpna6xe/image/upload/v1773141976/Google_lywyng.png" className="h-full" alt="Google"/></div>
              <div className="bg-white p-4 rounded-xl flex justify-center h-16 font-bold text-3xl text-gray-800 items-center italic"> <img src="https://res.cloudinary.com/dlnpna6xe/image/upload/v1773142176/clutch_ou2rhv.png" alt="clutch"  width={270} /> </div>
              <div className="bg-white p-4 rounded-xl flex justify-center h-16 font-bold text-3xl text-green-500 items-center"> <img src="https://res.cloudinary.com/dlnpna6xe/image/upload/v1773142407/trustPilot_etujou.png" alt="trustPilot" width={270} /> </div>
            </div>
          </div>

          {/* Right Side Form */}
          <div className="space-y-6">
            <h3 className="text-white text-2xl font-bold leading-tight">
              Please fill in the form and let's chat understand how we can help you better
            </h3>
            <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input type="text" placeholder="First name*" className="bg-blue-400/40 border-none rounded-lg p-4 text-white placeholder-white/70 focus:ring-2 focus:ring-white outline-none" />
              <input type="text" placeholder="Last name*" className="bg-blue-400/40 border-none rounded-lg p-4 text-white placeholder-white/70 focus:ring-2 focus:ring-white outline-none" />
              <div className="flex gap-2">
                <select className="bg-blue-400/40 border-none rounded-lg p-4 text-white outline-none w-24">
                   <option>🇺🇸</option>
                </select>
                <input type="tel" placeholder="Phone*" className="bg-blue-400/40 border-none rounded-lg p-4 text-white placeholder-white/70 flex-grow outline-none" />
              </div>
              <input type="email" placeholder="Email*" className="bg-blue-400/40 border-none rounded-lg p-4 text-white placeholder-white/70 outline-none" />
              <select className="bg-blue-400/40 border-none rounded-lg p-4 text-white outline-none md:col-span-2">
                <option>Services*</option>
                <option>BigCommerce Development</option>
                <option>Platform Migration</option>
              </select>
              <textarea placeholder="Message*" rows="4" className="bg-blue-400/40 border-none rounded-lg p-4 text-white placeholder-white/70 outline-none md:col-span-2"></textarea>
              <button className="md:col-span-2 bg-white text-blue-600 font-bold py-4 rounded-full hover:bg-gray-100 transition-all flex justify-center items-center gap-2">
                let's connect →
              </button>
            </form>
          </div>
        </div>

        {/* Footer Links Section */}
        <footer className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-16 border-b border-gray-100">
          <div className="space-y-4">
            <div className="flex items-center gap-2 font-bold text-xl text-blue-700">
               <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-white"> <img src="https://res.cloudinary.com/dlnpna6xe/image/upload/v1773058615/kds_new_qbyaix.png" alt="kds"/> </div>
               Kushel Digi
            </div>
            <p className="text-sm text-gray-500">Phone: +1-585-566-2070</p>
            <p className="text-sm text-gray-500">Email: info@kusheldigi.com</p>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="text-sm text-gray-500 space-y-2">
              <li>Home</li><li>About</li><li>Service</li><li>Portfolio</li><li>Contact Us</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Our Services</h4>
            <ul className="text-sm text-gray-500 space-y-2">
              <li>Store Development & Setup</li>
              <li>Custom Theme Development</li>
              <li>BigCommerce B2B Development</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Follow us</h4>
            <div className="flex gap-4">
               <Instagram size={20} className="text-gray-400 hover:text-blue-600 cursor-pointer" />
               <Linkedin size={20} className="text-gray-400 hover:text-blue-600 cursor-pointer" />
               <Facebook size={20} className="text-gray-400 hover:text-blue-600 cursor-pointer" />
               <Twitter size={20} className="text-gray-400 hover:text-blue-600 cursor-pointer" />
            </div>
          </div>
        </footer>

        {/* Bottom Bar & Back to Top */}
        <div className="py-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-400">@2025 Kusheldigi. All Rights Reserved.</p>
          <button 
            onClick={scrollToTop}
            className="bg-blue-600 text-white px-8 py-3 rounded-full font-bold flex items-center gap-2 hover:bg-blue-700 transition-all shadow-lg"
          >
            Back to top <ChevronUp size={18} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default FooterSection;