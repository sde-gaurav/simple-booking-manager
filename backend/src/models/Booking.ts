import mongoose, { Document, Schema } from "mongoose";

// Define the booking interface
export interface IBooking extends Document {
  customerName: string;
  email: string;
  phone: string;
  service: string;
  date: Date;
  time: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Create the booking schema
const BookingSchema: Schema = new Schema(
  {
    customerName: {
      type: String,
      required: [true, "Customer name is required"],
      trim: true,
      maxlength: [100, "Customer name cannot exceed 100 characters"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
      match: [
        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
        "Please enter a valid email",
      ],
    },
    phone: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
      match: [/^[\+]?[1-9][\d]{0,15}$/, "Please enter a valid phone number"],
    },
    service: {
      type: String,
      required: [true, "Service is required"],
      trim: true,
      enum: ["Consultation", "Haircut", "Massage", "Dental Checkup", "Other"],
    },
    date: {
      type: Date,
      required: [true, "Date is required"],
      validate: {
        validator: function (value: Date) {
          return value >= new Date();
        },
        message: "Booking date cannot be in the past",
      },
    },
    time: {
      type: String,
      required: [true, "Time is required"],
      match: [
        /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/,
        "Please enter time in HH:MM format",
      ],
    },
    notes: {
      type: String,
      trim: true,
      maxlength: [500, "Notes cannot exceed 500 characters"],
    },
  },
  {
    timestamps: true, // Automatically adds createdAt and updatedAt
  }
);

// Create and export the model
export default mongoose.model<IBooking>("Booking", BookingSchema);
