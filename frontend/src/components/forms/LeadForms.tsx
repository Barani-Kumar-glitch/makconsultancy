import { useState, type FormEvent } from "react";
import { CheckCircle2, Send, Calendar, FileText, MonitorPlay, Mail, MessageCircle } from "lucide-react";
import { submitJsonLead, submitMultipartLead } from "../../lib/api";
import { trackDemoRequest, trackFormSubmission } from "../../lib/analytics";
import { DEFAULT_SITE_SETTINGS, FALLBACK_DIVISIONS, FALLBACK_PRODUCTS } from "../../data/fallbackData";

const inputClass =
  "w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2.5 text-sm text-[#111827] dark:text-white focus:border-[#D4A017] focus:outline-none focus:ring-2 focus:ring-[#D4A017]/25";

interface LeadLinks {
  mailtoHref: string;
  whatsappHref: string;
  delivered?: boolean;
}

function StaticLeadSuccess({
  title,
  links,
}: {
  title: string;
  links: LeadLinks | null;
}) {
  const delivered = Boolean(links?.delivered);

  return (
    <div className="rounded-2xl border border-emerald-200 bg-emerald-50 dark:bg-emerald-950/30 p-6 text-emerald-900 dark:text-emerald-200 space-y-3">
      <CheckCircle2 className="h-7 w-7 text-emerald-600" />
      <h4 className="font-display font-bold text-lg">{title}</h4>
      <p className="text-sm">
        {delivered ? (
          <>
            Your details have been sent to <strong>{DEFAULT_SITE_SETTINGS.email}</strong>. Our team will respond shortly, or you can also reach us directly below:
          </>
        ) : (
          <>
            Your details have been saved. Send your request directly to <strong>{DEFAULT_SITE_SETTINGS.email}</strong> or via WhatsApp for immediate founder response:
          </>
        )}
      </p>
      {links && (
        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href={links.mailtoHref}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#111827] px-4 py-2 text-xs font-bold text-white hover:opacity-90"
          >
            <Mail className="h-3.5 w-3.5" /> {delivered ? "Copy via Email App" : `Send to ${DEFAULT_SITE_SETTINGS.email}`}
          </a>
          <a
            href={links.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700"
          >
            <MessageCircle className="h-3.5 w-3.5" /> Send via WhatsApp
          </a>
        </div>
      )}
    </div>
  );
}

export function EnquiryForm({ defaultService = "" }: { defaultService?: string }) {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [serviceInterest, setServiceInterest] = useState(defaultService);
  const [links, setLinks] = useState<LeadLinks | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");
    const form = e.currentTarget;
    const fd = new FormData(form);
    try {
      const res = await submitMultipartLead("/enquiries/", fd);
      trackFormSubmission("enquiry", String(fd.get("service_interest") || ""));
      setLinks({ mailtoHref: res.mailtoHref, whatsappHref: res.whatsappHref, delivered: res.delivered });
      setStatus("success");
      form.reset();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Could not submit enquiry.");
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <StaticLeadSuccess
        title={links?.delivered ? "Enquiry Sent" : "Enquiry Prepared"}
        links={links}
      />
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input type="text" name="website_hp" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input name="full_name" required placeholder="Full Name *" className={inputClass} />
        <input name="email" type="email" required placeholder="Work Email *" className={inputClass} />
        <input name="phone" placeholder="Phone / WhatsApp" className={inputClass} />
        <input name="company" placeholder="Company Name" className={inputClass} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <select
          name="service_interest"
          value={serviceInterest}
          onChange={(e) => setServiceInterest(e.target.value)}
          className={inputClass}
        >
          <option value="">Select Service / Division</option>
          {FALLBACK_DIVISIONS.map((d) => (
            <option key={d.slug} value={d.name}>{d.name}</option>
          ))}
        </select>
        <select name="budget_range" className={inputClass}>
          <option value="">Estimated Budget Range</option>
          <option value="Under ₹3L / $3.5k">Under ₹3L / $3.5k</option>
          <option value="₹3L - ₹10L / $3.5k - $12k">₹3L – ₹10L / $3.5k – $12k</option>
          <option value="₹10L - ₹25L / $12k - $30k">₹10L – ₹25L / $12k – $30k</option>
          <option value="₹25L+ / $30k+">₹25L+ / $30k+</option>
        </select>
      </div>
      <textarea name="message" required rows={4} placeholder="Tell us about your project goals, timeline, and challenges *" className={inputClass} />
      <div>
        <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
          Optional Brief / RFP Attachment (PDF, DOCX, PNG, JPG, max 5MB)
        </label>
        <input name="attachment" type="file" accept=".pdf,.docx,.png,.jpg,.jpeg" className="text-xs text-slate-600 dark:text-slate-300" />
      </div>
      {status === "error" && <p className="text-xs text-red-600">{errorMsg}</p>}
      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex items-center gap-2 rounded-xl bg-gold-metallic px-6 py-3 text-sm font-bold text-[#111827] shadow-gold hover:opacity-95 disabled:opacity-60"
      >
        <Send className="h-4 w-4" /> {status === "submitting" ? "Sending..." : "Submit Enquiry"}
      </button>
    </form>
  );
}

export function QuoteRequestForm() {
  const [links, setLinks] = useState<LeadLinks | null>(null);
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");
    const data = Object.fromEntries(new FormData(e.currentTarget).entries()) as Record<string, unknown>;
    try {
      const res = await submitJsonLead("/quote-requests/", data);
      trackFormSubmission("quote_request", String(data.service_or_product || ""));
      setLinks({ mailtoHref: res.mailtoHref, whatsappHref: res.whatsappHref, delivered: res.delivered });
      setDone(true);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Could not submit quotation request.");
    } finally {
      setLoading(false);
    }
  };

  if (done) {
    return (
      <StaticLeadSuccess
        title={links?.delivered ? "Quotation Request Sent" : "Quotation Request Ready"}
        links={links}
      />
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <input type="text" name="website_hp" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input name="full_name" required placeholder="Full Name *" className={inputClass} />
        <input name="email" type="email" required placeholder="Email *" className={inputClass} />
        <input name="phone" placeholder="Phone" className={inputClass} />
        <input name="company" placeholder="Company" className={inputClass} />
      </div>
      <input name="service_or_product" required placeholder="Service or Product Name *" className={inputClass} />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input name="timeline" placeholder="Target Launch Timeline (e.g. 8 weeks)" className={inputClass} />
        <input name="budget_range" placeholder="Budget Expectation" className={inputClass} />
      </div>
      <textarea name="requirements" required rows={4} placeholder="Scope & key requirements *" className={inputClass} />
      {errorMsg && <p className="text-xs text-red-600">{errorMsg}</p>}
      <button type="submit" disabled={loading} className="inline-flex items-center gap-2 rounded-xl bg-[#111827] dark:bg-gold-metallic px-6 py-3 text-sm font-bold text-white dark:text-[#111827] disabled:opacity-60">
        <FileText className="h-4 w-4" /> {loading ? "Submitting..." : "Request Custom Quote"}
      </button>
    </form>
  );
}

export function DemoRequestForm({ defaultProduct = "" }: { defaultProduct?: string }) {
  const [links, setLinks] = useState<LeadLinks | null>(null);
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");
    const data = Object.fromEntries(new FormData(e.currentTarget).entries()) as Record<string, unknown>;
    try {
      const res = await submitJsonLead("/demo-requests/", data);
      trackDemoRequest(String(data.product_name || ""));
      setLinks({ mailtoHref: res.mailtoHref, whatsappHref: res.whatsappHref, delivered: res.delivered });
      setDone(true);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Could not submit demo request.");
    } finally {
      setLoading(false);
    }
  };

  if (done) {
    return (
      <StaticLeadSuccess
        title={links?.delivered ? "Product Demo Request Sent" : "Product Demo Request Ready"}
        links={links}
      />
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <input type="text" name="website_hp" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input name="full_name" required placeholder="Full Name *" className={inputClass} />
        <input name="email" type="email" required placeholder="Email *" className={inputClass} />
        <input name="phone" placeholder="Phone" className={inputClass} />
        <input name="company" placeholder="Company" className={inputClass} />
      </div>
      <select name="product_name" defaultValue={defaultProduct} required className={inputClass}>
        <option value="">Select Product *</option>
        {FALLBACK_PRODUCTS.map((p) => (
          <option key={p.slug} value={p.name}>{p.name}</option>
        ))}
      </select>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <input name="preferred_date" type="date" className={inputClass} />
        <input name="preferred_time" placeholder="Preferred Time (IST)" className={inputClass} />
        <input name="company_size" placeholder="Team Size (e.g. 10-50)" className={inputClass} />
      </div>
      <textarea name="notes" rows={3} placeholder="Specific modules you want to see in the demo" className={inputClass} />
      {errorMsg && <p className="text-xs text-red-600">{errorMsg}</p>}
      <button type="submit" disabled={loading} className="inline-flex items-center gap-2 rounded-xl bg-gold-metallic px-6 py-3 text-sm font-bold text-[#111827] shadow-gold disabled:opacity-60">
        <MonitorPlay className="h-4 w-4" /> {loading ? "Booking..." : "Request Live Demo"}
      </button>
    </form>
  );
}

export function ConsultationForm() {
  const [links, setLinks] = useState<LeadLinks | null>(null);
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");
    const raw = Object.fromEntries(new FormData(e.currentTarget).entries()) as Record<string, unknown>;
    const data = { ...raw, slot_duration: Number(raw.slot_duration || 30) };
    try {
      const res = await submitJsonLead("/consultations/", data);
      trackFormSubmission("consultation", String(raw.topic || ""));
      setLinks({ mailtoHref: res.mailtoHref, whatsappHref: res.whatsappHref, delivered: res.delivered });
      setDone(true);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Could not book consultation.");
    } finally {
      setLoading(false);
    }
  };

  if (done) {
    return (
      <StaticLeadSuccess
        title={links?.delivered ? "Consultation Request Sent" : "Consultation Slot Prepared"}
        links={links}
      />
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <input type="text" name="website_hp" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input name="full_name" required placeholder="Full Name *" className={inputClass} />
        <input name="email" type="email" required placeholder="Email *" className={inputClass} />
        <input name="phone" placeholder="Phone / WhatsApp" className={inputClass} />
        <select name="slot_duration" className={inputClass}>
          <option value="30">30-Minute Discovery Call</option>
          <option value="60">60-Minute Architecture Consultation</option>
        </select>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input name="preferred_date" type="date" required className={inputClass} />
        <select name="preferred_time" required className={inputClass}>
          <option value="10:00 AM IST">10:00 AM IST</option>
          <option value="11:30 AM IST">11:30 AM IST</option>
          <option value="02:30 PM IST">02:30 PM IST</option>
          <option value="04:30 PM IST">04:30 PM IST</option>
          <option value="06:00 PM IST">06:00 PM IST</option>
        </select>
      </div>
      <input name="topic" required placeholder="Consultation Topic (e.g. Custom SaaS / AI Chatbot / Cloud Migration) *" className={inputClass} />
      <textarea name="notes" rows={3} placeholder="Additional context" className={inputClass} />
      {errorMsg && <p className="text-xs text-red-600">{errorMsg}</p>}
      <button type="submit" disabled={loading} className="inline-flex items-center gap-2 rounded-xl bg-gold-metallic px-6 py-3 text-sm font-bold text-[#111827] shadow-gold disabled:opacity-60">
        <Calendar className="h-4 w-4" /> {loading ? "Scheduling..." : "Confirm Consultation Slot"}
      </button>
    </form>
  );
}
