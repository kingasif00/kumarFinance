import React from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";
import hdfc from "../../assets/images/hdfc.png";
import sbi from "../../assets/images/sbi.png";
import axis from "../../assets/images/axis.png";
import icici from "../../assets/images/icici2.png";
import kotak from "../../assets/images/kotak.png";
import yesbank from "../../assets/images/yesbank2.png";
import bob from "../../assets/images/bob.png";
import pnb from "../../assets/images/pnb.png";



const banks = [
  hdfc,
  sbi,
  axis,
  icici,
  kotak,
  yesbank,
  bob,
  pnb,
  
];

const KeyFeatures = () => {
  return (
    <section className="py-8 my-2 bg-slate-50 md:mx-15 lg:mx-15 mx-2 rounded-md">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-14">

          <span className="text-blue-600 font-semibold uppercase tracking-wider">
            Trusted Partners
          </span>

          <h1 className="text-4xl md:text-5xl font-bold mt-3">
            Explore Our Personal Loan
            <br />
            Lending Partners
          </h1>

          <p className="text-gray-500 mt-5 max-w-2xl mx-auto">
            We work with India's leading banks and NBFCs to provide
            competitive interest rates and quick loan approvals.
          </p>

        </div>

        <Swiper
          modules={[Autoplay]}
          spaceBetween={30}
          loop={true}
          autoplay={{
            delay: 2000,
            disableOnInteraction: false,
          }}
          breakpoints={{
            320: {
              slidesPerView: 2,
            },
            640: {
              slidesPerView: 3,
            },
            768: {
              slidesPerView: 4,
            },
            1024: {
              slidesPerView: 5,
            },
            1280: {
              slidesPerView: 6,
            },
          }}
        >
          {banks.map((bank, index) => (
            <SwiperSlide key={index}>

              <div className="bg-white rounded-2xl shadow-md border border-gray-200 h-36 flex items-center justify-center hover:shadow-xl transition duration-300">

                <img
                  src={bank}
                  alt="Bank Logo"
                  className="w-36 object-contain transition duration-500"
                />

              </div>

            </SwiperSlide>
          ))}
        </Swiper>

      </div>

    </section>
  );
};

export default KeyFeatures;