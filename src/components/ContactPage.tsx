import React, { useState } from 'react';
import { CheckCircle2, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import {
  HARX_DISPLAY_PHONE,
  HARX_EMAIL,
  WHATSAPP_PHONE,
} from '../data/harxData';

interface ContactPageProps {
  onGoToBooking: () => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onGoToBooking }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [inquiryType, setInquiryType] = useState('Contractor Bulk Quote / BOQ');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || phone.trim().length < 7 || !message.trim()) {
      setError('Please complete your name, phone number, and message.');
      return;
    }
    setError('');
    setSubmittedRef(`HX-MSG-${Math.floor(1000 + Math.random() * 9000)}`);
  };

  const whatsappDirectUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(
    `*HARX CONTACT INQUIRY*\nName: ${name || 'Visitor'}\nTopic: ${inquiryType}\nPhone: ${phone || 'Not provided'}\nMessage: ${message || 'Requesting engineering consultation'}`
  )}`;

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-12">
      <div className="space-y-2 max-w-2xl pb-8 border-b border-[#E7E1D8] dark:border-[#2E2E32]">
        <p className="text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF]">Contact Harx</p>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#1C1C1E] dark:text-[#FAF8F5] tracking-tight">
          Speak with our engineering &amp; supply desks
        </h1>
        <p className="text-sm sm:text-base text-[#6B6760] dark:text-[#A8A29E] leading-relaxed">
          Send a Bill of Quantities (BOQ), request custom panel fabrication lead times, or coordinate a site visit in Lagos, Abuja, or nationwide.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: Office Details */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-2xl bg-white dark:bg-[#1C1C1E] border border-[#E7E1D8] dark:border-[#2E2E32] space-y-5">
            <h2 className="text-lg font-bold text-[#1C1C1E] dark:text-[#FAF8F5]">
              Nigerian Engineering Offices
            </h2>

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF] shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-[#1C1C1E] dark:text-[#FAF8F5]">
                    Lagos Showroom &amp; Panel Workshop
                  </p>
                  <p className="text-[#6B6760] dark:text-[#A8A29E]">
                    Plot 14 Admiralty Way, Lekki Phase 1, Lagos
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF] shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-[#1C1C1E] dark:text-[#FAF8F5]">
                    Abuja Regional Engineering Desk
                  </p>
                  <p className="text-[#6B6760] dark:text-[#A8A29E]">
                    22 Gana Street, Maitama, Abuja FCT
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF] shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-[#1C1C1E] dark:text-[#FAF8F5]">
                    Phone &amp; WhatsApp Sales Line
                  </p>
                  <p className="text-[#6B6760] dark:text-[#A8A29E] tabular-nums">
                    {HARX_DISPLAY_PHONE}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF] shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-[#1C1C1E] dark:text-[#FAF8F5]">
                    Engineering &amp; BOQ Email
                  </p>
                  <p className="text-[#6B6760] dark:text-[#A8A29E]">{HARX_EMAIL}</p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E7E1D8] dark:border-[#2E2E32] flex flex-wrap gap-3">
              <a
                href={`https://wa.me/${WHATSAPP_PHONE}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0F766E] text-[#FAF8F5] text-xs font-semibold hover:bg-[#115E59] transition-colors"
              >
                <span>Chat on WhatsApp</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={onGoToBooking}
                className="px-4 py-2.5 rounded-lg border border-[#E7E1D8] dark:border-[#2E2E32] bg-[#FAF8F5] dark:bg-[#141416] text-xs font-semibold text-[#1C1C1E] dark:text-[#FAF8F5] hover:bg-[#E7E1D8]/50 dark:hover:bg-[#242427] transition-colors cursor-pointer"
              >
                Book Site Survey Instead
              </button>
            </div>
          </div>
        </div>

        {/* Right: Contact / RFQ Form */}
        <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#1C1C1E] border border-[#E7E1D8] dark:border-[#2E2E32]">
          {submittedRef ? (
            <div className="py-8 space-y-5">
              <div className="flex items-start gap-3 p-4 rounded-xl bg-[#0F766E]/10 dark:bg-[#0F766E]/20 border border-[#0F766E]/25">
                <CheckCircle2 className="w-5 h-5 text-[#0F766E] dark:text-[#2DD4BF] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="text-sm font-bold text-[#1C1C1E] dark:text-[#FAF8F5]">
                    Inquiry Received · Ref {submittedRef}
                  </p>
                  <p className="text-xs text-[#6B6760] dark:text-[#A8A29E] leading-relaxed">
                    Thank you, {name}. Our Lagos/Abuja desk has logged your inquiry for{' '}
                    <strong>{inquiryType}</strong> and will respond within 2 business hours.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#0F766E] text-[#FAF8F5] text-sm font-semibold hover:bg-[#115E59] transition-colors"
                >
                  <span>Follow Up via WhatsApp</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedRef(null);
                    setMessage('');
                  }}
                  className="px-4 py-3 rounded-lg border border-[#E7E1D8] dark:border-[#2E2E32] text-sm font-medium text-[#1C1C1E] dark:text-[#FAF8F5] hover:bg-[#FAF8F5] dark:hover:bg-[#242427] cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="text-lg font-bold text-[#1C1C1E] dark:text-[#FAF8F5]">
                Send a Message or Bulk RFQ
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="ct-name" className="block text-xs font-medium text-[#6B6760] dark:text-[#A8A29E] mb-1.5">
                    Full Name / Organization
                  </label>
                  <input
                    id="ct-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Tunde Balogun"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#E7E1D8] dark:border-[#2E2E32] bg-[#FAF8F5] dark:bg-[#141416] text-sm text-[#1C1C1E] dark:text-[#FAF8F5] focus:outline-none focus:border-[#0F766E] dark:focus:border-[#2DD4BF]"
                  />
                </div>
                <div>
                  <label htmlFor="ct-phone" className="block text-xs font-medium text-[#6B6760] dark:text-[#A8A29E] mb-1.5">
                    Phone / WhatsApp Number
                  </label>
                  <input
                    id="ct-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 0802 555 0199"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#E7E1D8] dark:border-[#2E2E32] bg-[#FAF8F5] dark:bg-[#141416] text-sm text-[#1C1C1E] dark:text-[#FAF8F5] focus:outline-none focus:border-[#0F766E] dark:focus:border-[#2DD4BF]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="ct-email" className="block text-xs font-medium text-[#6B6760] dark:text-[#A8A29E] mb-1.5">
                    Email Address (Optional)
                  </label>
                  <input
                    id="ct-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.ng"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#E7E1D8] dark:border-[#2E2E32] bg-[#FAF8F5] dark:bg-[#141416] text-sm text-[#1C1C1E] dark:text-[#FAF8F5] focus:outline-none focus:border-[#0F766E] dark:focus:border-[#2DD4BF]"
                  />
                </div>
                <div>
                  <label htmlFor="ct-type" className="block text-xs font-medium text-[#6B6760] dark:text-[#A8A29E] mb-1.5">
                    Inquiry Topic
                  </label>
                  <select
                    id="ct-type"
                    value={inquiryType}
                    onChange={(e) => setInquiryType(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#E7E1D8] dark:border-[#2E2E32] bg-[#FAF8F5] dark:bg-[#141416] text-sm text-[#1C1C1E] dark:text-[#FAF8F5] focus:outline-none focus:border-[#0F766E] dark:focus:border-[#2DD4BF]"
                  >
                    <option>Contractor Bulk Quote / BOQ</option>
                    <option>Homeowner Smart Package Inquiry</option>
                    <option>Custom Control Panel Build</option>
                    <option>Warranty or Technical Support</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="ct-msg" className="block text-xs font-medium text-[#6B6760] dark:text-[#A8A29E] mb-1.5">
                  Project Details or Item List
                </label>
                <textarea
                  id="ct-msg"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share quantities, cable sizes, switch counts, or project location..."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E7E1D8] dark:border-[#2E2E32] bg-[#FAF8F5] dark:bg-[#141416] text-sm text-[#1C1C1E] dark:text-[#FAF8F5] focus:outline-none focus:border-[#0F766E] dark:focus:border-[#2DD4BF]"
                />
              </div>

              {error && (
                <p className="text-xs font-medium text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900 rounded-lg px-3 py-2">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-3 rounded-lg bg-[#0F766E] text-[#FAF8F5] text-sm font-semibold hover:bg-[#115E59] transition-colors cursor-pointer"
              >
                Submit Inquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
