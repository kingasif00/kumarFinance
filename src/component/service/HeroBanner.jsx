import React from "react";
import heroBanner from "../../assets/images/service.webp";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const HeroBanner = () => {
  return (
    <>
      <section id="heroBanner" className="-mt-4">
        <div className="relative h-[550px] md:h-[650px] overflow-hidden">
          {/* Background Image */}
          <img
            src={heroBanner}
            alt="Kumar Finance Services"
            className="w-full h-full object-cover"
          />

          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/60"></div>

          {/* Content */}
          <div className="absolute inset-0 flex items-center">
            <div className="max-w-7xl mx-auto w-full px-6">
              {/* Breadcrumb */}
              <div className="flex items-center gap-2 text-sm md:text-base text-gray-200 mb-5">
                <Link to="/" className="hover:text-yellow-400 transition">
                  Home
                </Link>

                <span>/</span>

                <span className="text-yellow-400">Services</span>
              </div>

              {/* Small Heading */}
              <p className="uppercase tracking-[4px] text-green-400 font-semibold mb-3">
                Kumar Finance
              </p>

              {/* Main Heading */}
              <h1 className="text-4xl md:text-6xl font-extrabold leading-tight text-white">
                Our <span className="text-yellow-400">Services</span>
              </h1>

              {/* Description */}
              <p className="mt-6 text-lg md:text-xl text-gray-200 max-w-2xl leading-8">
                Your trusted financial partner providing fast, secure, and
                hassle-free loan solutions. Whether it's a Home Loan, Personal
                Loan, Business Loan, or Car Loan, we make financing simple and
                transparent.
              </p>

              {/* Buttons */}
              <div className="mt-8 flex flex-wrap gap-4">
                <button
                  className="bg-green-500 hover:bg-green-600
            text-white font-semibold px-8 py-4 rounded-xl
            transition duration-300 shadow-xl hover:scale-105"
                >
                  Apply Now
                </button>

                <Link
                  to="/contact"
                  className="border-2 border-white
            text-white px-8 py-4 rounded-xl
            hover:bg-white hover:text-blue-900
            transition duration-300 flex items-center gap-2"
                >
                  Contact Us
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default HeroBanner;
