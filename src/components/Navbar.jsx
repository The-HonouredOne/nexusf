import React from 'react'
import nexuslogo1 from "../assets/nexuslogo1.png";

const Navbar = () => {
  return (
    <div>
      <nav className=" top-0 left-0 right-0 z-50 ">
        <div className="px-6 md:px-16 lg:px-24 py-4 flex justify-between items-center">
          <img src={nexuslogo1} alt="Nexus Logo" className="h-15" />
          {/* <div className="hidden md:flex space-x-8">
            <a href="#home" className="text-gray-700 hover:text-[#fd0000] transition">Home</a>
            <a href="#services" className="text-gray-700 hover:text-[#fd0000] transition">Services</a>
            <a href="#about" className="text-gray-700 hover:text-[#fd0000] transition">About</a>
            <a href="#contact" className="text-gray-700 hover:text-[#fd0000] transition">Contact</a>
          </div> */}
        </div>
      </nav>
    </div>
  )
}

export default Navbar
