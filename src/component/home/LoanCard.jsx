import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BadgeCheck } from "lucide-react";

const LoanCard = ({ loan }) => {
  return (
    <div className="group relative overflow-hidden rounded-3xl bg-white border border-gray-200 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-3">

      {/* Top Badge */}
      <div className="absolute top-4 left-4 z-10">
        <span className="bg-blue-600 text-white text-xs font-semibold px-4 py-1 rounded-full shadow-lg">
          Fast Approval
        </span>
      </div>

      {/* Image */}
      <div className="relative overflow-hidden">

        <img
          src={loan.image}
          alt={loan.title}
          className="w-full h-60 object-cover transition duration-700 group-hover:scale-110"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"></div>

        {/* Title on Image */}
        <div className="absolute bottom-5 left-5 text-white">
          <h2 className="text-2xl font-bold">
            {loan.title}
          </h2>
        </div>

      </div>

      {/* Content */}
      <div className="p-6">

        <p className="text-gray-600 leading-7">
          {loan.description}
        </p>

        {/* Features */}

        <div className="mt-5 space-y-3">

          <div className="flex items-center gap-2">
            <BadgeCheck size={18} className="text-green-500" />
            <span className="text-sm text-gray-700">
              Lowest Interest Rate
            </span>
          </div>

          <div className="flex items-center gap-2">
            <BadgeCheck size={18} className="text-green-500" />
            <span className="text-sm text-gray-700">
              Minimal Documentation
            </span>
          </div>

          <div className="flex items-center gap-2">
            <BadgeCheck size={18} className="text-green-500" />
            <span className="text-sm text-gray-700">
              Quick Loan Approval
            </span>
          </div>

        </div>

        {/* Bottom */}

        <div className="flex justify-between items-center mt-8">

          <div>
            <p className="text-sm text-gray-500">
              Starting From
            </p>

            <h3 className="text-blue-600 text-2xl font-bold">
              8.5%*
            </h3>
          </div>

          <Link to={loan.path}>
            <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-semibold transition-all duration-300">
              Apply
              <ArrowRight size={18} />
            </button>
          </Link>

        </div>

      </div>

    </div>
  );
};

export default LoanCard;