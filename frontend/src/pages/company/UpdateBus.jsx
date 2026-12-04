import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save, Upload, BusFront } from "lucide-react";
import toast from "react-hot-toast";
import {
  getBusById,
  updateBus,
  clearBusMessages,
} from "@/features/bus/busSlice";

const UpdateBus = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { selectedBus, loading, error } = useSelector((state) => state.bus);

  const [formData, setFormData] = useState({
    busName: "",
    busNumber: "",
    busType: "",
    category: "",
    totalSeats: "",
    source: "",
    destination: "",
    description: "",
  });

  const [amenities, setAmenities] = useState([]);
  const [busImage, setBusImage] = useState(null);
  const [destinationImage, setDestinationImage] = useState(null);

  const [busPreview, setBusPreview] = useState("");
  const [destinationPreview, setDestinationPreview] = useState("");

  useEffect(() => {
    dispatch(getBusById(id));

    return () => {
      dispatch(clearBusMessages());
    };
  }, [dispatch, id]);

  useEffect(() => {
    if (selectedBus && selectedBus._id === id) {
      setFormData({
        busName: selectedBus.busName || "",
        busNumber: selectedBus.busNumber || "",
        busType: selectedBus.busType || "",
        category: selectedBus.category || "",
        totalSeats: selectedBus.totalSeats || "",
        source: selectedBus.source || "",
        destination: selectedBus.destination || "",
        description: selectedBus.description || "",
      });

      setAmenities(selectedBus.amenities || []);
      setBusPreview(selectedBus.busImage || "");
      setDestinationPreview(selectedBus.destinationImage || "");
    }
  }, [selectedBus, id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAmenity = (value) => {
    setAmenities((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();

    Object.entries(formData).forEach(([key, value]) => {
      data.append(key, value);
    });

    data.append("amenities", JSON.stringify(amenities));

    if (busImage) {
      data.append("busImage", busImage);
    }

    if (destinationImage) {
      data.append("destinationImage", destinationImage);
    }

    try {
      await dispatch(updateBus({ id, formData: data })).unwrap();

      toast.success("Bus updated successfully!");
      navigate("/company/edit-bus");
    } catch (err) {
      toast.error(err || "Failed to update bus");
    }
  };

  const amenityOptions = [
    "AC",
    "Wi-Fi",
    "Charging Point",
    "Water Bottle",
    "Blanket",
    "Reading Light",
  ];

  if (loading && selectedBus?._id !== id) {
    return (
      <div className="p-10 text-center text-sm text-[#B3B3B3]">
        Loading bus details...
      </div>
    );
  }

  if (error && selectedBus?._id !== id) {
    return (
      <div className="p-10 text-center text-sm text-red-400">{error}</div>
    );
  }

  if (!selectedBus || selectedBus._id !== id) {
    return (
      <div className="p-10 text-center text-sm text-white">Bus not found.</div>
    );
  }

  return (
    <div className="text-white">
      <div className="mx-auto max-w-4xl">
        <button
          onClick={() => navigate("/company/edit-bus")}
          className="mb-5 flex items-center gap-2 text-sm text-[#B3B3B3] hover:text-white transition-colors"
        >
          <ArrowLeft size={16} />
          Back to Buses
        </button>

        <div className="mb-7">
          <p className="text-xs font-bold tracking-widest text-[#1DB954] uppercase">
            Fleet Management
          </p>
          <h1 className="mt-1 text-2xl font-bold">Update Bus</h1>
          <p className="mt-1 text-sm text-[#B3B3B3]">
            Update your bus information and images.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <section className="rounded-xl border border-neutral-800 bg-[#181818] p-6">
            <h2 className="mb-5 flex items-center gap-2 text-lg font-bold">
              <BusFront className="text-[#1DB954]" size={20} />
              Basic Bus Information
            </h2>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm text-[#B3B3B3]">
                  Bus Name
                </label>
                <input
                  name="busName"
                  value={formData.busName}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-neutral-700 bg-[#282828] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#1DB954]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-[#B3B3B3]">
                  Bus Number
                </label>
                <input
                  name="busNumber"
                  value={formData.busNumber}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-neutral-700 bg-[#282828] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#1DB954]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-[#B3B3B3]">
                  Bus Type
                </label>
                <select
                  name="busType"
                  value={formData.busType}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-neutral-700 bg-[#282828] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#1DB954]"
                >
                  <option value="">Select bus type</option>
                  <option value="Seater">Seater</option>
                  <option value="Sleeper">Sleeper</option>
                  <option value="Semi-Sleeper">Semi-Sleeper</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm text-[#B3B3B3]">
                  Category
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-neutral-700 bg-[#282828] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#1DB954]"
                >
                  <option value="">Select category</option>
                  <option value="AC">AC</option>
                  <option value="NON AC">NON AC</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm text-[#B3B3B3]">
                  Total Seats
                </label>
                <input
                  type="number"
                  name="totalSeats"
                  min="1"
                  value={formData.totalSeats}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-neutral-700 bg-[#282828] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#1DB954]"
                />
              </div>
            </div>
          </section>

          {/* Route Information */}
          <section className="rounded-xl border border-neutral-800 bg-[#181818] p-6">
            <h2 className="mb-5 text-lg font-bold">Route Information</h2>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm text-[#B3B3B3]">
                  Source
                </label>
                <input
                  name="source"
                  value={formData.source}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-neutral-700 bg-[#282828] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#1DB954]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-[#B3B3B3]">
                  Destination
                </label>
                <input
                  name="destination"
                  value={formData.destination}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-neutral-700 bg-[#282828] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#1DB954]"
                />
              </div>
            </div>

            <label className="mb-2 mt-5 block text-sm text-[#B3B3B3]">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              required
              className="w-full rounded-lg border border-neutral-700 bg-[#282828] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#1DB954]"
            />
          </section>

          {/* Amenities */}
          <section className="rounded-xl border border-neutral-800 bg-[#181818] p-6">
            <h2 className="mb-5 text-lg font-bold">Amenities</h2>

            <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
              {amenityOptions.map((item) => (
                <label
                  key={item}
                  className="flex items-center gap-2.5 text-sm text-white cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={amenities.includes(item)}
                    onChange={() => handleAmenity(item)}
                    className="accent-[#1DB954] w-4 h-4"
                  />
                  {item}
                </label>
              ))}
            </div>
          </section>

          {/* Images */}
          <section className="rounded-xl border border-neutral-800 bg-[#181818] p-6">
            <h2 className="mb-5 text-lg font-bold">Bus Images</h2>

            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <label className="mb-3 block text-sm text-[#B3B3B3]">
                  Bus Image
                </label>

                {busPreview && (
                  <img
                    src={busPreview}
                    alt="Bus preview"
                    className="mb-3 h-40 w-full rounded-lg object-cover bg-[#282828]"
                  />
                )}

                <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-neutral-600 bg-[#282828]/50 p-4 text-sm text-white hover:border-[#1DB954] transition-colors">
                  <Upload size={17} className="text-[#1DB954]" />
                  Choose New Image
                  <input
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={(e) => {
                      const file = e.target.files[0];
                      if (file) {
                        setBusImage(file);
                        setBusPreview(URL.createObjectURL(file));
                      }
                    }}
                  />
                </label>
              </div>

              <div>
                <label className="mb-3 block text-sm text-[#B3B3B3]">
                  Destination Image
                </label>

                {destinationPreview && (
                  <img
                    src={destinationPreview}
                    alt="Destination preview"
                    className="mb-3 h-40 w-full rounded-lg object-cover bg-[#282828]"
                  />
                )}

                <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-neutral-600 bg-[#282828]/50 p-4 text-sm text-white hover:border-[#1DB954] transition-colors">
                  <Upload size={17} className="text-[#1DB954]" />
                  Choose New Image
                  <input
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={(e) => {
                      const file = e.target.files[0];
                      if (file) {
                        setDestinationImage(file);
                        setDestinationPreview(URL.createObjectURL(file));
                      }
                    }}
                  />
                </label>
              </div>
            </div>
          </section>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#1DB954] hover:bg-[#1ED760] text-black py-3.5 text-sm font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Save size={17} />
            {loading ? "Updating Bus..." : "Update Bus"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default UpdateBus;