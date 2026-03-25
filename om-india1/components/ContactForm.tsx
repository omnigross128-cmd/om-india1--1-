"use client";
import { useState } from "react";
import { Send, CheckCircle, Loader } from "lucide-react";

const serviceOptions = [
  "Export Seaworthy Packaging",
  "Container Lashing & Vacuum Packaging",
  "ODC (Over Dimensional Cargo) Packaging",
  "Industrial Export Packaging",
  "EPE Foam Products",
  "Wooden Crates & Skids",
  "Other / Custom Requirement",
];

interface FormState {
  name: string;
  company: string;
  phone: string;
  email: string;
  service: string;
  message: string;
}

export default function ContactForm() {
  const [form, setForm] = useState<FormState>({
    name: "", company: "", phone: "", email: "", service: "", message: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState<Partial<FormState>>({});

  const validate = () => {
    const e: Partial<FormState> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.phone.trim()) e.phone = "Phone is required";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = "Valid email required";
    if (!form.message.trim()) e.message = "Message is required";
    return e;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSuccess(true);
  };

  const field = (key: keyof FormState, label: string, type = "text", placeholder = "") => (
    <div>
      <label className="block text-sm font-dm font-medium text-[#2C4A6E] mb-1.5">{label}</label>
      <input
        type={type}
        value={form[key]}
        onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
        placeholder={placeholder || label}
        className={`w-full px-4 py-3 rounded-lg border font-dm text-sm text-[#0D1B2E] bg-white focus:outline-none focus:ring-2 focus:ring-[#29ABE2]/30 focus:border-[#29ABE2] transition-colors placeholder-[#6B7A8D]/60 ${errors[key] ? "border-red-400" : "border-[#E8EDF3]"}`}
      />
      {errors[key] && <p className="text-red-500 text-xs mt-1">{errors[key]}</p>}
    </div>
  );

  if (success) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <CheckCircle className="text-[#29ABE2] mb-4" size={56} />
        <h3 className="font-syne font-bold text-[#0D1B2E] text-2xl mb-2">Enquiry Submitted!</h3>
        <p className="text-[#6B7A8D] font-dm text-sm max-w-sm">
          Thank you for reaching out. Our team will contact you within 24 hours with a customized packaging solution.
        </p>
        <button
          onClick={() => { setSuccess(false); setForm({ name:"",company:"",phone:"",email:"",service:"",message:"" }); }}
          className="mt-6 btn-primary px-6 py-2.5 rounded-lg font-dm font-semibold text-sm text-white"
        >
          Submit Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {field("name", "Full Name *", "text", "Your full name")}
        {field("company", "Company Name", "text", "Your company (optional)")}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {field("phone", "Phone Number *", "tel", "+91 XXXXX XXXXX")}
        {field("email", "Email Address *", "email", "you@company.com")}
      </div>
      <div>
        <label className="block text-sm font-dm font-medium text-[#2C4A6E] mb-1.5">Service Interest</label>
        <select
          value={form.service}
          onChange={(e) => setForm((f) => ({ ...f, service: e.target.value }))}
          className="w-full px-4 py-3 rounded-lg border border-[#E8EDF3] font-dm text-sm text-[#0D1B2E] bg-white focus:outline-none focus:ring-2 focus:ring-[#29ABE2]/30 focus:border-[#29ABE2] transition-colors"
        >
          <option value="">Select a service...</option>
          {serviceOptions.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      </div>
      <div>
        <label className="block text-sm font-dm font-medium text-[#2C4A6E] mb-1.5">Message / Requirements *</label>
        <textarea
          value={form.message}
          onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
          rows={4}
          placeholder="Describe your packaging requirements — cargo type, dimensions, destination, quantity..."
          className={`w-full px-4 py-3 rounded-lg border font-dm text-sm text-[#0D1B2E] bg-white focus:outline-none focus:ring-2 focus:ring-[#29ABE2]/30 focus:border-[#29ABE2] transition-colors placeholder-[#6B7A8D]/60 resize-none ${errors.message ? "border-red-400" : "border-[#E8EDF3]"}`}
        />
        {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full btn-primary py-3.5 rounded-lg font-syne font-bold text-white text-sm flex items-center justify-center gap-2 disabled:opacity-70"
      >
        {loading ? (
          <><Loader size={16} className="animate-spin" /> Processing...</>
        ) : (
          <><Send size={16} /> Send Enquiry</>
        )}
      </button>
      <p className="text-center text-xs text-[#6B7A8D] font-dm">
        We respond within 24 hours · Your data is secure and private
      </p>
    </form>
  );
}
