import Link from "next/link";
import { Search, ShoppingCart } from "lucide-react";
import React from "react";
import Image from 'next/image';




export default function Navbar() {
  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex h-16 items-center justify-between">

          {/* Logo */}
          <Link href="logo/" className="flex items-center gap-2">
            <Image src="/images/logo.jpg" alt="Baby Care Logo" width={40} height={40} />
            <div className="leading-tight">
              <h1 className="text-lg font-bold text-blue-600">
                BABYCARE
              </h1>
              <p className="text-[11px] text-gray-500">
                SHOP · TRACK · CARE · GROW
              </p>
            </div>
          </Link>

          {/* Navigation Links */}
          <ul className="hidden md:flex items-center gap-8 text-gray-600 font-medium">
            <li>
              <Link href="" className="hover:text-blue-600">
                Shop
              </Link>
            </li>
            <li>
              <Link href="" className="hover:text-blue-600">
                Health Centers
              </Link>
            </li>
            <li>
              <Link
                href=""
                className="hover:text-blue-600"
              >
                Vaccination Schedule
              </Link>
            </li>
            <li>
              <Link href="" className="hover:text-blue-600">
                Tips
              </Link>
            </li>
          </ul>

          {/*Right Section*/}
          <div className="flex items-center gap-5">
            <button aria-label="Search">
              <Search className="w-5 h-5 text-gray-600 hover:text-blue-600" />
            </button>

            <Link href="" aria-label="Cart">
              <ShoppingCart className="w-5 h-5 text-gray-600 hover:text-blue-600" />
            </Link>

            <Link
              href="/login"
              className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
            >
              Login | Sign Up
            </Link>
          </div>
           


         

        </div>
      </div>
    </nav>
  );
};







































































 

          