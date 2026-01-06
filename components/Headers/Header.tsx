import { BiPhone } from "react-icons/bi"
import { FiPhoneOutgoing } from "react-icons/fi";
import { IoLogoAndroid } from "react-icons/io5";

export default function Header() {
  return (
    <header className="bg-blue-700 text-white text-sm">
      <div className="max-w-7xl mx-auto px-4 py-2 flex justify-between items-center">
        
        {/* Left Section */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3">
            <FiPhoneOutgoing />
            <span>9802334171</span>

          </div>

          <div className="flex items-center gap-2">
           
            <span>Koteshwor, Kathmandu</span>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4">
             <IoLogoAndroid />
          <span className="hidden sm:inline">Download our App</span>

          <div className="flex items-center gap-3">
            
          </div>
        </div>

      </div>
    </header>
  );
}
