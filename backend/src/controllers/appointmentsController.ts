import type { Request, Response } from 'express';
import crypto from 'node:crypto';
import { db } from '../db/database.js';
import { APPOINTMENT_TIME_SLOTS, appointmentSchema } from '../validators/schemas.js';

interface AppointmentRow {
  id: number;
  booking_ref: string;
  focus_area: 'amazex' | 'sahajo';
  focus_label: string;
  full_name: string;
  email: string;
  phone: string;
  company_name: string;
  meeting_mode: string;
  appointment_date: string;
  time_slot: string;
  notes: string;
  status: 'confirmed' | 'rescheduled' | 'cancelled';
  created_at: string;
}

function formatAppointment(row: AppointmentRow) {
  return {
    id: row.id,
    bookingRef: row.booking_ref,
    focusArea: row.focus_area,
    focusLabel: row.focus_label,
    fullName: row.full_name,
    email: row.email,
    phone: row.phone,
    companyName: row.company_name,
    meetingMode: row.meeting_mode,
    appointmentDate: row.appointment_date,
    timeSlot: row.time_slot,
    notes: row.notes,
    status: row.status,
    createdAt: row.created_at,
  };
}

function generateBookingRef(): string {
  const code = crypto.randomBytes(2).toString('hex').toUpperCase();
  const num = String(Math.floor(1000 + Math.random() * 9000));
  return `AEV-2026-${code}${num.slice(0, 2)}`;
}

export function getAppointmentAvailability(req: Request, res: Response): void {
  const date = typeof req.query.date === 'string' ? req.query.date.trim() : '';
  const focus = typeof req.query.focus === 'string' ? req.query.focus.trim() : 'amazex';

  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    res.status(400).json({ error: 'Valid date query param (YYYY-MM-DD) is required.' });
    return;
  }

  if (focus !== 'amazex' && focus !== 'sahajo') {
    res.status(400).json({ error: "Focus query param must be 'amazex' or 'sahajo'." });
    return;
  }

  const bookedRows = db
    .prepare(
      `SELECT time_slot FROM appointments
       WHERE appointment_date = ? AND focus_area = ? AND status = 'confirmed'`
    )
    .all(date, focus) as unknown as Array<{ time_slot: string }>;

  const bookedSet = new Set(bookedRows.map((r) => r.time_slot));

  const slots = APPOINTMENT_TIME_SLOTS.map((slot) => ({
    timeSlot: slot,
    timezone: 'IST',
    available: !bookedSet.has(slot),
  }));

  res.json({
    date,
    focus,
    slots,
  });
}

export function createAppointment(req: Request, res: Response): void {
  const parsed = appointmentSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: 'Validation failed',
      details: parsed.error.flatten().fieldErrors,
    });
    return;
  }

  const {
    focusArea,
    fullName,
    email,
    phone,
    companyName,
    meetingMode,
    appointmentDate,
    timeSlot,
    notes,
  } = parsed.data;

  const existing = db
    .prepare(
      `SELECT id FROM appointments
       WHERE appointment_date = ? AND time_slot = ? AND focus_area = ? AND status = 'confirmed'`
    )
    .get(appointmentDate, timeSlot, focusArea) as { id: number } | undefined;

  if (existing) {
    res.status(409).json({
      error: `The ${timeSlot} IST slot on ${appointmentDate} is already booked for ${
        focusArea === 'amazex' ? 'Amazex Services' : 'Sahajo Product'
      }. Please choose another slot.`,
    });
    return;
  }

  const focusLabel = focusArea === 'amazex' ? 'Amazex Services' : 'Sahajo Product';
  const bookingRef = generateBookingRef();

  const result = db
    .prepare(
      `INSERT INTO appointments (
        booking_ref, focus_area, focus_label, full_name, email, phone,
        company_name, meeting_mode, appointment_date, time_slot, notes, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'confirmed')`
    )
    .run(
      bookingRef,
      focusArea,
      focusLabel,
      fullName,
      email,
      phone,
      companyName ?? '',
      meetingMode,
      appointmentDate,
      timeSlot,
      notes
    );

  const created = db
    .prepare('SELECT * FROM appointments WHERE id = ?')
    .get(Number(result.lastInsertRowid)) as unknown as AppointmentRow;

  res.status(201).json({
    message: `Appointment confirmed for ${focusLabel} on ${appointmentDate} at ${timeSlot} IST.`,
    appointment: formatAppointment(created),
  });
}

export function listAppointments(req: Request, res: Response): void {
  const focus = typeof req.query.focus === 'string' ? req.query.focus.trim() : '';

  const rows =
    focus === 'amazex' || focus === 'sahajo'
      ? (db
          .prepare('SELECT * FROM appointments WHERE focus_area = ? ORDER BY id DESC')
          .all(focus) as unknown as AppointmentRow[])
      : (db
          .prepare('SELECT * FROM appointments ORDER BY id DESC')
          .all() as unknown as AppointmentRow[]);

  res.json({
    total: rows.length,
    appointments: rows.map(formatAppointment),
  });
}

export function cancelAppointment(req: Request, res: Response): void {
  const bookingRef = String(req.params.bookingRef);
  const existing = db
    .prepare('SELECT * FROM appointments WHERE booking_ref = ?')
    .get(bookingRef) as unknown as AppointmentRow | undefined;

  if (!existing) {
    res.status(404).json({ error: 'Appointment not found.' });
    return;
  }

  db.prepare(`UPDATE appointments SET status = 'cancelled' WHERE booking_ref = ?`).run(bookingRef);

  const updated = db
    .prepare('SELECT * FROM appointments WHERE booking_ref = ?')
    .get(bookingRef) as unknown as AppointmentRow;

  res.json({
    message: `Appointment ${bookingRef} has been cancelled and the slot released.`,
    appointment: formatAppointment(updated),
  });
}
