import React from "react";
import { Phone } from "lucide-react";

function TopBar() {
  return (
    <div className="w-full">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        <div className="flex items-center gap-3">
          <img src="https://res.cloudinary.com/dlnpna6xe/image/upload/v1773124602/KDS_Image_qgvqqo.png" alt="logo" width={220} />
        </div>

        <div className="flex items-center gap-4">
          
          <button className="flex items-center gap-2 bg-blue-500 text-white px-5 py-3 rounded-full hover:bg-blue-600 transition">
            <Phone size={25}/>
            CALL NOW
          </button>

          <button className="border border-blue-500 text-blue-500 px-5 py-3 px-7 rounded-full hover:bg-blue-50 transition font-semibold">
            Book Free Consultation
          </button>

          {/* <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nobis, quod!</p> */}

        </div>
      </div>
    </div>
  );
}

export default TopBar;