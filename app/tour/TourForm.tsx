"use client";

import { FormEvent, useState } from "react";
import { tourContact } from "@/lib/contacts";

type Fields = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  preferred: string;
  street: string;
  city: string;
  zip: string;
  students: string;
  grade: string;
  date: string;
  time: string;
  notes: string;
};

const empty: Fields = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  preferred: "",
  street: "",
  city: "",
  zip: "",
  students: "",
  grade: "",
  date: "",
  time: "",
  notes: "",
};

function weekdayProblem(value: string): string | null {
  if (!value) return "Enter a date.";
  const day = new Date(`${value}T12:00:00`).getDay();
  if (day === 0 || day === 6) return "Tours are Monday through Friday.";
  const chosen = new Date(`${value}T12:00:00`);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (chosen < today) return "Choose a date that has not already passed.";
  return null;
}

function buildMailto(fields: Fields) {
  const lines = [
    "Tour request for Colorado Springs School of Technology",
    "",
    `Name: ${fields.firstName} ${fields.lastName}`,
    `Email: ${fields.email}`,
    `Phone: ${fields.phone || "Not provided"}`,
    `Preferred contact: ${fields.preferred}`,
    `Street: ${fields.street}`,
    `City: ${fields.city || "Not provided"}`,
    `ZIP: ${fields.zip}`,
    `Number of students: ${fields.students}`,
    `Grade(s): ${fields.grade}`,
    `Requested date: ${fields.date}`,
    `Requested time: ${fields.time}`,
    `Notes: ${fields.notes || "None"}`,
    "",
    "Please confirm this tour with me.",
  ];
  const subject = `CSST tour request — ${fields.firstName} ${fields.lastName}`;
  return `mailto:${tourContact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
}

const fieldClass =
  "w-full rounded-lg border px-3 py-2.5 text-base bg-white";

export default function TourForm() {
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [mailto, setMailto] = useState<string | null>(null);

  const set = (key: keyof Fields) => (value: string) => {
    setFields((prev) => ({ ...prev, [key]: value }));
  };

  function validate(next: Fields) {
    const found: Record<string, string> = {};
    if (!next.firstName.trim()) found.firstName = "Enter a first name.";
    if (!next.lastName.trim()) found.lastName = "Enter a last name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(next.email.trim())) found.email = "Enter a valid email address.";
    if (!next.preferred.trim()) found.preferred = "Enter the email or phone number you want us to use.";
    if (!next.street.trim()) found.street = "Enter a street address.";
    if (!/^\d{5}(-\d{4})?$/.test(next.zip.trim())) found.zip = "Enter a 5-digit ZIP code.";
    const count = Number(next.students);
    if (!Number.isInteger(count) || count < 1) found.students = "Enter the number of students.";
    if (!next.grade) found.grade = "Choose a grade.";
    const dateError = weekdayProblem(next.date);
    if (dateError) found.date = dateError;
    if (!next.time) found.time = "Choose a time.";
    return found;
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validate(fields);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      document.getElementById("tour-errors")?.focus();
      return;
    }
    const href = buildMailto(fields);
    setMailto(href);
    window.location.href = href;
  }

  if (mailto) {
    return (
      <div className="rounded-2xl border p-6 md:p-8" style={{ background: "var(--bg-card)", borderColor: "var(--border-accent)" }} role="status">
        <h2 className="font-display text-2xl font-black mb-3">Send the email to finish</h2>
        <p className="text-base leading-relaxed mb-4" style={{ color: "var(--text-muted)" }}>
          Your email app should open with this tour request addressed to {tourContact.name} at{" "}
          {tourContact.email}. Press send there. She will contact you to confirm the date and time.
        </p>
        <a
          href={mailto}
          className="inline-flex px-6 py-3 rounded-xl text-sm font-bold"
          style={{ background: "var(--accent)", color: "var(--on-accent)" }}
        >
          Open the email to Ashley
        </a>
      </div>
    );
  }

  const errorList = Object.entries(errors);

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="rounded-2xl border p-6 md:p-8 space-y-5"
      style={{ background: "var(--bg-card)", borderColor: "var(--border-accent)" }}
      action={`mailto:${tourContact.email}`}
      method="post"
      encType="text/plain"
    >
      {errorList.length > 0 && (
        <div
          id="tour-errors"
          tabIndex={-1}
          role="alert"
          className="rounded-lg border p-4"
          style={{ borderColor: "#7F1D1D", background: "#FEF2F2", color: "#7F1D1D" }}
        >
          <p className="font-bold mb-2">Fix these fields:</p>
          <ul className="list-disc pl-5 space-y-1">
            {errorList.map(([key, message]) => (
              <li key={key}>
                <a href={`#${key}`} className="underline underline-offset-2">{message}</a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-4">
        <Field id="firstName" label="First name" required value={fields.firstName} error={errors.firstName} onChange={set("firstName")} autoComplete="given-name" />
        <Field id="lastName" label="Last name" required value={fields.lastName} error={errors.lastName} onChange={set("lastName")} autoComplete="family-name" />
      </div>
      <Field id="email" label="Email address" required type="email" value={fields.email} error={errors.email} onChange={set("email")} autoComplete="email" />
      <Field id="phone" label="Phone number" type="tel" value={fields.phone} error={errors.phone} onChange={set("phone")} autoComplete="tel" />
      <Field
        id="preferred"
        label="How would you prefer we contact you? Enter your email or phone number."
        required
        value={fields.preferred}
        error={errors.preferred}
        onChange={set("preferred")}
        autoComplete="email"
      />
      <Field id="street" label="Street" required value={fields.street} error={errors.street} onChange={set("street")} autoComplete="street-address" />
      <div className="grid sm:grid-cols-2 gap-4">
        <Field id="city" label="City" value={fields.city} error={errors.city} onChange={set("city")} autoComplete="address-level2" />
        <Field id="zip" label="ZIP" required value={fields.zip} error={errors.zip} onChange={set("zip")} autoComplete="postal-code" inputMode="numeric" />
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <Field id="students" label="Number of students" required type="number" value={fields.students} error={errors.students} onChange={set("students")} min={1} max={12} />
        <label className="block" htmlFor="grade">
          <span className="block text-sm font-semibold mb-1.5">Grade <span className="font-normal">(required)</span></span>
          <select
            id="grade"
            name="grade"
            required
            value={fields.grade}
            onChange={(e) => set("grade")(e.target.value)}
            aria-invalid={errors.grade ? true : undefined}
            aria-describedby={errors.grade ? "grade-error" : undefined}
            className={fieldClass}
            style={{ borderColor: errors.grade ? "#7F1D1D" : "var(--border-strong)", color: "var(--text-primary)" }}
          >
            <option value="">Choose a grade</option>
            <option>9</option>
            <option>10</option>
            <option>11</option>
            <option>12</option>
            <option>More than one grade</option>
          </select>
          {errors.grade && <p id="grade-error" className="text-sm mt-1" style={{ color: "#7F1D1D" }}>{errors.grade}</p>}
        </label>
      </div>

      <fieldset className="space-y-4">
        <legend className="font-bold mb-1">Requested tour date and time</legend>
        <p className="text-sm" style={{ color: "var(--text-muted)" }}>
          Monday through Friday. We will do our best to accommodate the time you ask for, then contact you to confirm.
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          <Field id="date" label="Date you would like a tour" required type="date" value={fields.date} error={errors.date} onChange={set("date")} />
          <Field id="time" label="Time you would like a tour" required type="time" value={fields.time} error={errors.time} onChange={set("time")} />
        </div>
      </fieldset>

      <label className="block" htmlFor="notes">
        <span className="block text-sm font-semibold mb-1.5">Anything we should know</span>
        <textarea
          id="notes"
          name="notes"
          rows={4}
          value={fields.notes}
          onChange={(e) => set("notes")(e.target.value)}
          className={fieldClass}
          style={{ borderColor: "var(--border-strong)", color: "var(--text-primary)" }}
        />
      </label>

      <button
        type="submit"
        className="px-6 py-3 rounded-xl text-sm font-bold"
        style={{ background: "var(--accent)", color: "var(--on-accent)" }}
      >
        Email this request to Ashley
      </button>
      <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
        This opens your email app with the request addressed to {tourContact.name}. You send the message from there, so she can reply directly.
      </p>
    </form>
  );
}

function Field({
  id,
  label,
  required,
  type = "text",
  value,
  error,
  onChange,
  autoComplete,
  inputMode,
  min,
  max,
}: {
  id: string;
  label: string;
  required?: boolean;
  type?: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  autoComplete?: string;
  inputMode?: "numeric" | "text" | "tel" | "email";
  min?: number;
  max?: number;
}) {
  return (
    <label className="block" htmlFor={id}>
      <span className="block text-sm font-semibold mb-1.5">
        {label} {required ? <span className="font-normal">(required)</span> : null}
      </span>
      <input
        id={id}
        name={id}
        type={type}
        required={required}
        value={value}
        min={min}
        max={max}
        autoComplete={autoComplete}
        inputMode={inputMode}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={fieldClass}
        style={{ borderColor: error ? "#7F1D1D" : "var(--border-strong)", color: "var(--text-primary)" }}
      />
      {error ? <p id={`${id}-error`} className="text-sm mt-1" style={{ color: "#7F1D1D" }}>{error}</p> : null}
    </label>
  );
}
