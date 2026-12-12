import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  Layers,
  Phone,
  RotateCcw,
  Sparkles,
  Video,
  Building2,
  X,
} from 'lucide-react';
import { api } from '../lib/api';
import type {
  AppointmentFocus,
  AppointmentRecord,
  AppointmentSlot,
  MeetingMode,
} from '../types';

interface AppointmentModalProps {
  preselectedFocus?: AppointmentFocus;
  onClose: () => void;
}

const DEFAULT_SLOTS: AppointmentSlot[] = [
  { timeSlot: '10:30 AM', timezone: 'IST', available: true },
  { timeSlot: '12:00 PM', timezone: 'IST', available: true },
  { timeSlot: '02:30 PM', timezone: 'IST', available: true },
  { timeSlot: '04:30 PM', timezone: 'IST', available: true },
  { timeSlot: '06:00 PM', timezone: 'IST', available: true },
];

function getTodayDateString(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getUpcomingBusinessDays(count = 5): { value: string; label: string }[] {
  const days: { value: string; label: string }[] = [];
  const cursor = new Date();
  while (days.length < count) {
    const dayOfWeek = cursor.getDay();
    if (dayOfWeek !== 0 && dayOfWeek !== 6) {
      const y = cursor.getFullYear();
      const m = String(cursor.getMonth() + 1).padStart(2, '0');
      const d = String(cursor.getDate()).padStart(2, '0');
      const label = cursor.toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
      });
      days.push({ value: `${y}-${m}-${d}`, label });
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
}

function downloadICSFile(record: AppointmentRecord): void {
  const [timePart, meridiem] = record.timeSlot.split(' ');
  const [rawHour, rawMin] = timePart.split(':').map(Number);
  let hour24 = rawHour;
  if (meridiem === 'PM' && rawHour !== 12) hour24 += 12;
  if (meridiem === 'AM' && rawHour === 12) hour24 = 0;

  const dateCompact = record.appointmentDate.replace(/-/g, '');
  const startHH = String(hour24).padStart(2, '0');
  const startMM = String(rawMin).padStart(2, '0');

  const endTotalMins = hour24 * 60 + rawMin + 45;
  const endHH = String(Math.floor(endTotalMins / 60)).padStart(2, '0');
  const endMM = String(endTotalMins % 60).padStart(2, '0');

  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//AEVYOM Technologies//Appointment Booking//EN',
    'BEGIN:VEVENT',
    `UID:${record.bookingRef}@aevyom.com`,
    `DTSTAMP:${dateCompact}T${startHH}${startMM}00`,
    `DTSTART;TZID=Asia/Kolkata:${dateCompact}T${startHH}${startMM}00`,
    `DTEND;TZID=Asia/Kolkata:${dateCompact}T${endHH}${endMM}00`,
    `SUMMARY:AEVYOM® ${record.focusLabel} Appointment (${record.bookingRef})`,
    `DESCRIPTION:Focus: ${record.focusLabel}\\nMode: ${record.meetingMode}\\nContact: ${record.fullName} (${record.phone})\\nNotes: ${record.notes.replace(/\n/g, ' ')}`,
    `LOCATION:${record.meetingMode}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsLines], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${record.bookingRef}-${record.focusArea}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function AppointmentModal({ preselectedFocus, onClose }: AppointmentModalProps) {
  const businessDays = useMemo(() => getUpcomingBusinessDays(5), []);
  const minDate = useMemo(() => getTodayDateString(), []);

  const [focusArea, setFocusArea] = useState<AppointmentFocus>(preselectedFocus ?? 'amazex');
  const [appointmentDate, setAppointmentDate] = useState<string>(businessDays[0]?.value ?? minDate);
  const [slots, setSlots] = useState<AppointmentSlot[]>(DEFAULT_SLOTS);
  const [loadingSlots, setLoadingSlots] = useState<boolean>(true);
  const [timeSlot, setTimeSlot] = useState<string>('10:30 AM');

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [meetingMode, setMeetingMode] = useState<MeetingMode>('Video Call');
  const [notes, setNotes] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState<AppointmentRecord | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  useEffect(() => {
    let active = true;
    setLoadingSlots(true);
    setError('');
    api
      .getAppointmentAvailability(appointmentDate, focusArea)
      .then((res) => {
        if (!active) return;
        setSlots(res.slots);
        const firstAvailable = res.slots.find((s) => s.available);
        if (firstAvailable && !res.slots.find((s) => s.timeSlot === timeSlot && s.available)) {
          setTimeSlot(firstAvailable.timeSlot);
        }
      })
      .catch(() => {
        if (active) setSlots(DEFAULT_SLOTS);
      })
      .finally(() => {
        if (active) setLoadingSlots(false);
      });
    return () => {
      active = false;
    };
  }, [appointmentDate, focusArea]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    const chosenSlot = slots.find((s) => s.timeSlot === timeSlot);
    if (chosenSlot && !chosenSlot.available) {
      setError('Selected time slot is no longer available. Please pick another slot.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await api.createAppointment({
        focusArea,
        fullName,
        email,
        phone,
        companyName,
        meetingMode,
        appointmentDate,
        timeSlot,
        notes,
      });
      setConfirmed(res.appointment);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to complete booking.');
      // Refresh slots in case of 409 conflict
      api
        .getAppointmentAvailability(appointmentDate, focusArea)
        .then((res) => setSlots(res.slots))
        .catch(() => {});
    } finally {
      setSubmitting(false);
    }
  };

  const handleBookAnother = () => {
    setConfirmed(null);
    setNotes('');
    setError('');
    api
      .getAppointmentAvailability(appointmentDate, focusArea)
      .then((res) => {
        setSlots(res.slots);
        const nextOpen = res.slots.find((s) => s.available);
        if (nextOpen) setTimeSlot(nextOpen.timeSlot);
      })
      .catch(() => {});
  };

  const inputClass =
    'w-full rounded-xl border border-[#E2DDD2] dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2.5 text-sm text-[#0B0F17] dark:text-white placeholder:text-slate-400 focus:border-[#6D28D9] dark:focus:border-[#A78BFA] focus:outline-none';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Book AEVYOM Appointment"
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-[#E2DDD2] dark:border-slate-800 bg-[#FAF9F5] dark:bg-[#0B1120] shadow-elevated"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between border-b border-[#E2DDD2] dark:border-slate-800 bg-white/95 dark:bg-[#0B1120]/95 px-6 py-4 backdrop-blur-md">
          <div>
            <div className="font-mono text-[10px] font-semibold tracking-[0.2em] text-[#6D28D9] dark:text-[#A78BFA] uppercase">
              AEVYOM APPOINTMENT SCHEDULER
            </div>
            <h3 className="mt-0.5 text-lg font-extrabold text-[#0B0F17] dark:text-white">
              {confirmed
                ? 'Appointment Confirmed'
                : 'Book an Amazex Services or Sahajo Product Session'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close appointment modal"
            className="rounded-lg border border-[#E2DDD2] dark:border-slate-700 p-1.5 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6">
          {confirmed ? (
            /* Confirmation View */
            <div className="space-y-6">
              <div className="rounded-2xl border border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/70 dark:bg-emerald-950/30 p-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-600 text-white">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <div>
                      <div className="font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                        BOOKING REFERENCE: {confirmed.bookingRef}
                      </div>
                      <h4 className="text-lg font-extrabold text-[#0B0F17] dark:text-white">
                        {confirmed.focusLabel} — Confirmed
                      </h4>
                    </div>
                  </div>
                  <span
                    className="self-start sm:self-center rounded-full px-3 py-1 font-mono text-xs font-bold text-white"
                    style={{
                      backgroundColor: confirmed.focusArea === 'amazex' ? '#0EA5E9' : '#F97316',
                    }}
                  >
                    {confirmed.focusArea === 'amazex' ? 'AMAZEX SERVICES' : 'SAHAJO PRODUCT'}
                  </span>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div className="rounded-xl border border-emerald-200/80 dark:border-emerald-900/50 bg-white dark:bg-[#0E1422] p-3.5">
                    <div className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                      DATE &amp; TIME
                    </div>
                    <div className="mt-1 text-sm font-bold text-[#0B0F17] dark:text-white">
                      {confirmed.appointmentDate}
                    </div>
                    <div className="font-mono text-xs text-[#6D28D9] dark:text-[#A78BFA]">
                      {confirmed.timeSlot} IST
                    </div>
                  </div>

                  <div className="rounded-xl border border-emerald-200/80 dark:border-emerald-900/50 bg-white dark:bg-[#0E1422] p-3.5">
                    <div className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                      MEETING MODE
                    </div>
                    <div className="mt-1 text-sm font-bold text-[#0B0F17] dark:text-white">
                      {confirmed.meetingMode}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      45-min dedicated session
                    </div>
                  </div>

                  <div className="rounded-xl border border-emerald-200/80 dark:border-emerald-900/50 bg-white dark:bg-[#0E1422] p-3.5">
                    <div className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                      CONTACT
                    </div>
                    <div className="mt-1 text-sm font-bold text-[#0B0F17] dark:text-white truncate">
                      {confirmed.fullName}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                      {confirmed.email} • {confirmed.phone}
                    </div>
                  </div>
                </div>

                <div className="mt-4 rounded-xl border border-emerald-200/80 dark:border-emerald-900/50 bg-white dark:bg-[#0E1422] p-3.5">
                  <div className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                    REQUESTED DETAILS / AGENDA
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {confirmed.notes}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => downloadICSFile(confirmed)}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#6D28D9] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#5B21B6] transition-colors"
                >
                  <Download className="h-4 w-4" />
                  Download Calendar Invite (.ics)
                </button>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handleBookAnother}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2DDD2] dark:border-slate-700 bg-white dark:bg-[#0E1422] px-4 py-2.5 text-sm font-semibold text-[#0B0F17] dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Book Another Appointment
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-xl border border-[#E2DDD2] dark:border-slate-700 px-4 py-2.5 text-sm font-semibold text-slate-600 dark:text-slate-300"
                  >
                    Done
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* 3-Step Booking Form */
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* STEP 1: Choose Focus Area */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-[#6D28D9] text-white">
                    STEP 01
                  </span>
                  <span className="text-sm font-bold text-[#0B0F17] dark:text-white">
                    Choose What You Need Details For
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {/* Card A: Amazex */}
                  <button
                    type="button"
                    onClick={() => setFocusArea('amazex')}
                    className={`rounded-2xl border p-4 text-left transition-all ${
                      focusArea === 'amazex'
                        ? 'border-[#0EA5E9] bg-[#0EA5E9]/[0.06] dark:bg-[#0EA5E9]/15 ring-1 ring-[#0EA5E9]/30'
                        : 'border-[#E2DDD2] dark:border-slate-800 bg-white dark:bg-[#0E1422] hover:border-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold text-[#0EA5E9] uppercase">
                        <Sparkles className="h-3.5 w-3.5" />
                        Card A • Services
                      </span>
                      <span
                        className={`h-3 w-3 rounded-full border-2 ${
                          focusArea === 'amazex'
                            ? 'border-[#0EA5E9] bg-[#0EA5E9]'
                            : 'border-slate-300 dark:border-slate-600'
                        }`}
                      />
                    </div>
                    <div className="mt-2 text-base font-extrabold text-[#0B0F17] dark:text-white">
                      Amazex (Services &amp; AI Solutions)
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      AI agents, intelligent automation, custom engineering services, and enterprise
                      integration.
                    </p>
                  </button>

                  {/* Card B: Sahajo */}
                  <button
                    type="button"
                    onClick={() => setFocusArea('sahajo')}
                    className={`rounded-2xl border p-4 text-left transition-all ${
                      focusArea === 'sahajo'
                        ? 'border-[#F97316] bg-[#F97316]/[0.06] dark:bg-[#F97316]/15 ring-1 ring-[#F97316]/30'
                        : 'border-[#E2DDD2] dark:border-slate-800 bg-white dark:bg-[#0E1422] hover:border-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold text-[#F97316] uppercase">
                        <Layers className="h-3.5 w-3.5" />
                        Card B • Product
                      </span>
                      <span
                        className={`h-3 w-3 rounded-full border-2 ${
                          focusArea === 'sahajo'
                            ? 'border-[#F97316] bg-[#F97316]'
                            : 'border-slate-300 dark:border-slate-600'
                        }`}
                      />
                    </div>
                    <div className="mt-2 text-base font-extrabold text-[#0B0F17] dark:text-white">
                      Sahajo (Product &amp; Platform Walkthrough)
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      Product details, live workflow demos, POS/ERP/inventory capabilities, and
                      deployment fit.
                    </p>
                  </button>
                </div>
              </div>

              {/* STEP 2: Pick Date & Time Slot */}
              <div className="rounded-2xl border border-[#E2DDD2] dark:border-slate-800 bg-white dark:bg-[#0E1422] p-4 sm:p-5">
                <div className="flex items-center gap-2 mb-4">
                  <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-[#6D28D9] text-white">
                    STEP 02
                  </span>
                  <span className="text-sm font-bold text-[#0B0F17] dark:text-white">
                    Pick Date &amp; Available Slot (IST)
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
                  <div className="md:col-span-5">
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                      <Calendar className="inline h-3.5 w-3.5 mr-1 text-[#6D28D9]" />
                      Select Date *
                    </label>
                    <input
                      type="date"
                      required
                      min={minDate}
                      value={appointmentDate}
                      onChange={(e) => setAppointmentDate(e.target.value)}
                      className={inputClass}
                    />
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {businessDays.slice(0, 3).map((d) => (
                        <button
                          key={d.value}
                          type="button"
                          onClick={() => setAppointmentDate(d.value)}
                          className={`rounded-lg border px-2 py-1 font-mono text-[10px] font-semibold transition-colors ${
                            appointmentDate === d.value
                              ? 'border-[#6D28D9] bg-[#6D28D9]/10 text-[#6D28D9] dark:text-[#A78BFA]'
                              : 'border-[#E2DDD2] dark:border-slate-700 text-slate-500 dark:text-slate-400'
                          }`}
                        >
                          {d.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="md:col-span-7">
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                      <Clock className="inline h-3.5 w-3.5 mr-1 text-[#6D28D9]" />
                      Available Time Slots ({focusArea === 'amazex' ? 'Amazex' : 'Sahajo'}) *
                    </label>
                    {loadingSlots ? (
                      <div className="py-4 font-mono text-xs text-slate-400">
                        CHECKING LIVE AVAILABILITY...
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {slots.map((slot) => {
                          const isSelected = timeSlot === slot.timeSlot && slot.available;
                          return (
                            <button
                              key={slot.timeSlot}
                              type="button"
                              disabled={!slot.available}
                              onClick={() => setTimeSlot(slot.timeSlot)}
                              className={`rounded-xl border px-3 py-2 text-center font-mono text-xs font-semibold transition-all ${
                                !slot.available
                                  ? 'cursor-not-allowed border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900/50 text-slate-400 line-through opacity-60'
                                  : isSelected
                                  ? 'border-[#6D28D9] bg-[#6D28D9] text-white shadow-sm'
                                  : 'border-[#E2DDD2] dark:border-slate-700 bg-[#FAF9F5] dark:bg-slate-900 text-[#0B0F17] dark:text-slate-200 hover:border-[#6D28D9]/50'
                              }`}
                            >
                              {slot.timeSlot}
                              {!slot.available && (
                                <span className="block text-[9px] no-underline">Booked</span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* STEP 3: Contact & Detail Requirements */}
              <div className="rounded-2xl border border-[#E2DDD2] dark:border-slate-800 bg-white dark:bg-[#0E1422] p-4 sm:p-5 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-[#6D28D9] text-white">
                    STEP 03
                  </span>
                  <span className="text-sm font-bold text-[#0B0F17] dark:text-white">
                    Contact &amp; Detail Requirements
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Rohan Sharma"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="rohan@enterprise.com"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Company Name (Optional)
                    </label>
                    <input
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="Apex Retail Group"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    Preferred Meeting Mode *
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(
                      [
                        { mode: 'Video Call' as const, icon: Video },
                        { mode: 'Phone Call' as const, icon: Phone },
                        { mode: 'In-Person / Demo' as const, icon: Building2 },
                      ] as const
                    ).map(({ mode, icon: Icon }) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setMeetingMode(mode)}
                        className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-all ${
                          meetingMode === mode
                            ? 'border-[#6D28D9] bg-[#6D28D9]/10 text-[#6D28D9] dark:text-[#A78BFA]'
                            : 'border-[#E2DDD2] dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5 shrink-0" />
                        <span className="truncate">{mode}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Specific Topic / Questions *
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={`What details are you looking for regarding ${
                      focusArea === 'amazex' ? 'Amazex services & AI integration' : 'Sahajo product, POS/ERP & pricing'
                    }?`}
                    className={inputClass}
                  />
                </div>
              </div>

              {error && (
                <div className="rounded-xl border border-rose-200 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 px-4 py-3 text-xs font-medium text-rose-700 dark:text-rose-300">
                  {error}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-xl border border-[#E2DDD2] dark:border-slate-700 px-4 py-2.5 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting || loadingSlots}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#6D28D9] to-[#7C3AED] px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:brightness-110 disabled:opacity-60 transition-all"
                >
                  {submitting ? 'Confirming Appointment...' : 'Confirm Appointment'}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
