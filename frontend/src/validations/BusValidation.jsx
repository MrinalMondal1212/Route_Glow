
import * as yup from "yup";

export const BusValidation = yup.object({
  busName: yup.string().trim().required("Bus name is required"),

  busNumber: yup.string().trim().required("Bus number is required"),

  busType: yup.string().required("Bus type is required"),

  category: yup.string().required("Bus category is required"),

  description: yup.string().trim().required("Bus description is required"),

  totalSeats: yup
    .number()
    .typeError("Total seats must be a number")
    .integer("Total seats must be a whole number")
    .positive("Total seats must be greater than zero")
    .required("Total seats is required"),

  source: yup.string().trim().required("Source is required"),

  destination: yup
    .string()
    .trim()
    .required("Destination is required")
    .notOneOf(
      [yup.ref("source")],
      "Source and destination cannot be the same"
    ),

  amenities: yup
    .array()
    .min(1, "Select at least one amenity")
    .required("Select at least one amenity"),

  busImage: yup
    .mixed()
    .required("Bus image is required"),

  destinationImage: yup
    .mixed()
    .required("Destination image is required"),
});

