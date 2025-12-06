import serviceIcon from "../../assets/service.png";
const OurServices = () => {
  const services = [
    {
      title: "Express  & Standard Delivery",
      description:
        "We deliver parcels within 24–72 hours in Dhaka, Chittagong, Sylhet, Khulna, and Rajshahi. Express delivery available in Dhaka within 4–6 hours from pick-up to drop-off.",
    },
    {
      title: "Nationwide Delivery",
      description:
        "We deliver parcels nationwide with home delivery in every district, ensuring your products reach customers within 48–72 hours.",
    },
    {
      title: "Fulfillment Solution",
      description:
        "We deliver parcels nationwide with home delivery in every district, ensuring your products reach customers within 48–72 hours.",
    },
    {
      title: "Cash on Home Delivery",
      description:
        "100% cash on delivery anywhere in Bangladesh with guaranteed safety of your product.",
    },
    {
      title: "Corporate Service / Contract In Logistics",
      description:
        "Customized corporate services which includes warehouse and inventory management support.",
    },
    {
      title: "Parcel Return",
      description:
        "Through our reverse logistics facility we allow end customers to return or exchange their products with online business merchants.",
    },
  ];

  return (
    <div className="bg-[#03373D] p-20 text-center space-y-5 rounded-3xl mt-12">
      <h1 className="text-3xl font-extrabold text-white">Our Services</h1>
      <p className="text-base-300 max-w-2xl mx-auto">
        Enjoy fast, reliable parcel delivery with real-time tracking and zero
        hassle. From personal packages to business shipments — we deliver on
        time, every time.
      </p>

      <div className="grid md:grid-cols-3 gap-5">
        {services.map((service, i) => (
          <div
            key={i}
            className="bg-white hover:bg-primary rounded-2xl p-8 flex flex-col gap-3 items-center cursor-pointer"
          >
            <img src={serviceIcon} alt="" />

            <h3 className="text-2xl font-bold text-secondary">
              {service.title}
            </h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OurServices;
