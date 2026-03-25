"use client";

import { useState } from "react";
import { X } from "lucide-react";

const services = [
  "Export Seaworthy Packaging",
  "Container Lashing & Vacuum Packaging",
  "ODC (Over Dimensional Cargo) Packaging",
  "Industrial Packaging Solutions",
  "Wooden Crates & Pallets",
];

export default function EnquiryButton() {
  const [open, setOpen] = useState(false);
  const [showThankYou, setShowThankYou] = useState(false);

  return (
    <>
      {/* 🔵 Sticky Button */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
        <button
          onClick={() => setOpen(true)}
          className="bg-gradient-to-r from-[#29ABE2] to-[#1A8EC0] text-white w-[220px] py-3 rounded-full text-center shadow-lg font-dm font-semibold text-sm hover:scale-105 transition-all"
        >
          Enquiry Now
        </button>
      </div>

      {/* 🔥 Modal */}
      {open && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">

          <div className="bg-white w-full max-w-md rounded-2xl p-6 relative shadow-xl animate-fade-in-up">

            {/* Close */}
            <button
              onClick={() => setOpen(false)}
              className="absolute top-4 right-4 text-[#6B7A8D] hover:text-[#0D1B2E]"
            >
              <X size={20} />
            </button>

            {/* Title */}
            <h2 className="font-syne font-bold text-xl text-[#0D1B2E] mb-4">
              Send Enquiry
            </h2>

            {/* ✅ FORM */}
            <form
              className="space-y-4"
              onSubmit={async (e) => {
                e.preventDefault();

                const formData = new FormData(e.currentTarget);

                const res = await fetch(
                  "https://floralwhite-mule-875701.hostingersite.com/om-india/api/send-mail.php",
                  {
                    method: "POST",
                    body: formData,
                  }
                );

                if (res.ok) {
                  setShowThankYou(true);
                  setOpen(false);
                  e.currentTarget.reset();
                } else {
                  alert("Failed to send enquiry");
                }
              }}
            >
              <input
                name="fullName"
                type="text"
                placeholder="Your Name"
                required
                className="w-full border border-[#E8EDF3] rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-[#29ABE2]"
              />

              <input
                name="email"
                type="email"
                placeholder="Email Address"
                required
                className="w-full border border-[#E8EDF3] rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-[#29ABE2]"
              />

              <input
                name="phone"
                type="tel"
                placeholder="Phone Number"
                required
                className="w-full border border-[#E8EDF3] rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-[#29ABE2]"
              />

              <select
                name="service"
                required
                className="w-full border border-[#E8EDF3] rounded-lg px-4 py-2 text-sm bg-white focus:outline-none focus:border-[#29ABE2]"
                defaultValue=""
              >
                <option value="" disabled>
                  Select Service
                </option>

                {services.map((service) => (
                  <option key={service} value={service}>
                    {service}
                  </option>
                ))}
              </select>

              <textarea
                name="message"
                placeholder="Your Requirement"
                rows={3}
                required
                className="w-full border border-[#E8EDF3] rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-[#29ABE2]"
              />

              <button
                type="submit"
                className="w-full btn-primary py-2.5 rounded-lg text-sm font-semibold"
              >
                Submit Enquiry
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ✅ THANK YOU POPUP */}
      {showThankYou && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full text-center shadow-xl">

            <h2 className="font-syne font-bold text-xl text-[#0D1B2E] mb-2">
              Thank You!
            </h2>

            <p className="text-[#6B7A8D] text-sm mb-5">
              Your enquiry has been submitted successfully.
            </p>

            {/* WhatsApp */}
            <a
              href="https://wa.me/919970876787?text=Hello, I have submitted an enquiry."
              target="_blank"
              className="block w-full bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg mb-3 font-semibold transition"
            >
              Send Request on WhatsApp
            </a>

            <button
              onClick={() => setShowThankYou(false)}
              className="text-sm text-[#29ABE2] font-medium"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}