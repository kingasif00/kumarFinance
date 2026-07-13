import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-gray-300">
      {/* Top Footer */}
      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* Company */}
        <div>
          <h2 className="text-3xl font-bold text-white">
            Kumar <span className="text-blue-500">Finance</span>
          </h2>

          <p className="mt-4 text-sm leading-7">
            Kumar Finance provides fast, secure and trusted financial
            solutions including Personal Loans, Business Loans, Home Loans
            and Vehicle Loans with quick approval and easy documentation.
          </p>

          <div className="flex gap-4 mt-6">
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-blue-600 hover:bg-blue-500 flex items-center justify-center duration-300"
            >
              <FaFacebookF />
            </a>

            <a
              href="#"
              className="w-10 h-10 rounded-full bg-pink-600 hover:bg-pink-500 flex items-center justify-center duration-300"
            >
              <FaInstagram />
            </a>

            <a
              href="#"
              className="w-10 h-10 rounded-full bg-sky-600 hover:bg-sky-500 flex items-center justify-center duration-300"
            >
              <FaTwitter />
            </a>

            <a
              href="#"
              className="w-10 h-10 rounded-full bg-blue-700 hover:bg-blue-600 flex items-center justify-center duration-300"
            >
              <FaLinkedinIn />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-5">
            Quick Links
          </h3>

          <ul className="space-y-3">
            <li>
              <a href="/" className="hover:text-blue-400 duration-300">
                Home
              </a>
            </li>

            <li>
              <a href="/about" className="hover:text-blue-400 duration-300">
                About Us
              </a>
            </li>

            <li>
              <a href="/services" className="hover:text-blue-400 duration-300">
                Services
              </a>
            </li>

            <li>
              <a href="/contact" className="hover:text-blue-400 duration-300">
                Contact Us
              </a>
            </li>

            <li>
              <a href="/enquiryform" className="hover:text-blue-400 duration-300">
                Apply Loan
              </a>
            </li>
          </ul>
        </div>

        {/* Loan Services */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-5">
            Loan Services
          </h3>

          <ul className="space-y-3">
            <li>✔ Personal Loan</li>
            <li>✔ Home Loan</li>
            <li>✔ Business Loan</li>
            <li>✔ Car Loan</li>
            <li>✔ Education Loan</li>
            <li>✔ Gold Loan</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-5">
            Contact Us
          </h3>

          <div className="space-y-5">

            <div className="flex gap-3">
              <FaMapMarkerAlt className="text-blue-500 mt-1" />
              <p>
                Kumar Finance,<br />
                Kalyan, Maharashtra, India
              </p>
            </div>

            <div className="flex gap-3">
              <FaPhoneAlt className="text-blue-500 mt-1" />
              <p>+91 98765 43210</p>
            </div>

            <div className="flex gap-3">
              <FaEnvelope className="text-blue-500 mt-1" />
              <p>info@kumarfinance.com</p>
            </div>

          </div>
        </div>

      </div>

      {/* Bottom Footer */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row justify-between items-center text-sm">

          <p>
            © {new Date().getFullYear()} Kumar Finance. All Rights Reserved.
          </p>

          <div className="flex gap-6 mt-3 md:mt-0">
            <a href="#" className="hover:text-blue-400">
              Privacy Policy
            </a>

            <a href="#" className="hover:text-blue-400">
              Terms & Conditions
            </a>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;