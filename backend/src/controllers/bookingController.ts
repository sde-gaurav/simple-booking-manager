import { Request, Response } from "express";
import { validationResult } from "express-validator";
import Booking, { IBooking } from "../models/Booking";

// Create a new booking
export const createBooking = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: errors.array(),
      });
      return;
    }

    // Create new booking
    const bookingData: Partial<IBooking> = {
      customerName: req.body.customerName,
      email: req.body.email,
      phone: req.body.phone,
      service: req.body.service,
      date: new Date(req.body.date),
      time: req.body.time,
      notes: req.body.notes,
    };

    const booking = new Booking(bookingData);
    const savedBooking = await booking.save();

    res.status(201).json({
      success: true,
      message: "Booking created successfully",
      data: savedBooking,
    });
  } catch (error: any) {
    console.error("Error creating booking:", error);

    // Handle mongoose validation errors
    if (error.name === "ValidationError") {
      const validationErrors = Object.values(error.errors).map((err: any) => ({
        field: err.path,
        message: err.message,
      }));

      res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: validationErrors,
      });
      return;
    }

    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
};

// Get all bookings
export const getAllBookings = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    // Get all bookings sorted by date and time (newest first)
    const bookings = await Booking.find()
      .sort({ date: -1, time: -1 })
      .select("-__v"); // Exclude version field

    res.status(200).json({
      success: true,
      message: "Bookings retrieved successfully",
      count: bookings.length,
      data: bookings,
    });
  } catch (error: any) {
    console.error("Error fetching bookings:", error);

    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
};
