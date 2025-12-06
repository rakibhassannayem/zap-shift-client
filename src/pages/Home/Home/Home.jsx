import Banner from "../Banner/Banner";
import deliveryVan from "../../../assets/bookingIcon.png";
import OurServices from "../../../components/OurServices/OurServices";
import Brands from "../Brands/Brands";
import Reviews from "../Reviews/Reviews";

const reviewsPromise = fetch("/reviews.json").then((res) => res.json());

const Home = () => {
  const options = [
    {
      title: "Booking Pick & Drop",
      description: `From personal packages to business shipments — we deliver on time, every time.`,
      icon: { deliveryVan },
    },
    {
      title: "Cash On Delivery",
      description: `From personal packages to business shipments — we deliver on time, every time.`,
      icon: { deliveryVan },
    },
    {
      title: "Delivery Hub",
      description: `From personal packages to business shipments — we deliver on time, every time.`,
      icon: { deliveryVan },
    },
    {
      title: "Booking SME & Corporate",
      description: `From personal packages to business shipments — we deliver on time, every time.`,
      icon: { deliveryVan },
    },
  ];
  return (
    <div>
      <Banner />
      <div className="px-10">
        <h2 className="mt-12 mb-8 text-3xl text-secondary font-bold">
          How it Works
        </h2>
        <div className="grid md: grid-cols-2 lg:grid-cols-4 gap-5">
          {options.map((option, i) => (
            <div key={i} className="bg-white p-5 rounded-xl">
              {/* <TbTruckDelivery size={42} /> */}
              <img src={deliveryVan} alt="" />
              <h4 className="text-xl font-bold text-secondary my-3">
                {option.title}
              </h4>
              <p className="">{option.description}</p>
            </div>
          ))}
        </div>
      </div>
      <OurServices />
      <Brands />
      <Reviews reviewsPromise={reviewsPromise} />
    </div>
  );
};

export default Home;
