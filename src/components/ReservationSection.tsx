"use client";

import { useState, useEffect, useRef, type FormEvent } from "react";
import { motion } from "framer-motion";
import { CalendarDays, CheckCircle2, Clock, Users, AlertCircle } from "lucide-react";
import { teeraConfig } from "@/config/teera";

interface ReservationFormState {
  fullName: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  guests: string;
  requests: string;
}

type FormErrors = Partial<Record<keyof ReservationFormState, string>>;

function getTodayDateString() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function ReservationSection() {
  const [form, setForm] = useState<ReservationFormState>({
    fullName: "",
    phone: "",
    email: "",
    date: "",
    time: teeraConfig.reservation.timeSlots[0],
    guests: "2",
    requests: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const dateInputRef = useRef<HTMLInputElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (dateInputRef.current) {
      dateInputRef.current.min = getTodayDateString();
    }
  }, []);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedEnquiry, setSubmittedEnquiry] =
    useState<ReservationFormState | null>(null);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = "Please enter your full name.";
    }
    const cleanPhone = form.phone.replace(/[\s\-()+]/g, "");
    if (!/^\d{7,15}$/.test(cleanPhone)) {
      nextErrors.phone = "Please enter a valid contact phone number.";
    }
    if (
      form.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    ) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.date) {
      nextErrors.date = "Please choose a preferred date.";
    } else if (form.date < getTodayDateString()) {
      nextErrors.date = "Please select today or a future date.";
    }
    if (!form.time) {
      nextErrors.time = "Please select a preferred time.";
    }
    const guestNum = Number(form.guests);
    if (
      !Number.isInteger(guestNum) ||
      guestNum < 1 ||
      guestNum > teeraConfig.reservation.maxGuests
    ) {
      nextErrors.guests = `Guests must be between 1 and ${teeraConfig.reservation.maxGuests}.`;
    }
    return nextErrors;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setSubmitError(null);
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    try {
      if (teeraConfig.reservation.endpoint) {
        const response = await fetch(teeraConfig.reservation.endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
        if (!response.ok) {
          throw new Error("Unable to submit reservation enquiry right now.");
        }
      } else {
        // Demo mode simulated network pause
        await new Promise((resolve) => setTimeout(resolve, 650));
      }

      setSubmittedEnquiry({ ...form });
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmittedEnquiry(null);
    setErrors({});
    setSubmitError(null);
    setForm({
      fullName: "",
      phone: "",
      email: "",
      date: "",
      time: teeraConfig.reservation.timeSlots[0],
      guests: "2",
      requests: "",
    });
  };

  return (
    <section
      id="reserve"
      className="bg-[#182D29] py-20 sm:py-28 lg:py-32 text-[#F5F0E6]"
    >
      <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#D8C7A3]">
            {teeraConfig.reservation.eyebrow}
          </p>
          <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-normal text-[#F5F0E6]">
            {teeraConfig.reservation.heading}
          </h2>
          <p className="mt-4 mx-auto max-w-xl text-sm sm:text-base leading-relaxed text-[#F5F0E6]/75">
            {teeraConfig.reservation.subheading}
          </p>
          {teeraConfig.reservation.isDemoMode && (
            <p className="mt-5 inline-flex items-center gap-2 border border-[#D8C7A3]/30 bg-[#122320] px-4 py-1.5 text-xs text-[#D8C7A3]">
              Demo Mode: Submissions are recorded as enquiries awaiting restaurant confirmation.
            </p>
          )}
        </motion.div>

        <div className="mt-10 sm:mt-12 border border-[#D8C7A3]/25 bg-[#132421] p-6 sm:p-10">
          {submittedEnquiry ? (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="py-6 text-center"
            >
              <CheckCircle2 className="mx-auto h-11 w-11 text-[#B77C53]" />
              <p className="mt-4 text-[11px] uppercase tracking-[0.22em] text-[#D8C7A3]">
                {teeraConfig.reservation.isDemoMode
                  ? "Enquiry Recorded (Demo Mode)"
                  : "Enquiry Received"}
              </p>
              <h3 className="mt-2 font-serif text-3xl text-[#F5F0E6]">
                Thank you, {submittedEnquiry.fullName}.
              </h3>
              <p className="mt-3 mx-auto max-w-md text-sm leading-relaxed text-[#F5F0E6]/80">
                Your table request is an enquiry awaiting restaurant confirmation. Our team will reach out on{" "}
                <span className="text-[#D8C7A3]">{submittedEnquiry.phone}</span>{" "}
                to confirm availability.
              </p>

              <div className="mt-7 mx-auto max-w-md border border-[#D8C7A3]/20 bg-[#182D29]/60 p-4 text-left text-xs space-y-2 text-[#F5F0E6]/85">
                <div className="flex justify-between">
                  <span className="text-[#D8C7A3]/75">Date</span>
                  <span>{submittedEnquiry.date}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#D8C7A3]/75">Preferred Time</span>
                  <span>{submittedEnquiry.time}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#D8C7A3]/75">Guests</span>
                  <span>{submittedEnquiry.guests}</span>
                </div>
                {submittedEnquiry.requests && (
                  <div className="pt-2 border-t border-[#D8C7A3]/15">
                    <span className="block text-[#D8C7A3]/75">Special Requests</span>
                    <span className="mt-0.5 block">{submittedEnquiry.requests}</span>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="mt-8 inline-flex items-center justify-center border border-[#D8C7A3]/50 px-6 py-3 text-xs uppercase tracking-[0.18em] text-[#F5F0E6] hover:bg-[#182D29] transition-colors"
              >
                Submit Another Enquiry
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              {submitError && (
                <div
                  role="alert"
                  className="flex items-center gap-2.5 border border-[#B77C53] bg-[#B77C53]/15 p-3.5 text-sm text-[#F5F0E6]"
                >
                  <AlertCircle className="h-4 w-4 shrink-0 text-[#B77C53]" />
                  <span>{submitError}</span>
                </div>
              )}

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="res-name"
                    className="block text-[11px] uppercase tracking-[0.18em] text-[#D8C7A3]"
                  >
                    Full Name *
                  </label>
                  <input
                    id="res-name"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => {
                      setForm({ ...form, fullName: e.target.value });
                      if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                    }}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.fullName)}
                    className="mt-2 w-full border border-[#D8C7A3]/30 bg-[#182D29]/70 px-4 py-3.5 text-sm text-[#F5F0E6] placeholder:text-[#F5F0E6]/35 focus:border-[#B77C53] focus:outline-none"
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs text-[#E5A982]">{errors.fullName}</p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label
                    htmlFor="res-phone"
                    className="block text-[11px] uppercase tracking-[0.18em] text-[#D8C7A3]"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="res-phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => {
                      setForm({ ...form, phone: e.target.value });
                      if (errors.phone) setErrors({ ...errors, phone: undefined });
                    }}
                    placeholder="+91 98XXX XXXXX"
                    aria-invalid={Boolean(errors.phone)}
                    className="mt-2 w-full border border-[#D8C7A3]/30 bg-[#182D29]/70 px-4 py-3.5 text-sm text-[#F5F0E6] placeholder:text-[#F5F0E6]/35 focus:border-[#B77C53] focus:outline-none"
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs text-[#E5A982]">{errors.phone}</p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="res-email"
                    className="block text-[11px] uppercase tracking-[0.18em] text-[#D8C7A3]"
                  >
                    Email <span className="text-[#D8C7A3]/55">(Optional)</span>
                  </label>
                  <input
                    id="res-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className="mt-2 w-full border border-[#D8C7A3]/30 bg-[#182D29]/70 px-4 py-3.5 text-sm text-[#F5F0E6] placeholder:text-[#F5F0E6]/35 focus:border-[#B77C53] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-[#E5A982]">{errors.email}</p>
                  )}
                </div>

                {/* Guests */}
                <div>
                  <label
                    htmlFor="res-guests"
                    className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#D8C7A3]"
                  >
                    <Users className="h-3.5 w-3.5" />
                    Number of Guests *
                  </label>
                  <select
                    id="res-guests"
                    value={form.guests}
                    onChange={(e) =>
                      setForm({ ...form, guests: e.target.value })
                    }
                    className="mt-2 w-full border border-[#D8C7A3]/30 bg-[#182D29] px-4 py-3.5 text-sm text-[#F5F0E6] focus:border-[#B77C53] focus:outline-none"
                  >
                    {Array.from(
                      { length: teeraConfig.reservation.maxGuests },
                      (_, i) => i + 1
                    ).map((num) => (
                      <option key={num} value={num}>
                        {num} {num === 1 ? "Guest" : "Guests"}
                      </option>
                    ))}
                  </select>
                  {errors.guests && (
                    <p className="mt-1.5 text-xs text-[#E5A982]">{errors.guests}</p>
                  )}
                </div>

                {/* Date */}
                <div>
                  <label
                    htmlFor="res-date"
                    className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#D8C7A3]"
                  >
                    <CalendarDays className="h-3.5 w-3.5" />
                    Reservation Date *
                  </label>
                  <input
                    ref={dateInputRef}
                    id="res-date"
                    type="date"
                    required
                    value={form.date}
                    onChange={(e) => {
                      setForm({ ...form, date: e.target.value });
                      if (errors.date) setErrors({ ...errors, date: undefined });
                    }}
                    aria-invalid={Boolean(errors.date)}
                    className="mt-2 w-full border border-[#D8C7A3]/30 bg-[#182D29]/70 px-4 py-3.5 text-sm text-[#F5F0E6] focus:border-[#B77C53] focus:outline-none [color-scheme:dark]"
                  />
                  {errors.date && (
                    <p className="mt-1.5 text-xs text-[#E5A982]">{errors.date}</p>
                  )}
                </div>

                {/* Time */}
                <div>
                  <label
                    htmlFor="res-time"
                    className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#D8C7A3]"
                  >
                    <Clock className="h-3.5 w-3.5" />
                    Preferred Time *
                  </label>
                  <select
                    id="res-time"
                    value={form.time}
                    onChange={(e) =>
                      setForm({ ...form, time: e.target.value })
                    }
                    className="mt-2 w-full border border-[#D8C7A3]/30 bg-[#182D29] px-4 py-3.5 text-sm text-[#F5F0E6] focus:border-[#B77C53] focus:outline-none"
                  >
                    {teeraConfig.reservation.timeSlots.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Special Requests */}
              <div>
                <label
                  htmlFor="res-requests"
                  className="block text-[11px] uppercase tracking-[0.18em] text-[#D8C7A3]"
                >
                  Special Requests <span className="text-[#D8C7A3]/55">(Optional)</span>
                </label>
                <textarea
                  id="res-requests"
                  rows={3}
                  value={form.requests}
                  onChange={(e) => setForm({ ...form, requests: e.target.value })}
                  placeholder="Lakefront seating preference, celebration notes, or dietary requests..."
                  className="mt-2 w-full border border-[#D8C7A3]/30 bg-[#182D29]/70 px-4 py-3 text-sm text-[#F5F0E6] placeholder:text-[#F5F0E6]/35 focus:border-[#B77C53] focus:outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="flex w-full min-h-[52px] items-center justify-center bg-[#B77C53] px-8 py-4 text-xs font-medium uppercase tracking-[0.2em] text-[#F5F0E6] transition-colors duration-300 hover:bg-[#9B7652] disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Sending Enquiry..." : "Request Table Reservation"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
