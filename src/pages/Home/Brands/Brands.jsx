import "swiper/css";
import { Swiper, SwiperSlide } from "swiper/react";
import casio from "../../../assets/brands/casio.png";
import moonstar from "../../../assets/brands/moonstar.png";
import randstad from "../../../assets/brands/randstad.png";
import start_people from "../../../assets/brands/start_people.png";
import amazonVec from "../../../assets/brands/amazon_vector.png";
import star from "../../../assets/brands/star.png";
import amazon from "../../../assets/brands/amazon.png";
import { Autoplay } from "swiper/modules";

const brandLogos = [casio, amazonVec, moonstar, star, start_people, randstad, amazon, casio];

const Brands = () => {
  return (
    <div className="my-8">
      <h2 className="text-xl py-5 text-secondary text-center font-bold">
        We've helped thousands of sales teams
      </h2>
      <Swiper
        loop={true}
        slidesPerView={4}
        centeredSlides={true}
        spaceBetween={30}
        grabCursor={true}
        modules={[Autoplay]}
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
        }}
      >
        {brandLogos.map((logo, i) => (
          <SwiperSlide key={i}>
            <img src={logo} alt="" />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Brands;
