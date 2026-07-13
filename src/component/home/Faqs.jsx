import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const Faqs = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      question: "Who can apply for a personal loan?",
      answer:
        "Any salaried or self-employed individual who meets the bank's eligibility criteria can apply for a personal loan.",
    },
    {
      question: "What documents are required for a loan?",
      answer:
        "Generally, you need Aadhaar Card, PAN Card, Address Proof, Income Proof, Bank Statement, and Passport Size Photograph.",
    },
    {
      question: "How long does loan approval take?",
      answer:
        "Most loan applications are approved within 24 to 48 hours after successful document verification.",
    },
    {
      question: "Can I repay my loan before the tenure ends?",
      answer:
        "Yes. Most banks allow prepayment or foreclosure, although some may charge a small pre-closure fee.",
    },
    {
      question: "What is the minimum credit score required?",
      answer:
        "A credit score of 700 or above is generally preferred for faster approval and better interest rates.",
    },
    {
      question: "Is there any processing fee?",
      answer:
        "Yes. Processing fees vary depending on the lender and the type of loan selected.",
    },
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="py-8 bg-slate-50 mx-15 rounded-md">
      <div className="max-w-5xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-12">
          <span className="text-blue-600 font-semibold uppercase tracking-widest">
            FAQ
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3">
            Frequently Asked Questions
          </h2>

          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Find answers to the most common questions about loans, eligibility,
            documentation, approval process and repayment.
          </p>
        </div>

        {/* FAQ Cards */}
        <div className="space-y-5">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md border border-gray-200 overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex justify-between items-center p-6 text-left hover:bg-gray-50 transition"
              >
                <h3 className="text-lg font-semibold text-gray-800">
                  {faq.question}
                </h3>

                <ChevronDown
                  className={`transition-transform duration-300 ${
                    activeIndex === index ? "rotate-180 text-blue-600" : ""
                  }`}
                />
              </button>

              <div
                className={`transition-all duration-300 overflow-hidden ${
                  activeIndex === index
                    ? "max-h-60 opacity-100"
                    : "max-h-0 opacity-0"
                }`}
              >
                <div className="px-6 pb-6 text-gray-600 leading-7">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Faqs;