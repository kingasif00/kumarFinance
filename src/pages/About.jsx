import React, { useState } from "react";
import { ShieldCheck, BadgeCheck, Users, Landmark } from "lucide-react";
import aboutImage from "../assets/images/about.webp";
import medicalLoan from "../assets/images/about2.webp";

const About = () => {
  const aboutSection = {
    heading: "Kumar Finance",
    image: medicalLoan,
    path: "/loan/medicalLoan",
    description:
      " We provide fast, secure and hassle-free loan solutions transparency and trust. Our mission is to help individuals and",
  };
  const Asif = true;
  return (
    <>
      <section className="relative h-[500px] overflow-hidden mt-[-8px]">
        {/* Background Image */}
        <img
          src={aboutSection.image}
          alt="About Kumar Finance"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-5">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            About{" "}
            <span className="text-yellow-400">{aboutSection.heading}</span>
          </h1>

          <p className="max-w-3xl text-lg md:text-xl text-gray-200 leading-8">
            {aboutSection.description}
          </p>

          <button className="mt-8 px-8 py-3 bg-yellow-400 text-black font-semibold rounded-xl hover:bg-yellow-300 transition duration-300">
            Learn More
          </button>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <img src={aboutImage} alt="" className="rounded-2xl shadow-2xl" />
          </div>

          <div>
            <h2 className="text-4xl font-bold mb-6">
              Your Trusted Loan Partner
            </h2>

            <p className="text-gray-600 leading-8 mb-6">
              Kumar Finance is committed to delivering reliable financial
              services with complete transparency. Whether you are looking for a
              Personal Loan, Home Loan, Business Loan or Vehicle Loan, we
              simplify the entire loan journey.
            </p>

            <div className="grid grid-cols-2 gap-5">
              <div className="flex items-center gap-3">
                <ShieldCheck className="text-green-500" />
                <span>100% Secure Process</span>
              </div>

              <div className="flex items-center gap-3">
                <BadgeCheck className="text-green-500" />
                <span>Lowest Interest</span>
              </div>

              <div className="flex items-center gap-3">
                <Users className="text-green-500" />
                <span>2500+ Happy Clients</span>
              </div>

              <div className="flex items-center gap-3">
                <Landmark className="text-green-500" />
                <span>20+ Banking Partners</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-100 py-20">
        <div className="max-w-7xl mx-auto px-5">
          <div className="grid md:grid-cols-2 gap-10">
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <h3 className="text-3xl font-bold text-blue-700 mb-4">
                Our Mission
              </h3>

              <p className="text-gray-600 leading-8">
                To provide simple, transparent and affordable financial
                solutions while ensuring customer satisfaction through quick
                approvals and excellent support.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg">
              <h3 className="text-3xl font-bold text-green-600 mb-4">
                Our Vision
              </h3>

              <p className="text-gray-600 leading-8">
                To become India's most trusted financial service provider by
                empowering individuals and businesses with accessible loans.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="bg-white shadow-xl rounded-xl p-8 text-center">
              <h2 className="text-5xl font-bold text-blue-700">2500+</h2>
              <p className="mt-2 text-gray-600">Happy Customers</p>
            </div>

            <div className="bg-white shadow-xl rounded-xl p-8 text-center">
              <h2 className="text-5xl font-bold text-green-600">20+</h2>
              <p className="mt-2 text-gray-600">Bank Partners</p>
            </div>

            <div className="bg-white shadow-xl rounded-xl p-8 text-center">
              <h2 className="text-5xl font-bold text-orange-500">10+</h2>
              <p className="mt-2 text-gray-600">Years Experience</p>
            </div>

            <div className="bg-white shadow-xl rounded-xl p-8 text-center">
              <h2 className="text-5xl font-bold text-red-500">99%</h2>
              <p className="mt-2 text-gray-600">Loan Approval</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-blue-900 py-20 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-5">
            Ready to Achieve Your Financial Goals?
          </h2>

          <p className="text-gray-300 mb-8">
            Get quick approval with minimum documentation and expert guidance.
          </p>

          <button className="bg-green-500 hover:bg-green-600 px-8 py-4 rounded-lg font-semibold text-lg transition">
            Apply Now
          </button>
        </div>
      </section>
      {/* <section>
        <div>
          <h1
            className={`p-5 rounded ${
              Asif
                ? "bg-amber-400 text-white text-2xl t"
                : "bg-red-400 text-white text-2xl"
            }`}
          >
            Mohammad asif
          </h1>
        </div>
      </section> */}
    </>
  );
};

export default About;
