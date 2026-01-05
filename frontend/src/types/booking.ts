export interface Booking {
  _id: string;
  customerName: string;
  email: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateBookingData {
  customerName: string;
  email: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  notes?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  count?: number;
  errors?: Array<{
    field?: string;
    message: string;
  }>;
}

export const SERVICE_OPTIONS = [
  "Consultation",
  "Haircut",
  "Massage",
  "Dental Checkup",
  "Other",
] as const;

export type ServiceType = (typeof SERVICE_OPTIONS)[number];
