import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const Banner = () => {
  return (
    <Swiper
      modules={[Autoplay, Pagination, Navigation]}
      autoplay={{
        delay: 3000,
        disableOnInteraction: false,
      }}
      loop={true}
      pagination={{ clickable: true }}
      navigation
      className="h-[600px] mt-[-12px]"
    >
      {/* Slide 1 */}
      <SwiperSlide>
        <div
          className="h-[600px] bg-cover bg-center flex items-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1600')",
          }}
        >
          <div className="max-w-7xl mx-auto px-6 text-white">
            <h1 className="text-6xl font-bold">
              Fast & Easy <br /> Personal Loan
            </h1>

            <p className="mt-5 text-xl max-w-xl">
              Get instant loan approval with minimum documentation.
            </p>

            <button className="mt-8 px-7 py-3 bg-blue-600 rounded-lg hover:bg-blue-700">
              Apply Now
            </button>
          </div>
        </div>
      </SwiperSlide>

      {/* Slide 2 */}
      <SwiperSlide>
        <div
          className="h-[600px] bg-cover bg-center flex items-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?w=1600')",
          }}
        >
          <div className="max-w-7xl mx-auto px-6 text-white">
            <h1 className="text-6xl font-bold">
              Home Loan <br /> With Lowest Interest
            </h1>

            <p className="mt-5 text-xl max-w-xl">
              Own your dream home with flexible EMI options.
            </p>

            <button className="mt-8 px-7 py-3 bg-yellow-500 rounded-lg hover:bg-yellow-600">
              Explore
            </button>
          </div>
        </div>
      </SwiperSlide>

      {/* Slide 3 */}
      <SwiperSlide>
        <div
          className="h-150 bg-cover bg-center flex items-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=1600')",
          }}
        >
          <div className="max-w-7xl mx-auto px-6 text-white">
            <h1 className="text-6xl font-bold">
              Secure Your Future <br /> With Investment Plans
            </h1>

            <p className="mt-5 text-xl max-w-xl">
              Trusted financial solutions for every stage of life.
            </p>

            <button className="mt-8 px-7 py-3 bg-green-600 rounded-lg hover:bg-green-700">
              Learn More
            </button>
          </div>
        </div>
      </SwiperSlide>
    </Swiper>
  );
};

export default Banner;