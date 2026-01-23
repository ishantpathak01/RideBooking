import React from "react";
import { FaCheckCircle } from "react-icons/fa";
import { motion } from "framer-motion";

const AboutUs = ({ imgWidth = "400px", imgHeight = "400px", imgClass = "" }) => {
  return (
    <section id="about" className="bg-gray-300 min-h-screen py-12">
      <div className="bg-lime-800 rounded-xl shadow-lg w-full max-w-7xl mx-auto p-8 mt-[100px] flex flex-col 
      md:flex-row gap-6 h-[500px]">
        {/* Text Section */}
        <div className="md:w-1/2 text-gray-100 overflow-y-auto">
          <h2 className="text-4xl md:text-4xl font-bold mb-3 text-yellow-400 font-serif">
            About ElectroRide
          </h2>
          <p className="mb-3 text-2xl md:text-base leading-relaxed font-serif">
            ElectroRide is a modern platform dedicated to making{" "}
            <strong>electric vehicle mobility easy, fast, and eco-friendly</strong>.
          </p>
          <p className="mb-4 text-sm md:text-base leading-relaxed font-serif">
            Customers enjoy convenient and affordable rides, while riders have opportunities to{" "}
            <strong>earn money by driving EVs</strong> with flexible schedules.
          </p>
          <ul className="space-y-2 text-xl font-serif">
            {[
              "Quick and easy ride booking",
              "Eco-friendly electric vehicles",
              "Flexible earning opportunities for riders",
              "Safe and verified rides",
              "Real-time ride tracking",
            ].map((item, index) => (
              <li key={index} className="flex items-center gap-2">
                <FaCheckCircle className="text-green-400" /> {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Image Section with controllable size */}
        <div
          className={`flex  ml-40 mt-5  items-center ${imgClass}`}
          style={{ width: imgWidth, height: imgHeight }}
        >
          <img
            src="/Static/logo/EV3--.png"
            alt="ElectroRide Illustration"
            className="w-full h-full object-contain rounded-lg shadow-md"
          />
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
