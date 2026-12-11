"use client";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { useState } from "react";

type Fields = { name: string; business: string; phone: string; email: string; city: string; type: string; message: string };
const empty: Fields = { name: "", business: "", phone: "", email: "", city: "", type: "", message: "" };

export const enquiryTypes = [
  "Distributorship",
  "Institutional / bulk packs",
  "Retail / wholesale supply",
  "Custom labelling (as per MOQ)",
  "Product information",
  "General enquiry",
];

function validate(f: Fields, requireBusiness: boolean) {
  const e: Partial<Record<keyof Fields, string>> = {};
  if (f.name.trim().length < 2) e.name = "Please enter your full name.";
  if (requireBusiness && f.business.trim().length < 2) e.business = "Please enter your business name.";
  const digits = f.phone.replace(/[\s\-()+]/g, "");
  if (!/^\d{10,13}$/.test(digits)) e.phone = "Enter a valid phone number (10–13 digits).";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = "Enter a valid email address.";
  if (f.city.trim().length < 2) e.city = "Please enter your city and state.";
  if (!f.type) e.type = "Please choose an enquiry type.";
  if (f.message.trim().length < 10) e.message = "Please add a short message (at least 10 characters).";
  return e;
}

export default function EnquiryForm({ tone = "dark", defaultType = "", requireBusiness = true }: { tone?: "dark" | "light" | "ivory"; defaultType?: string; requireBusiness?: boolean }) {
  const [f, setF] = useState<Fields>({ ...empty, type: defaultType });
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [touched, setTouched] = useState(false);
  const [sent, setSent] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const dark = tone === "dark";
  const ivory = tone === "ivory";
  const set = (k: keyof Fields) => (ev: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const next = { ...f, [k]: ev.target.value };
    setF(next);
    if (touched) setErrors(validate(next, requireBusiness));
  };

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    setTouched(true);
    const e = validate(f, requireBusiness);
    setErrors(e);
    if (Object.keys(e).length) {
      const first = Object.keys(e)[0];
      document.getElementById(`enq-${first}`)?.focus();
      return;
    }
    setBusy(true);
    // Demo only: no backend is configured, so nothing is transmitted.
    setTimeout(() => {
      setBusy(false);
      setSent(f.name.split(" ")[0]);
      setF({ ...empty, type: defaultType });
      setTouched(false);
    }, 700);
  };

  const label = `block text-[10px] font-semibold uppercase tracking-[0.22em] ${dark ? "text-ivory/55" : ivory ? "mb-2 text-[#5C6258]" : "text-charcoal/55"}`;
  const field = `field ${dark ? "text-ivory border-ivory/25 [&>option]:text-charcoal" : ivory ? "border bg-[#F9F6EF] px-4 text-[#243C32] border-[#D6CCB9] placeholder:text-[#8B8B7C] placeholder:opacity-100 focus:border-[#B18B4C]" : "text-charcoal border-forest/25"}`;
  const err = "mt-1.5 text-[12px] text-[#f08a7e]";
  const errLight = "mt-1.5 text-[12px] text-brand";

  const F = ({ k, labelText, type = "text", auto, full, mode }: { k: keyof Fields; labelText: string; type?: string; auto?: string; full?: boolean; mode?: "tel" | "email" | "text" }) => (
    <div className={full ? "sm:col-span-2" : ""}>
      <label htmlFor={`enq-${k}`} className={label}>{labelText}</label>
      <input
        id={`enq-${k}`}
        type={type}
        value={f[k]}
        onChange={set(k)}
        autoComplete={auto}
        inputMode={mode}
        aria-invalid={Boolean(errors[k])}
        aria-describedby={errors[k] ? `enq-${k}-err` : undefined}
        className={field}
      />
      {errors[k] && <p id={`enq-${k}-err`} className={dark ? err : errLight}>{errors[k]}</p>}
    </div>
  );

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div
            key="ok"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className={`flex flex-col items-start gap-5 border p-6 sm:p-10 ${dark ? "border-gold/40 bg-deep/40" : "border-forest/15 bg-cream/60"}`}
            role="status"
          >
            <span className="grid h-14 w-14 place-items-center rounded-full bg-gold text-deep"><Check size={26} /></span>
            <h3 className={`text-3xl ${dark ? "text-ivory" : "text-forest"}`}>Thank you, {sent}.</h3>
            <p className={`max-w-md text-sm leading-relaxed ${dark ? "text-ivory/70" : "text-charcoal/70"}`}>
              Your details look good. As this is a demonstration website, enquiries are not yet connected to an inbox, so nothing has been sent.
              For an immediate response, call <a className="underline decoration-gold underline-offset-4" href="tel:+917567697000">+91 7567697000</a> or reach us on{" "}
              <a className="underline decoration-gold underline-offset-4" href="https://wa.me/917567697000" target="_blank" rel="noopener noreferrer">WhatsApp</a>.
            </p>
            <button type="button" onClick={() => setSent(null)} className={dark ? "btn-outline-light" : "btn-outline-dark"}>Send another enquiry</button>
          </motion.div>
        ) : (
          <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onSubmit={submit} noValidate className="grid grid-cols-[minmax(0,1fr)] gap-x-8 gap-y-6 sm:grid-cols-2 sm:gap-y-7">
            {F({ k: "name", labelText: "Full Name *", auto: "name" })}
            {F({ k: "business", labelText: requireBusiness ? "Business Name *" : "Business Name", auto: "organization" })}
            {F({ k: "phone", labelText: "Phone Number *", type: "tel", auto: "tel", mode: "tel" })}
            {F({ k: "email", labelText: "Email Address *", type: "email", auto: "email", mode: "email" })}
            {F({ k: "city", labelText: "City / State *", auto: "address-level2" })}
            <div>
              <label htmlFor="enq-type" className={label}>Enquiry Type *</label>
              <select id="enq-type" value={f.type} onChange={set("type")} aria-invalid={Boolean(errors.type)} className={`${field} cursor-pointer ${ivory && !f.type ? "!text-[#8B8B7C]" : ""}`}>
                <option value="">Select an option</option>
                {enquiryTypes.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
              {errors.type && <p className={dark ? err : errLight}>{errors.type}</p>}
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="enq-message" className={label}>Message *</label>
              <textarea id="enq-message" rows={4} value={f.message} onChange={set("message")} aria-invalid={Boolean(errors.message)} className={`${field} resize-none`} />
              {errors.message && <p className={dark ? err : errLight}>{errors.message}</p>}
            </div>
            <div className="flex flex-col items-stretch gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
              <p className={`text-[11px] ${dark ? "text-ivory/45" : ivory ? "text-[#8B8B7C]" : "text-charcoal/50"}`}>Demo form — submissions are validated but not transmitted.</p>
              <button type="submit" disabled={busy} className={`${dark ? "btn-ivory" : ivory ? "btn-forest !bg-[#123D2E] !text-white hover:!bg-[#0D3025]" : "btn-forest"} w-full min-w-[200px] max-sm:min-h-[50px] disabled:opacity-60 sm:w-auto`}>
                {busy ? "Sending…" : "Submit Enquiry"} <ArrowUpRight size={15} />
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
