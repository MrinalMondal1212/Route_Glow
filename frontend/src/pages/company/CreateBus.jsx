import React, { useRef, useState } from "react";
import {
  BusFront,
  MapPin,
  ImagePlus,
  Armchair,
  Wifi,
  Snowflake,
  Plug,
  Droplets,
  BedDouble,
  Lightbulb,
  ArrowLeft,
  Upload,
  Check,
  Plus,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { BusValidation } from "@/validations/BusValidation";
import { useDispatch, useSelector } from "react-redux";
import { createBus } from "@/features/bus/busSlice";
import toast from "react-hot-toast";

const amenitiesList = [
  { name: "AC", icon: Snowflake },
  { name: "Wi-Fi", icon: Wifi },
  { name: "Charging Point", icon: Plug },
  { name: "Water Bottle", icon: Droplets },
  { name: "Blanket", icon: BedDouble },
  { name: "Reading Light", icon: Lightbulb },
];

const CreateBus = () => {
  const dispatch = useDispatch();
  const { loading, error, successMessage } = useSelector((state) => state.bus);
  const [amenities, setAmenities] = useState([]);
  const [busPreview, setBusPreview] = useState(null);
  const [destinationPreview, setDestinationPreview] = useState(null);
  const busImageRef = useRef(null);
  const destinationImageRef = useRef(null);

  const [busImage, setBusImage] = useState(null);
  const [destinationImage, setDestinationImage] = useState(null);
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(BusValidation),
  });

  const toggleAmenity = (name) => {
    setAmenities((prev) => {
      const updated = prev.includes(name)
        ? prev.filter((item) => item !== name)
        : [...prev, name];

      setValue("amenities", updated, { shouldValidate: true });

      return updated;
    });
  };
  // we have to append all the data
  const onSubmit = async (data) => {
    const formData = new FormData();
    formData.append("busName", data.busName);
    formData.append("busNumber", data.busNumber);
    formData.append("busType", data.busType);
    formData.append("category", data.category);
    formData.append("source", data.source);
    formData.append("destination", data.destination);
    formData.append("description", data.description);
    formData.append("totalSeats", data.totalSeats);
    formData.append("amenities", JSON.stringify(data.busName));
    formData.append("busImage", data.busImage);
    formData.append("destinationImage", data.destinationImage);
    //now we will send the value through redux
    try {
      const result = await dispatch(createBus(formData)).unwrap();

      toast.success(result.message || "Bus created Successfully");
      reset();
      setAmenities([]);
      setBusImage(null);
      setDestinationImage(null);
      setBusPreview(null);
      setDestinationPreview(null);
      busImageRef.current.value = "";
      destinationImageRef.current.value = "";
    } catch (error) {
      toast.error(error || "Failed to create bus");
    }
  };

  return (
    <div className="max-w-6xl mx-auto pb-10">
      {/* Page Heading */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 text-indigo-400 text-sm font-semibold mb-2">
            <BusFront size={17} />
            <span>FLEET MANAGEMENT</span>
          </div>

          <h1 className="text-3xl font-bold text-white">Add New Bus</h1>

          <p className="text-slate-400 text-sm mt-2">
            Register a new bus and add its details to your fleet.
          </p>
        </div>

        <Link
          to="/company/dashboard"
          className="flex items-center gap-2 text-sm text-slate-300 hover:text-white transition"
        >
          <ArrowLeft size={17} />
          Back to Dashboard
        </Link>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Basic Information */}
        <section className="bg-[#17243B] border border-[#263650] rounded-2xl overflow-hidden">
          <div className="p-6 border-b border-[#263650] flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-indigo-500/15 text-indigo-400 flex items-center justify-center">
              <BusFront size={22} />
            </div>

            <div>
              <h2 className="text-lg font-bold text-white">
                Basic Bus Information
              </h2>
              <p className="text-sm text-slate-400 mt-1">
                Enter the identification and specifications of your bus.
              </p>
            </div>
          </div>

          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Bus Name <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                {...register("busName")}
                placeholder="e.g. Royal Express"
                className="w-full h-12 px-4 rounded-xl bg-[#0F172A] border border-[#334155] text-white placeholder:text-slate-500 outline-none focus:border-indigo-500 transition"
              />
            </div>
            {errors.busName && (
              <p className="text-red-400 text-xs mt-2">
                {errors.busName.message}
              </p>
            )}

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Bus Number <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                {...register("busNumber")}
                placeholder="e.g. WB 12 AB 1234"
                className="w-full h-12 px-4 rounded-xl bg-[#0F172A] border border-[#334155] text-white placeholder:text-slate-500 outline-none focus:border-indigo-500 transition"
              />
            </div>
            {errors.busNumber && (
              <p className="text-red-400 text-xs mt-2">
                {errors.busNumber.message}
              </p>
            )}

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Bus Type <span className="text-red-400">*</span>
              </label>
              <select
                {...register("busType")}
                className="w-full h-12 px-4 rounded-xl bg-[#0F172A] border border-[#334155] text-slate-300 outline-none focus:border-indigo-500 transition"
              >
                <option value="">Select bus type</option>
                <option value="Seater">Seater</option>
                <option value="Sleeper">Sleeper</option>
                <option value="Semi-Sleeper">Semi Sleeper</option>
              </select>
              {errors.busType && (
                <p className="text-red-400 text-xs mt-2">
                  {errors.busType.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Category <span className="text-red-400">*</span>
              </label>
              <select
                {...register("category")}
                className="w-full h-12 px-4 rounded-xl bg-[#0F172A] border border-[#334155] text-slate-300 outline-none focus:border-indigo-500 transition"
              >
                <option value="">Select category</option>
                <option value="AC">AC</option>
                <option value="NON AC">Non AC</option>
              </select>
              {errors.category && (
                <p className="text-red-400 text-xs mt-2">
                  {errors.category.message}
                </p>
              )}
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Total Seats <span className="text-red-400">*</span>
              </label>

              <div className="relative">
                <Armchair
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                />
                <input
                  type="number"
                  {...register("totalSeats")}
                  placeholder="Enter total number of seats"
                  className="w-full h-12 pl-12 pr-4 rounded-xl bg-[#0F172A] border border-[#334155] text-white placeholder:text-slate-500 outline-none focus:border-indigo-500 transition"
                />
              </div>
              {errors.totalSeats && (
                <p className="text-red-400 text-xs mt-2">
                  {errors.totalSeats.message}
                </p>
              )}
            </div>
          </div>
        </section>

        {/* Route Information */}
        <section className="bg-[#17243B] border border-[#263650] rounded-2xl overflow-hidden">
          <div className="p-6 border-b border-[#263650] flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center">
              <MapPin size={22} />
            </div>

            <div>
              <h2 className="text-lg font-bold text-white">
                Route Information
              </h2>
              <p className="text-sm text-slate-400 mt-1">
                Specify the starting point and destination.
              </p>
            </div>
          </div>

          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Source <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                {...register("source")}
                placeholder="e.g. Kolkata"
                className="w-full h-12 px-4 rounded-xl bg-[#0F172A] border border-[#334155] text-white placeholder:text-slate-500 outline-none focus:border-indigo-500 transition"
              />
            </div>
            {errors.source && (
              <p className="text-red-400 text-xs mt-2">
                {errors.source.message}
              </p>
            )}

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Destination <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                {...register("destination")}
                placeholder="e.g. Siliguri"
                className="w-full h-12 px-4 rounded-xl bg-[#0F172A] border border-[#334155] text-white placeholder:text-slate-500 outline-none focus:border-indigo-500 transition"
              />
            </div>
            {errors.destination && (
              <p className="text-red-400 text-xs mt-2">
                {errors.destination.message}
              </p>
            )}

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Bus Description <span className="text-red-400">*</span>
              </label>
              <textarea
                rows={4}
                {...register("description")}
                placeholder="Describe your bus, seating comfort and available facilities..."
                className="w-full p-4 rounded-xl bg-[#0F172A] border border-[#334155] text-white placeholder:text-slate-500 outline-none focus:border-indigo-500 transition resize-none"
              />
            </div>
            {errors.description && (
              <p className="text-red-400 text-xs mt-2">
                {errors.description.message}
              </p>
            )}
          </div>
        </section>

        {/* Amenities */}
        <section className="bg-[#17243B] border border-[#263650] rounded-2xl overflow-hidden">
          <div className="p-6 border-b border-[#263650]">
            <h2 className="text-lg font-bold text-white">Bus Amenities</h2>
            <p className="text-sm text-slate-400 mt-1">
              Select the facilities available on this bus.
            </p>
          </div>

          <div className="p-6 grid grid-cols-2 sm:grid-cols-3 gap-4">
            {amenitiesList.map((item) => {
              const Icon = item.icon;
              const selected = amenities.includes(item.name);

              return (
                <button
                  type="button"
                  key={item.name}
                  onClick={() => toggleAmenity(item.name)}
                  className={`flex items-center gap-3 p-4 rounded-xl border transition ${
                    selected
                      ? "bg-indigo-500/10 border-indigo-500 text-indigo-300"
                      : "bg-[#0F172A] border-[#334155] text-slate-400 hover:border-slate-500"
                  }`}
                >
                  <Icon size={20} />
                  <span className="text-sm font-medium">{item.name}</span>

                  <span className="ml-auto">
                    {selected && <Check size={17} />}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Images */}
        <section className="bg-[#17243B] border border-[#263650] rounded-2xl overflow-hidden">
          <div className="p-6 border-b border-[#263650] flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-indigo-500/15 text-indigo-400 flex items-center justify-center">
              <ImagePlus size={22} />
            </div>

            <div>
              <h2 className="text-lg font-bold text-white">
                Bus & Destination Images
              </h2>
              <p className="text-sm text-slate-400 mt-1">
                Upload attractive images for your bus and destination.
              </p>
            </div>
          </div>

          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Bus Image */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-3">
                Bus Image
              </label>

              <label className="relative flex flex-col items-center justify-center min-h-56 rounded-2xl border-2 border-dashed border-[#475569] bg-[#0F172A] hover:border-indigo-500 transition cursor-pointer overflow-hidden">
                {busPreview ? (
                  <>
                    <img
                      src={busPreview}
                      alt="Bus preview"
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <span className="absolute bottom-3 bg-black/70 text-white text-xs px-3 py-2 rounded-lg">
                      Change Image
                    </span>
                  </>
                ) : (
                  <>
                    <div className="w-14 h-14 rounded-2xl bg-indigo-500/15 text-indigo-400 flex items-center justify-center mb-4">
                      <Upload size={25} />
                    </div>
                    <p className="text-white font-semibold text-sm">
                      Upload Bus Image
                    </p>
                    <p className="text-slate-500 text-xs mt-2">
                      Click to browse your files
                    </p>
                    <p className="text-slate-600 text-xs mt-1">
                      PNG, JPG or WEBP
                    </p>
                  </>
                )}

                <input
                  type="file"
                  accept="image/*"
                  ref={busImageRef}
                  hidden
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      setBusImage(file);
                      setValue("busImage", file, { shouldValidate: true });
                      setBusPreview(URL.createObjectURL(file));
                    }
                  }}
                />
              </label>
            </div>

            {/* Destination Image */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-3">
                Destination Image
              </label>

              <label className="relative flex flex-col items-center justify-center min-h-56 rounded-2xl border-2 border-dashed border-[#475569] bg-[#0F172A] hover:border-indigo-500 transition cursor-pointer overflow-hidden">
                {destinationPreview ? (
                  <>
                    <img
                      src={destinationPreview}
                      alt="Destination preview"
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <span className="absolute bottom-3 bg-black/70 text-white text-xs px-3 py-2 rounded-lg">
                      Change Image
                    </span>
                  </>
                ) : (
                  <>
                    <div className="w-14 h-14 rounded-2xl bg-amber-500/10 text-amber-400 flex items-center justify-center mb-4">
                      <Upload size={25} />
                    </div>
                    <p className="text-white font-semibold text-sm">
                      Upload Destination Image
                    </p>
                    <p className="text-slate-500 text-xs mt-2">
                      Click to browse your files
                    </p>
                    <p className="text-slate-600 text-xs mt-1">
                      PNG, JPG or WEBP
                    </p>
                  </>
                )}

                <input
                  type="file"
                  accept="image/*"
                  ref={destinationImageRef}
                  hidden
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      setDestinationImage(file);
                      setValue("destinationImage", file, {
                        shouldValidate: true,
                      });
                      setDestinationPreview(URL.createObjectURL(file));
                    }
                  }}
                />
              </label>
            </div>
          </div>
        </section>

        {/* Action Buttons */}
        <div className="flex flex-col-reverse sm:flex-row justify-end gap-3">
          <Link
            to="/company/dashboard"
            className="h-12 px-7 rounded-xl border border-[#334155] text-slate-300 hover:bg-[#17243B] flex items-center justify-center font-semibold text-sm transition"
          >
            Cancel
          </Link>

          <button
            type="submit"
            className="h-12 px-8 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/20 transition"
          >
            <Plus size={19} />
            Create Bus
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateBus;
