import Link from "next/link";
import Image from "next/image";
import { FaFacebook } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-black text-gray-400 px-20 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

       
     
          {/* Logo */}
          <div className="flex flex-col">
          <Link href="logo/" className="flex items-center gap-2">
            <Image src="/images/logo.jpg" alt="Baby Care Logo" width={40} height={40} />
            <div className="leading-tight">
              <h1 className="text-lg font-bold text-blue-700">
                BABYCARE
              </h1>
              <p className="text-[11px] text-green-600">
                SHOP · TRACK · CARE · GROW
              </p>
            </div>
            </Link>
            <div>
          <p className="mt-4 text-sm leading-6 max-w-sm">
            A complete baby care platform offering genuine products, smart
            health tools, vaccination tracking, and trusted guidance for
            modern parents.
          </p>

          <div className="flex gap-3 mt-4">
            <span className="w-9 h-9 flex items-center justify-center rounded-full bg-blue-900 text-white cursor-pointer">
              <FaFacebook />
            </span>
            <span className="w-9 h-9 flex items-center justify-center rounded-full bg-blue-900 text-white cursor-pointer">
              <FaFacebook />
            </span>
            <span className="w-9 h-9 flex items-center justify-center rounded-full bg-blue-900 text-white cursor-pointer">
              <FaFacebook />
            </span>
          </div>
        </div>
          
          </div>
          

        {/* Services */}
        <div>
          <h4 className="text-white font-semibold mb-4">Services</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="#">Customized Vaccination Schedules</Link></li>
            <li><Link href="#">Babycare Tips from Experts</Link></li>
            <li><Link href="#">Marketplace</Link></li>
            <li><Link href="#">Health Centers</Link></li>
            <li><Link href="#">Pediatricians</Link></li>
          </ul>
        </div>

        {/* Shop Categories */}
        <div>
          <h4 className="text-white font-semibold mb-4">Shop Categories</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="#">Health & Safety</Link></li>
            <li><Link href="#">Baby Gear & Travel</Link></li>
            <li><Link href="#">Toys & Learnings</Link></li>
            <li><Link href="#">Bedding & Sleeping</Link></li>
            <li><Link href="#">Clothing & Accessories</Link></li>
            <li><Link href="#">Skincare and Hygiene</Link></li>
            <li><Link href="#">Diapers & Changings</Link></li>
            <li><Link href="#">Feeding & Nutritions</Link></li>
          </ul>
        </div>

        {/* Policies */}
        <div>
          <h4 className="text-white font-semibold mb-4">Policies</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="#">Privacy Policy</Link></li>
            <li><Link href="#">Terms & Conditions</Link></li>
            <li><Link href="#">Orders & Refunds</Link></li>
          </ul>
        </div>

      </div>


    </footer>
  );
}

    
