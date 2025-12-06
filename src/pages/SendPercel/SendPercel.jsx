import { useForm, useWatch } from "react-hook-form";
import { useLoaderData, useNavigate } from "react-router";
import Swal from "sweetalert2";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import useAuth from "../../hooks/useAuth";

const SendPercel = () => {
  const {
    register,
    handleSubmit,
    control,
    // formState: { errors },
  } = useForm();

  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();

  const serviceCenters = useLoaderData();
  const regionsDuplicate = serviceCenters.map((c) => c.region);
  const regions = [...new Set(regionsDuplicate)];
  
  
  const senderRegion = useWatch({ control, name: "senderRegion" });
  const receiverRegion = useWatch({ control, name: "receiverRegion" });

  const districtsByRegion = (region) => {
    const regionDistricts = serviceCenters.filter((c) => c.region === region);
    const districts = regionDistricts.map((d) => d.district);
    return districts;
  };

  const handleSendParcel = (data) => {
    console.log(data);
    const isDocument = data.parcelType === "document";
    const isSameDistrict = data.senderDistrict === data.receiverDistrict;
    const parcelWeight = parseFloat(data.parcelWeight);

    let cost = 0;
    if (isDocument) {
      cost = isSameDistrict ? 60 : 80;
    } else {
      if (parcelWeight <= 3) {
        cost = isSameDistrict ? 110 : 150;
      } else {
        const minCharge = isSameDistrict ? 110 : 150;
        const extraWeight = parcelWeight - 3;
        const extraCharge = isSameDistrict
          ? extraWeight * 40
          : extraWeight * 40 + 40;

        cost = minCharge + extraCharge;
      }
    }
    console.log(cost);
    data.cost = cost;

    Swal.fire({
      title: "Agree with the cost?",
      text: `You will be charged ${cost} BDT`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Confirm and Continue Payment!",
    }).then((result) => {
      if (result.isConfirmed) {
        // save the parcel info to the database
        axiosSecure.post("/parcels", data).then((res) => {
          console.log("after saving parcel", res.data);
          if (res.data.insertedId) {
            navigate('/dashboard/my-parcels')
            Swal.fire({
              position: "top-end",
              icon: "success",
              title: "Parcel has been created. Please Pay",
              showConfirmButton: false,
              timer: 2000,
            });
          }
        });
      }
    });
  };

  return (
    <div>
      <h1 className="text-3xl font-extrabold">Send Parcel</h1>
      <p className="text-bold mt-3">Enter your parcel details</p>

      <form onSubmit={handleSubmit(handleSendParcel)} className="mt-8">
        {/* parcel type*/}
        <div className="space-x-4">
          <label className="label font-bold text-black">
            <input
              type="radio"
              {...register("parcelType")}
              value="document"
              className="radio"
              defaultChecked
            />
            Document
          </label>

          <label className="label font-bold text-black">
            <input
              type="radio"
              {...register("parcelType")}
              value="non-document"
              className="radio"
              Non-Document
            />
            Non Document
          </label>
        </div>

        {/* parcel info. name, weight */}
        <div className="grid md:grid-cols-2 md:gap-8 my-3">
          <fieldset className="fieldset">
            <label className="label font-bold text-black">Parcel Name</label>
            <input
              type="text"
              {...register("parcelName")}
              className="input w-full"
              placeholder="Parcel Name"
            />
          </fieldset>

          <fieldset className="fieldset">
            <label className="label font-bold text-black">Parcel Weight</label>
            <input
              type="number"
              {...register("parcelWeight")}
              className="input w-full"
              placeholder="Parcel Weight"
            />
          </fieldset>
        </div>

        <div className="divider"></div>

        {/* two column */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* sender details */}
          <fieldset className="fieldset">
            <h4 className="text-2xl font-semibold">Sender Details</h4>

            {/* sender name */}
            <label className="label font-bold text-black">Sender Name</label>
            <input
              type="text"
              {...register("senderName")}
              defaultValue={user?.displayName}
              className="input w-full"
              placeholder="Sender Name"
            />

            {/* sender email */}
            <label className="label font-bold text-black">Sender Email</label>
            <input
              type="email"
              {...register("senderEmail")}
              defaultValue={user.email}
              className="input w-full"
              placeholder="Sender Email"
            />

            {/* sender address */}
            <label className="label font-bold text-black mt-4">
              Sender Address
            </label>
            <input
              type="text"
              {...register("senderAdress")}
              className="input w-full"
              placeholder="Sender Adress"
            />

            {/* sender phone no */}
            <label className="label font-bold text-black mt-4">
              Sender Phone No.
            </label>
            <input
              type="tel"
              {...register("senderPhone")}
              className="input w-full"
              placeholder="Sender Phone No."
            />

            {/* sender region */}
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Sender Region</legend>
              <select
                {...register("senderRegion")}
                defaultValue="Pick a region"
                className="select"
              >
                <option disabled={true}>Pick a region</option>
                {regions.map((r, i) => (
                  <option key={i} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </fieldset>

            {/* sender districts */}
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Sender Districts</legend>
              <select
                {...register("senderDistrict")}
                defaultValue="Pick a districts"
                className="select"
              >
                <option disabled={true}>Pick a districts</option>
                {districtsByRegion(senderRegion).map((d, i) => (
                  <option key={i} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </fieldset>

            {/* pickup instruction */}
            <label className="label font-bold text-black mt-4">
              Pickup Instruction
            </label>
            <textarea
              {...register("PickupInstruction")}
              className="textarea w-full"
              placeholder="Pickup Instruction"
            />
          </fieldset>

          {/* receiver details */}
          <fieldset className="fieldset">
            <h4 className="text-2xl font-semibold">Receiver Details</h4>

            {/* receiver name */}
            <label className="label font-bold text-black">Receiver Name</label>
            <input
              type="text"
              {...register("receiverName")}
              className="input w-full"
              placeholder="Receiver Name"
            />

            {/* receiver email */}
            <label className="label font-bold text-black">Receiver Email</label>
            <input
              type="email"
              {...register("receiverEmail")}
              className="input w-full"
              placeholder="Receiver Email"
            />

            {/* Receiver address */}
            <label className="label font-bold text-black mt-4">
              Receiver Address
            </label>
            <input
              type="text"
              {...register("receiverAdress")}
              className="input w-full"
              placeholder="Receiver Adress"
            />

            {/* Receiver phone no */}
            <label className="label font-bold text-black mt-4">
              Receiver Phone No.
            </label>
            <input
              type="tel"
              {...register("receiverPhone")}
              className="input w-full"
              placeholder="Receiver Phone No."
            />

            {/* receiver region */}
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Receiver Region</legend>
              <select
                {...register("receiverRegion")}
                defaultValue="Pick a region"
                className="select"
              >
                <option disabled={true}>Pick a region</option>
                {regions.map((r, i) => (
                  <option key={i} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </fieldset>

            {/* receiver districts */}
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Receiver District</legend>
              <select
                {...register("receiverDistrict")}
                defaultValue="Pick a district"
                className="select"
              >
                <option disabled={true}>Pick a district</option>
                {districtsByRegion(receiverRegion).map((d, i) => (
                  <option key={i} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </fieldset>

            {/* delivery instruction */}
            <label className="label font-bold text-black mt-4">
              Delivery Instruction
            </label>
            <textarea
              {...register("deliveryInstruction")}
              className="textarea w-full"
              placeholder="Delivery Instruction"
            />
          </fieldset>
        </div>

        {/* Send Parcel Button */}
        <input
          type="submit"
          className="btn btn-primary text-black my-4"
          value="Send Parcel"
        />
      </form>
    </div>
  );
};

export default SendPercel;
