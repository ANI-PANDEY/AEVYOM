import { z } from 'zod';

export const inquirySchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(120),
  workEmail: z.string().trim().email('Please provide a valid work email address').max(180),
  company: z.string().trim().min(2, 'Company name is required').max(150),
  interest: z.string().trim().min(2, 'Please select a service or product interest').max(120),
  projectDetails: z
    .string()
    .trim()
    .min(10, 'Please share a few details about your project (at least 10 characters)')
    .max(3000),
});

export const consultationSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(120),
  email: z.string().trim().email('Please provide a valid email address').max(180),
  preferredDate: z.string().trim().min(4, 'Preferred date is required').max(40),
  timeSlot: z.string().trim().min(2, 'Time slot is required').max(60),
  topic: z.string().trim().min(3, 'Topic is required').max(200),
});

export const newsletterSchema = z.object({
  email: z.string().trim().email('Please provide a valid email address').max(180),
});

export const APPOINTMENT_TIME_SLOTS = [
  '10:30 AM',
  '12:00 PM',
  '02:30 PM',
  '04:30 PM',
  '06:00 PM',
] as const;

export const appointmentSchema = z.object({
  focusArea: z.enum(['amazex', 'sahajo']),
  fullName: z.string().trim().min(2, 'Full name must be at least 2 characters').max(120),
  email: z.string().trim().email('Please provide a valid work email address').max(180),
  phone: z
    .string()
    .trim()
    .min(7, 'Please provide a valid phone or WhatsApp number')
    .max(30),
  companyName: z.string().trim().max(150).optional().default(''),
  meetingMode: z.enum(['Video Call', 'Phone Call', 'In-Person / Demo']),
  appointmentDate: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Appointment date must be in YYYY-MM-DD format'),
  timeSlot: z.enum(APPOINTMENT_TIME_SLOTS),
  notes: z
    .string()
    .trim()
    .min(5, 'Please share what details you are looking for (at least 5 characters)')
    .max(2000),
});
