import express from "express";
import { body } from "express-validator";
import {
  createBooking,
  getAllBookings,
} from "../controllers/bookingController";

const router = express.Router();

// Validation middleware for creating bookings
const bookingValidation = [
  body("customerName")
    .trim()
    .notEmpty()
    .withMessage("Customer name is required")
    .isLength({ min: 2, max: 100 })
    .withMessage("Customer name must be between 2 and 100 characters"),

  body("email")
    .trim()
    .isEmail()
    .withMessage("Please provide a valid email address")
    .normalizeEmail(),

  body("phone")
    .trim()
    .notEmpty()
    .withMessage("Phone number is required")
    .matches(/^[\+]?[1-9][\d]{0,15}$/)
    .withMessage("Please provide a valid phone number"),

  body("service")
    .trim()
    .notEmpty()
    .withMessage("Service is required")
    .isIn(["Consultation", "Haircut", "Massage", "Dental Checkup", "Other"])
    .withMessage("Please select a valid service"),

  body("date")
    .notEmpty()
    .withMessage("Date is required")
    .isISO8601()
    .withMessage("Please provide a valid date")
    .custom((value) => {
      const bookingDate = new Date(value);
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      if (bookingDate < today) {
        throw new Error("Booking date cannot be in the past");
      }
      return true;
    }),

  body("time")
    .trim()
    .notEmpty()
    .withMessage("Time is required")
    .matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/)
    .withMessage("Please provide time in HH:MM format"),

  body("notes")
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage("Notes cannot exceed 500 characters"),
];

// Routes
router.post("/bookings", bookingValidation, createBooking);
router.get("/bookings", getAllBookings);

export default router;
