import Image from "next/image";
import { FaStar } from "react-icons/fa";

export default function Testimonial() {
  return (
    <section className="w-full bg-white py-12 px-4 ">
      <div className="max-w-7xl mx-auto border  rounded-lg overflow-hidden grid grid-cols-1 md:grid-cols-2">
        
        {/* Left Image */}
        <div className="relative h-[300px]  md:h-full ">
          <Image
            src="/images/mother-baby-care1.jpg" 
            alt="Baby care"
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Right Content */}
        <div className="p-8 flex flex-col justify-center">
          <div className="flex gap-2">
          <FaStar className="text-yellow-500"/>
          <FaStar className="text-yellow-500"/>
          <FaStar className="text-yellow-500"/>
          <FaStar className="text-yellow-500"/>
          </div>
          {/* Text */}
          <p className="text-gray-600 text-sm leading-relaxed mb-4 font-serif">
            As a new parent, this platform has been a lifesaver.  
            From baby essentials to vaccination reminders and nearby healthcare centers, everything I need is in one place.  
            It truly makes parenting easier and stress-free.
          </p>

          {/* Writer */}
          <p className="font-semibold text-gray-800 mb-6">
            — Sarita Bhagat
          </p>

          {/* Navigation Arrows */}
          <div className="flex gap-3">
            <button className="w-8 h-8 rounded-full border flex items-center justify-center hover:bg-gray-100 bg-black ">
              ‹
            </button>
            <button className="w-8 h-8  rounded-full border flex items-center justify-center hover:bg-gray-100 bg-black ">
              ›
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
