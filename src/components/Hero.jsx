import React from "react";
import { Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

function Hero() {
  return (
    <section
      className="w-full min-h-screen bg-cover bg-center flex items-center relative"
    >
      <div className="inset-0 bg-[#123E3C] absolute"></div>
      <img src="https://res.cloudinary.com/dlnpna6xe/image/upload/v1773123727/imageL_yi2eys.svg" alt="" className="absolute"/>
      <div className="relative max-w-7xl mx-auto grid md:grid-cols-2 gap-10 px-8 py-16 items-center">

        <div className="text-white">

          <h1 className="text-5xl font-bold leading-snug">
            Custom{" "}
            <span className="bg-yellow-400 text-black px-2 rounded">
              BigCommerce
            </span>
            <br />
            Development | Scalable,
            <br />
            Secure & Conversion-Driven
          </h1>

          <p className="mt-6 text-gray-200 max-w-lg">
            From stunning store designs to seamless integrations, we help
            businesses like yours unlock the full potential of BigCommerce for
            faster growth and higher sales.
          </p>

          <div className="flex gap-4 mt-8">

            <button className="flex items-center gap-2 bg-white text-black px-3 py-4 rounded-full shadow">
              <img src="https://res.cloudinary.com/dlnpna6xe/image/upload/v1773119189/telephone_xj3ikg.png" alt="telephone" width={25}/>
              +1-585-566-2070
            </button>

            <button className="flex items-center gap-2 bg-green-500 text-white px-9 py-4 rounded-full">
              <FaWhatsapp size={20}/>
              Whatsapp
            </button>

          </div>
        </div>

        
        <div className="relative w-full">
          <div className="absolute bg-yellow-400 h-[190px] w-[77%] top-[-7px] right-[-12px]  rounded-2xl"></div>
          <div className="relative bg-white rounded-2xl shadow-xl p-6 ml-40 max-w-md">

          <h2 className="text-lg font-semibold text-center mb-4">
            Looking for <b>E-Commerce</b> Development Services?
          </h2>

          <input
            type="text"
            placeholder="Full Name"
            className="w-full border p-3 rounded mb-3"
          />

          <input
            type="email"
            placeholder="Email*"
            className="w-full border p-3 rounded mb-3"
          />

          <div className="flex gap-3 mb-3">
            <input
              type="text"
              placeholder="USA (+1)"
              className="w-1/3 border p-3 rounded"
            />
            <input
              type="text"
              placeholder="Mobile Number"
              className="w-2/3 border p-3 rounded"
            />
          </div>

          <select className="w-full border p-3 rounded mb-3">
            <option>Services</option>
            <option>Web Development</option>
            <option>Ecommerce Development</option>
          </select>

          <textarea
            placeholder="To help us understand better, enter a brief description about your project."
            className="w-full border p-3 rounded mb-4"
            rows="3"
          />

          <button className="w-full bg-blue-600 text-white py-3 rounded-full font-semibold">
            SUBMIT
          </button>
        </div>
        </div>
      </div>
      
    </section>
  );
}

export default Hero;