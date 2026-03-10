import React from "react";

function PartnerSection() {
  return (
    <section className="bg-gray-100 py-10 max-w-7xl mx-auto my-10">
      <div className="px-6 flex flex-col md:flex-row items-center justify-between gap-6">

        <h2 className="text-4xl font-semibold text-gray-800 ml-10">
          Award-winning Agency <br /> Partner
        </h2>

        <div className="flex items-center gap-8">

          <img
            src="/certified.png"
            alt="Certified Partner"
            className="h-15"
          />

          <img
            src="/bigcommerce.png"
            alt="BigCommerce Partner"
            className="h-15"
          />

        </div>

      </div>
    </section>
  );
}

export default PartnerSection;