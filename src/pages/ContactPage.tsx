import React, { useState } from 'react';
import {
  ChevronDown,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { BRAND, FAQS } from '../constants';
import { useStore } from '../context/StoreContext';
import { buildWhatsAppUrl } from '../utils/format';
import { BrandLogo } from '../components/BrandLogo';
import { DeliveryPaymentSection } from '../components/DeliveryPaymentSection';

export const ContactPage: React.FC = () => {
  const { addInquiry } = useStore();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Fragrance Recommendation');
  const [message, setMessage] = useState('');
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) return;
    const saved = addInquiry({
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      subject,
      message: message.trim(),
    });
    setSubmittedId(saved.id);
    setName('');
    setPhone('');
    setEmail('');
    setMessage('');
  };

  const directWa = buildWhatsAppUrl(
    `Assalam-o-Alaikum *${BRAND.name} (${BRAND.locationShort})*, I would like assistance choosing a fragrance.`
  );

  return (
    <div className="animate-fade-in">
      {/* Page Header */}
      <section className="border-b border-[#262420] bg-[#0e0e0e]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="mb-4 flex items-center gap-3.5">
            <BrandLogo size="md" />
            <div>
              <span className="block font-serif text-xl font-medium text-[#F5F2EA]">
                {BRAND.name}
              </span>
              <span className="block text-xs tracking-[0.14em] text-[#D4AF37] uppercase">
                {BRAND.location}
              </span>
            </div>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#F5F2EA]">
            Contact {BRAND.name}
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#A39E93]">
            Speak directly with our {BRAND.locationShort} concierge for fragrance recommendations,
            wedding or corporate gifts, or order assistance.
          </p>
        </div>
      </section>

      {/* Contact Details + Form */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Direct Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className="border border-[#262420] bg-[#141414] p-7">
              <h2 className="font-serif text-2xl text-[#F5F2EA]">Direct Lines</h2>
              <p className="mt-2 text-xs text-[#A39E93]">
                Personal assistance and order confirmation across Pakistan.
              </p>

              <div className="mt-6 space-y-5">
                <div className="border-b border-[#262420] pb-5">
                  <span className="block text-[11px] tracking-[0.12em] text-[#D4AF37] uppercase">
                    Location
                  </span>
                  <div className="mt-1.5 flex items-start gap-2.5 text-sm text-[#F5F2EA]">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                    <span>{BRAND.location}</span>
                  </div>
                  <div className="mt-2 flex items-center gap-2.5 text-xs text-[#A39E93]">
                    <Clock className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" />
                    <span>{BRAND.hours}</span>
                  </div>
                  <a
                    href={BRAND.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs text-[#E6C766] hover:text-[#F5F2EA] transition-colors"
                  >
                    <span>Open Nazimabad, Karachi on Maps</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>

                <div className="border-b border-[#262420] pb-5">
                  <span className="block text-[11px] tracking-[0.12em] text-[#D4AF37] uppercase">
                    Phone / WhatsApp
                  </span>
                  <p className="mt-1.5 text-xl font-medium text-[#F5F2EA] tabular-nums">
                    {BRAND.phoneDisplay}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    <a
                      href={BRAND.phoneTel}
                      className="inline-flex h-10 items-center gap-2 border border-[#2f2c26] px-4 text-xs font-medium text-[#F5F2EA] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      <span>Call Now</span>
                    </a>
                    <a
                      href={directWa}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center gap-2 bg-[#D4AF37] px-4 text-xs font-semibold text-[#0a0a0a] hover:bg-[#E6C766] transition-colors"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>Chat on WhatsApp</span>
                    </a>
                  </div>
                </div>

                <div>
                  <span className="block text-[11px] tracking-[0.12em] text-[#D4AF37] uppercase">
                    Email
                  </span>
                  <a
                    href={BRAND.emailHref}
                    className="mt-1.5 inline-flex items-center gap-2 text-sm text-[#F5F2EA] hover:text-[#D4AF37] transition-colors break-all"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                    <span>{BRAND.email}</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="border border-[#262420] bg-[#141414] p-7">
              <h3 className="font-serif text-xl text-[#F5F2EA]">Dispatch &amp; Coverage</h3>
              <p className="mt-2 text-xs leading-relaxed text-[#A39E93]">
                Orders confirmed before 4:00 PM in {BRAND.locationShort} are prepared for same-day
                Karachi dispatch and next-day nationwide courier pickup covering Lahore, Islamabad,
                Rawalpindi, Multan, Faisalabad, Hyderabad, Peshawar, Quetta, and 150+ cities.
              </p>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="border border-[#262420] bg-[#141414] p-7 sm:p-9">
              <h2 className="font-serif text-2xl sm:text-3xl text-[#F5F2EA]">Send an Inquiry</h2>
              <p className="mt-2 text-xs text-[#A39E93]">
                Share your question or preferred fragrance notes. Your inquiry is stored directly in
                our store inbox.
              </p>

              {submittedId ? (
                <div className="mt-6 border border-[#D4AF37]/40 bg-[#D4AF37]/10 p-6">
                  <h3 className="font-serif text-2xl text-[#E6C766]">Message Received</h3>
                  <p className="mt-2 text-sm text-[#F5F2EA]">
                    Thank you for contacting {BRAND.name}. Reference ID:{' '}
                    <span className="font-semibold tabular-nums">{submittedId}</span>. Our{' '}
                    {BRAND.locationShort} team will respond shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmittedId(null)}
                    className="mt-5 border border-[#D4AF37] px-5 py-2 text-xs text-[#E6C766] hover:bg-[#D4AF37] hover:text-[#0a0a0a] transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs tracking-[0.06em] text-[#C8C3B8]">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Bilal Ahmed"
                        className="mt-2 h-11 w-full border border-[#262420] bg-[#0d0d0d] px-3.5 text-sm text-[#F5F2EA] placeholder:text-[#6E6A60] focus:border-[#D4AF37] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs tracking-[0.06em] text-[#C8C3B8]">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="03XX-XXXXXXX"
                        className="mt-2 h-11 w-full border border-[#262420] bg-[#0d0d0d] px-3.5 text-sm text-[#F5F2EA] placeholder:text-[#6E6A60] focus:border-[#D4AF37] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs tracking-[0.06em] text-[#C8C3B8]">
                        Email (Optional)
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-2 h-11 w-full border border-[#262420] bg-[#0d0d0d] px-3.5 text-sm text-[#F5F2EA] placeholder:text-[#6E6A60] focus:border-[#D4AF37] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs tracking-[0.06em] text-[#C8C3B8]">
                        Subject
                      </label>
                      <select
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="mt-2 h-11 w-full border border-[#262420] bg-[#0d0d0d] px-3.5 text-sm text-[#F5F2EA] focus:border-[#D4AF37] focus:outline-none"
                      >
                        <option>Fragrance Recommendation</option>
                        <option>Order Status / Delivery</option>
                        <option>Tester Bottle Request</option>
                        <option>Bulk / Wedding / Corporate Gifts</option>
                        <option>Exchange or Support</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs tracking-[0.06em] text-[#C8C3B8]">
                      Message *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="How may we assist you today?"
                      className="mt-2 w-full border border-[#262420] bg-[#0d0d0d] p-3.5 text-sm text-[#F5F2EA] placeholder:text-[#6E6A60] focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex h-12 items-center gap-2 bg-[#D4AF37] px-7 text-xs font-semibold tracking-[0.08em] text-[#0a0a0a] transition-colors hover:bg-[#E6C766] uppercase cursor-pointer"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Delivery & Payment Methods */}
      <DeliveryPaymentSection />

      {/* FAQ Section */}
      <section className="border-t border-[#262420] bg-[#0e0e0e]">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs tracking-[0.16em] text-[#D4AF37] uppercase">Helpful Answers</p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-[#F5F2EA]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-10 divide-y divide-[#262420] border-y border-[#262420]">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer"
                  >
                    <span className="font-serif text-xl text-[#F5F2EA]">{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#D4AF37] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-5 text-sm leading-relaxed text-[#A39E93]">{item.a}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
