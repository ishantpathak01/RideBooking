import React, { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-gradient-to-r from-green-800 to-teal-600 text-white shadow-lg z-50">
      
      {/* FULL WIDTH CONTENT */}
      <div className="w-full px-6 md:px-12 py-4 flex justify-between items-center relative">
        
        {/* LOGO */}
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-lg flex items-center justify-center shadow-md">
            <img
              src="/Static/logo/extended_1_07.jpg"
              alt="ElectroRide Logo"
              className="w-9 h-9 object-contain rounded-lg"
            />
          </div>
          <span className="text-2xl md:text-3xl font-bold tracking-wide cursor-pointer hover:text-teal-300 transition-colors">
            ElectroRide
          </span>
        </div>

        {/* CENTER MOVING GIF */}
        <div className="absolute left-1/2 transform -translate-x-1/2 mt-3">
          <img
            src="/Static/logo/Scooty-.gif"
            alt="Running Scooty"
            className="h-40 animate-run"
          />
        </div>

        {/* DESKTOP LINKS */}
        <div className="hidden md:flex items-center gap-8 font-serif">

          <Link to="/Home" className="flex items-center gap-2 hover:text-teal-300 font-medium">
            <img src="/Static/Img/home.png" alt="Home" className="w-5 h-5" />
            Home
          </Link>

          <Link to="/Aboutus" className="flex items-center gap-2 hover:text-teal-300 font-medium">
            <img src="/Static/Img/info.png" alt="About" className="w-5 h-5" />
            About
          </Link>

          <Link to="/Contactus" className="flex items-center gap-2 hover:text-teal-300 font-medium">
            <img src="/Static/Img/customer-service.png" alt="Contact" className="w-5 h-5" />
            Contact
          </Link>

        </div>

        {/* MOBILE HAMBURGER */}
        <div className="md:hidden">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-white text-3xl"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`md:hidden fixed top-[72px] left-0 w-full bg-gradient-to-b from-green-800 to-teal-600 transition-transform duration-300 ${
          menuOpen ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="flex flex-col items-center space-y-4 py-6">
          <Link to="/Home" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/Rides" onClick={() => setMenuOpen(false)}>Rides</Link>
          <Link to="/Pricing" onClick={() => setMenuOpen(false)}>Pricing</Link>
          <Link to="/Aboutus" onClick={() => setMenuOpen(false)}>About</Link>
          <Link to="/Contactus" onClick={() => setMenuOpen(false)}>Contact</Link>
        </div>
      </div>

      {/* Tailwind custom animation for running GIF */}
      <style>
        {`
          @keyframes run {
            0% { transform: translateX(-20px); }
            50% { transform: translateX(20px); }
            100% { transform: translateX(-20px); }
          }
          .animate-run {
            animation: run 2s linear infinite;
          }
        `}
      </style>
    </nav>
  );
};

export default Navbar;
