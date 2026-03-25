"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

type FAQItem = {
  q: string;
  a: string;
};

export default function FAQSection({ faqs }: { faqs: FAQItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="bg-[#F4F7FA] py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold mb-6">FAQs</h2>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-lg border border-[#E8EDF3] overflow-hidden"
            >
              <button
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
                className="w-full flex justify-between items-center p-4 text-left font-semibold"
              >
                {faq.q}

                <Plus
                  className={`transition-transform duration-300 ${
                    openIndex === index
                      ? "rotate-45 text-[#29ABE2]"
                      : "text-gray-500"
                  }`}
                />
              </button>

              {openIndex === index && (
                <div className="px-4 pb-4 text-gray-600 text-sm">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}