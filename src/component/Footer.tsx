import React from "react";

const Footer = () => {
  return (
    <footer className="bg-green-950 text-green-100">
      <div className="max-w-7xl mx-auto px-6 py-12">

        {/* TOP SECTION */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* BRAND */}
          <div>
            <h2 className="text-3xl font-bold text-lime-400">
              EV Ride
            </h2>
            <p className="text-sm text-green-300 mt-3 leading-relaxed">
              Smart electric mobility for a cleaner, greener future.
              Affordable rides, trusted drivers, zero emissions.
            </p>
          </div>

          {/* COMPANY */}
          <div>
            <h3 className="text-lg font-semibold text-lime-400 mb-4">
              Company
            </h3>
            <ul className="space-y-2 text-sm text-green-300">
              <li className="hover:text-lime-300 cursor-pointer">About Us</li>
              <li className="hover:text-lime-300 cursor-pointer">Careers</li>
              <li className="hover:text-lime-300 cursor-pointer">Blog</li>
            </ul>
          </div>

          {/* SERVICES */}
          <div>
            <h3 className="text-lg font-semibold text-lime-400 mb-4">
              Services
            </h3>
            <ul className="space-y-2 text-sm text-green-300">
              <li link className="hover:text-lime-300 cursor-pointer">Book a Ride</li>
              <li className="hover:text-lime-300 cursor-pointer">Become a Rider</li>
              <li className="hover:text-lime-300 cursor-pointer">EV Fleet</li>
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="text-lg font-semibold text-lime-400 mb-4">
              Contact
            </h3>
            <ul className="space-y-2 text-sm text-green-300">
              <li>📍 India</li>
              <li>📧 support@evride.com</li>
              <li>📞 +91 98765 43210</li>
            </ul>
          </div>

        </div>

        {/* DIVIDER */}
        <div className="border-t border-green-800 my-8"></div>

        {/* BOTTOM BAR */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-lime-400">
          <p>
            © {new Date().getFullYear()} EV Ride. All rights reserved.
          </p>

          <p>
           Made with ❤️ by Ishant Pathak
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
