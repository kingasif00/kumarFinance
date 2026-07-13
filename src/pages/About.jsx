import React from "react";
import { ShieldCheck, BadgeCheck, Users, Landmark } from "lucide-react";

const About = () => {
  return (
    <>
      <section className="bg-gradient-to-r from-blue-900 via-blue-700 to-green-600 py-20 text-white">
        <div className="max-w-7xl mx-auto px-5 text-center">

          <h1 className="text-5xl font-bold mb-5">
            About <span className="text-yellow-300">Kumar Finance</span>
          </h1>

          <p className="max-w-3xl mx-auto text-lg text-gray-200">
            We provide fast, secure and hassle-free loan solutions with
            transparency and trust. Our mission is to help individuals and
            businesses achieve their financial goals.
          </p>

        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 py-20">

        <div className="grid lg:grid-cols-2 gap-12 items-center">

          <div>
            <img
              src="https://images.unsplash.com/photo-1554224155-6726b3ff858f"
              alt=""
              className="rounded-2xl shadow-2xl"
            />
          </div>

          <div>

            <h2 className="text-4xl font-bold mb-6">
              Your Trusted Loan Partner
            </h2>

            <p className="text-gray-600 leading-8 mb-6">
              Kumar Finance is committed to delivering reliable financial
              services with complete transparency. Whether you are looking
              for a Personal Loan, Home Loan, Business Loan or Vehicle Loan,
              we simplify the entire loan journey.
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
    </>
  );
};

export default About;