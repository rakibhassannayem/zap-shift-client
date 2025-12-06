import React from "react";
import { useForm, useWatch } from "react-hook-form";
import useAuth from "../../hooks/useAuth";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import { useLoaderData } from "react-router";
import Swal from "sweetalert2";

const Rider = () => {
  const {
    register,
    handleSubmit,
    control,
    // formState: { errors },
  } = useForm();

  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();

  const serviceCenters = useLoaderData();
  const regionsDuplicate = serviceCenters.map((c) => c.region);
  const regions = [...new Set(regionsDuplicate)];

  const districtsByRegion = (region) => {
    const regionDistricts = serviceCenters.filter((c) => c.region === region);
    const districts = regionDistricts.map((d) => d.district);
    return districts;
  };

  const riderRegion = useWatch({ control, name: "region" });

  const handleRiderApplication = (data) => {
    console.log(data);
    axiosSecure.post("/riders", data).then((res) => {
      if (res.data.insertedId) {
        Swal.fire({
          position: "top-end",
          icon: "success",
          title:
            "Your Application has been submitted. We will reach to you in 14 days.",
          showConfirmButton: false,
          timer: 2000,
        });
      }
    });
  };

  return (
    <div>
      <h2 className="text-4xl text-primary">Be a Rider</h2>
      <form onSubmit={handleSubmit(handleRiderApplication)} className="mt-8">
        {/* two column */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* rider details */}
          <fieldset className="fieldset">
            <h4 className="text-2xl font-semibold">Rider Details</h4>

            {/* rider name */}
            <label className="label font-bold text-black">Rider Name</label>
            <input
              type="text"
              {...register("name")}
              defaultValue={user?.displayName}
              className="input w-full"
              placeholder="Rider Name"
            />

            {/* rider email */}
            <label className="label font-bold text-black">Rider Email</label>
            <input
              type="email"
              {...register("email")}
              defaultValue={user.email}
              className="input w-full"
              placeholder="Rider Email"
            />

            {/* rider region */}
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Regions</legend>
              <select
                {...register("region")}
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
              <legend className="fieldset-legend">Districts</legend>
              <select
                {...register("district")}
                defaultValue="Pick a districts"
                className="select"
              >
                <option disabled={true}>Pick a districts</option>
                {districtsByRegion(riderRegion).map((d, i) => (
                  <option key={i} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </fieldset>

            {/* address */}
            <label className="label font-bold text-black mt-4">
              Your Address
            </label>
            <input
              type="text"
              {...register("address")}
              className="input w-full"
              placeholder="Sender Adress"
            />
          </fieldset>

          {/* More details */}
          <fieldset className="fieldset">
            <h4 className="text-2xl font-semibold">More Details</h4>

            {/* Driving License */}
            <label className="label font-bold text-black">
              Driving License
            </label>
            <input
              type="text"
              {...register("license")}
              className="input w-full"
              placeholder="Driving License"
            />

            {/* NID */}
            <label className="label font-bold text-black">NID</label>
            <input
              type="text"
              {...register("nid")}
              className="input w-full"
              placeholder="NID"
            />

            {/* Bike */}
            <label className="label font-bold text-black mt-4">BIKE</label>
            <input
              type="text"
              {...register("bike")}
              className="input w-full"
              placeholder="Bike"
            />
          </fieldset>
        </div>

        {/* Apply Button */}
        <input
          type="submit"
          className="btn btn-primary text-black my-4"
          value="Apply as a Rider"
        />
      </form>
    </div>
  );
};

export default Rider;
