import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css"; // requires a loader
import bannerImg1 from "../../../assets/banner/banner1.png";
import bannerImg2 from "../../../assets/banner/banner2.png";
import bannerImg3 from "../../../assets/banner/banner3.png";
import { BiSolidRightTopArrowCircle } from "react-icons/bi";

const Banner = () => {
  return (
    <Carousel autoPlay={true} infiniteLoop={true}>
      <div className="relative">
        <img src={bannerImg1} />

        <div className="absolute bottom-25 left-20">
          <div className="flex items-center gap-3">
            <button className="btn btn-primary text-secondary text-xl font-bold rounded-full py-6">
              Track your parcel
            </button>
            <BiSolidRightTopArrowCircle
              size={42}
              className="-ms-4 text-secondary"
            />
            <button className="btn text-secondary text-xl font-bold py-6 rounded-xl">
              Be A Rider
            </button>
          </div>
        </div>
      </div>

      <div className="relative">
        <img src={bannerImg2} />

        <div className="absolute bottom-25 left-20">
          <div className="flex items-center gap-3">
            <button className="btn btn-primary text-secondary text-xl font-bold rounded-full py-6">
              Track your parcel
            </button>
            <BiSolidRightTopArrowCircle
              size={42}
              className="-ms-4 text-secondary"
            />
            <button className="btn text-secondary text-xl font-bold py-6 rounded-xl">
              Be A Rider
            </button>
          </div>
        </div>
      </div>

      <div className="relative">
        <img src={bannerImg3} />

        <div className="absolute bottom-25 left-20">
          <div className="flex items-center gap-3">
            <button className="btn btn-primary text-secondary text-xl font-bold rounded-full py-6">
              Track your parcel
            </button>
            <BiSolidRightTopArrowCircle
              size={42}
              className="-ms-4 text-secondary"
            />
            <button className="btn text-secondary text-xl font-bold py-6 rounded-xl">
              Be A Rider
            </button>
          </div>
        </div>
      </div>
    </Carousel>
  );
};

export default Banner;
