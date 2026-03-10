import React from "react";
import { Check, Flame } from "lucide-react";

const PricingCard = ({ title, price, deposit, features }) => (
  <div className="group relative flex flex-col p-8 rounded-xl overflow-hidden w-full max-w-sm mx-auto transition-all duration-300 bg-white border border-gray-200 shadow-lg hover:ring-4 hover:ring-blue-600 hover:scale-105">

    <div className="absolute top-0 left-0 right-0 -translate-y-1/2 bg-blue-600 text-white text-xs font-bold py-2 rounded-t-xl flex justify-center items-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300">
      <Flame size={14} /> RECOMMENDED
    </div>

    <div className="mb-8">
      <h3 className="text-2xl font-bold text-gray-900 mb-4">{title}</h3>

      <p className="text-sm text-gray-500 mb-6 leading-relaxed">
        {title === "Essential Plan" &&
          "Get a fully customized store setup with seamless Fixpoint integration and built on the power of BigCommerce."}
        {title === "Growth Plan" &&
          "Take advantage of our best design and user experience. Full of features that have proven to convert more shoppers into buyers."}

        {title === "Pro Plan" &&
          "Take our best theme to the next level by adding integrations to third party apps like Fixpoint, Judge.me, Smile.io and more."}
      </p>

      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-gray-100 pb-2">
          <span className="text-3xl font-bold">${price}</span>
          <span className="text-xs font-medium text-gray-400">
            Total Project Cost
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-gray-700">${deposit}</span>
          <span className="text-xs font-medium text-gray-400">
            Deposit Due at Sign Up
          </span>
        </div>
      </div>
    </div>

    <div className="flex-grow space-y-4 mb-8">
      <p className="font-bold text-gray-900">Features :</p>

      {features.map((feature, index) => (
        <div key={index} className="flex items-start gap-3">
          <Check className="text-green-500 mt-1 shrink-0" size={16} />
          <span className="text-sm text-gray-600 leading-tight">{feature}</span>
        </div>
      ))}
    </div>

    <button className="w-full py-4 rounded-full font-bold bg-blue-600 text-white hover:bg-blue-700 transition-all flex justify-center items-center gap-2">
      GET STARTED TODAY
      <span className="text-xl">→</span>
    </button>
  </div>
);

const PricingPackages = () => {
  const commonFeatures = [
    "Our custom designed theme optimized for conversion",
    "Optimized policy pages (privacy, cookie, terms of use, shipping, and returns)",
    "Customized to match your unique brand and company",
    "Three content pages optimized with AI to communicate your message while engaging your customers",
    "All shipping rules setup for you",
    "All tax rules setup for you",
  ];

  const plans = [
    {
      title: "Essential Plan",
      price: "3,500",
      deposit: "1,750",
      features: commonFeatures,
    },
    {
      title: "Growth Plan",
      price: "4,500",
      deposit: "2,250",
      features: commonFeatures,
    },
    {
      title: "Pro Plan",
      price: "6,500",
      deposit: "3,250",
      features: commonFeatures,
    },
  ];

  return (
    <section className="bg-white py-20 overflow-x-hidden">
      <div className=" mx-auto">
        
        <div className="bg-[#7058e8] py-16 text-center mb-20 rounded-lg">
          <h2 className="text-white text-3xl md:text-5xl font-bold mb-4">
            Ready to take your e-commerce business to the next level?
          </h2>

          <p className="text-white/80 text-lg mb-8">
            Let's build your dream BigCommerce store today!
          </p>

          <button className="bg-white text-blue-600 px-8 py-3 rounded-full font-bold flex items-center gap-2 mx-auto hover:bg-gray-100 transition-all">
            GET STARTED NOW →
          </button>
        </div>

        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900">Our Packages</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <PricingCard key={index} {...plan} />
          ))}
        </div>

      </div>
    </section>
  );
};

export default PricingPackages;