import React from "react";
import homeLoan from "../../assets/images/homeloan.jpg";
import buisnessLoan from "../../assets/images/buisnessloan2.png"
import personalLoan from "../../assets/images/personalloan.webp"
import educationLoan from "../../assets/images/educationloan.jpg"
import vehicleLoan from "../../assets/images/vehicleloan.png"
import agriLoan from "../../assets/images/agriloan.jpg"
import medicalLoan from "../../assets/images/medicalloan.webp"
import { Link } from "react-router-dom";
import LoanCard from "./LoanCard";
const LoanCategory = () => {

  const loans = [
    {
      title: "Home Loan",
      image: homeLoan,
      path: "/loan/homeLoan",
      description:
        "Get your dream home with attractive interest rates and quick approval."
    },

    {
      title: "Business Loan",
      image: buisnessLoan,
      path: "/loan/buisnessLoan",
      description:
        "Grow your business with flexible financing and minimal documentation."
    },

    {
      title: "Personal Loan",
      image: personalLoan,
      path: "/loan/personalLoan",
      description:
        "Fulfil your personal financial needs with instant loan approval."
    },

    {
      title: "Education Loan",
      image: educationLoan,
      path: "/loan/educationLoan",
      description:
        "Support your higher education with affordable repayment plans."
    },

    {
      title: "Vehicle Loan",
      image: vehicleLoan,
      path: "/loan/vehicleLoan",
      description:
        "Drive your dream vehicle with low EMI and easy approval."
    },

    {
      title: "Agriculture Loan",
      image: agriLoan,
      path: "/loan/agriLoan",
      description:
        "Empower your farming journey with hassle-free agricultural finance."
    },

    {
      title: "Medical Loan",
      image: medicalLoan,
      path: "/loan/medicalLoan",
      description:
        "Manage emergency medical expenses without financial stress."
    }
  ];

  return (
    <section className="bg-gray-50 py-20">

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-14">

          <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
            Loan Categories
          </h1>

          <p className="text-gray-500 mt-4 max-w-2xl mx-auto text-lg">
            Find the perfect loan solution designed to meet your personal,
            business, education and financial goals.
          </p>

        </div>

        {/* Cards */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {loans.map((loan, index) => (
            <LoanCard key={index} loan={loan} />
          ))}

        </div>

      </div>

    </section>
  );
};

export default LoanCategory;
