"use client";

import { useState } from "react";
import { CheckCircle2, Send, Loader2 } from "lucide-react";
import { SERVICES } from "@/lib/data";
import { SITE, whatsappLink } from "@/lib/site";

export default function BookingForm({
  defaultService = "",
  showMessage = true,
  compact = false,
}: {
  defaultService?: string;
  showMessage?: boolean;
  compact?: boolean;
}) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    vehicle: "",
    service: defaultService,
    message: "",
  });

  const update =
    (key: keyof typeof form) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const lines = [
      `*New Service Booking — ${SITE.name}*`,
      "",
      `👤 Name: ${form.name}`,
      `📞 Phone: ${form.phone}`,
      form.vehicle ? `🚗 Vehicle: ${form.vehicle}` : "",
      form.service ? `🔧 Service: ${form.service}` : "",
      form.message ? `📝 Details: ${form.message}` : "",
    ].filter(Boolean);

    const url = whatsappLink(lines.join("\n"));

    // Brief delay for UX feedback, then open WhatsApp.
    setTimeout(() => {
      window.open(url, "_blank", "noopener,noreferrer");
      setLoading(false);
      setSubmitted(true);
    }, 700);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-flame-500/30 bg-flame-500/5 p-10 text-center">
        <CheckCircle2 className="h-14 w-14 text-flame-500" />
        <h3 className="font-display text-2xl font-bold text-navy">
          Thank you, {form.name.split(" ")[0] || "friend"}!
        </h3>
        <p className="max-w-sm text-silver-dark">
          Your booking request has been prepared in WhatsApp. Send it to us and
          our team will confirm your appointment shortly.
        </p>
        <button
          onClick={() => {
            setSubmitted(false);
            setForm({
              name: "",
              phone: "",
              vehicle: "",
              service: defaultService,
              message: "",
            });
          }}
          className="btn-secondary mt-2"
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`grid gap-4 ${compact ? "" : "sm:grid-cols-2"}`}
    >
      <div className={compact ? "" : "sm:col-span-1"}>
        <label className="label" htmlFor="bf-name">
          Full Name
        </label>
        <input
          id="bf-name"
          required
          value={form.name}
          onChange={update("name")}
          className="input"
          placeholder="e.g. Kwame Mensah"
        />
      </div>

      <div className={compact ? "" : "sm:col-span-1"}>
        <label className="label" htmlFor="bf-phone">
          Phone Number
        </label>
        <input
          id="bf-phone"
          required
          type="tel"
          value={form.phone}
          onChange={update("phone")}
          className="input"
          placeholder="e.g. 024 635 9543"
        />
      </div>

      <div className={compact ? "" : "sm:col-span-1"}>
        <label className="label" htmlFor="bf-vehicle">
          Vehicle Model
        </label>
        <input
          id="bf-vehicle"
          value={form.vehicle}
          onChange={update("vehicle")}
          className="input"
          placeholder="e.g. Toyota Corolla 2015"
        />
      </div>

      <div className={compact ? "" : "sm:col-span-1"}>
        <label className="label" htmlFor="bf-service">
          Service Needed
        </label>
        <select
          id="bf-service"
          value={form.service}
          onChange={update("service")}
          className="input appearance-none"
        >
          <option value="">Select a service…</option>
          {SERVICES.map((s) => (
            <option key={s.slug} value={s.title}>
              {s.title}
            </option>
          ))}
          <option value="Other / Not sure">Other / Not sure</option>
        </select>
      </div>

      {showMessage && (
        <div className="sm:col-span-2">
          <label className="label" htmlFor="bf-message">
            Message / Describe the issue
          </label>
          <textarea
            id="bf-message"
            rows={compact ? 3 : 4}
            value={form.message}
            onChange={update("message")}
            className="input resize-none"
            placeholder="Tell us what's happening with your vehicle…"
          />
        </div>
      )}

      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={loading}
          className="btn-primary w-full disabled:opacity-70"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Preparing…
            </>
          ) : (
            <>
              <Send className="h-4 w-4" /> Send Booking Request
            </>
          )}
        </button>
        <p className="mt-2 text-center text-xs text-silver-dark">
          Your request opens in WhatsApp so we can confirm instantly. No spam,
          ever.
        </p>
      </div>
    </form>
  );
}
