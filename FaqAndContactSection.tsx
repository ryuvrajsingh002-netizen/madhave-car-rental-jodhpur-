import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Plus,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  FAQ_ITEMS,
  buildQuickWhatsAppUrl,
} from '../data/fleetData';

export default function FaqAndContactSection() {
  const [openFaq, setOpenFaq] = useState<string | null>(FAQ_ITEMS[0].id);
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactError, setContactError] = useState<string | null>(null);
  const [contactSentUrl, setContactSentUrl] = useState<string | null>(null);

  const handleContactSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setContactError(null);
    if (!contactName.trim() || contactPhone.replace(/\D/g, '').length < 10) {
      setContactError('Please enter your name and a valid 10-digit mobile number.');
      return;
    }
    const text = `Hello Mahadev Car Rental - Jodhpur,\nName: ${contactName.trim()}\nPhone: ${contactPhone.trim()}\nInquiry: ${
      contactMessage.trim() || 'I would like to inquire about car rentals in Jodhpur.'
    }`;
    const url = buildQuickWhatsAppUrl(text);
    setContactSentUrl(url);

    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <>
      {/* FAQ Section */}
      <section id="faq" className="relative bg-[#050505] py-20 lg:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-medium tracking-[0.2em] text-[#00D5E8] uppercase">
              Quick Answers
            </p>
            <h2 className="font-display mt-2 text-4xl font-bold tracking-[0.04em] text-white uppercase sm:text-5xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaq === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : item.id)}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left transition-colors hover:text-[#00D5E8]"
                  >
                    <span className="font-display text-xl font-semibold tracking-wide text-white uppercase sm:text-2xl">
                      {item.question}
                    </span>
                    <Plus
                      className={`h-5 w-5 shrink-0 text-[#00D5E8] transition-transform duration-200 ${
                        isOpen ? 'rotate-45 text-[#D4AF37]' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 text-sm leading-relaxed text-[#A0A0A0] max-w-3xl">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="relative border-t border-white/8 bg-[#0B0B0D] py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="border-b border-white/10 pb-8">
            <p className="text-xs font-medium tracking-[0.2em] text-[#D4AF37] uppercase">
              Get In Touch
            </p>
            <h2 className="font-display mt-2 text-4xl font-bold tracking-[0.04em] text-white uppercase sm:text-5xl">
              Contact Mahadev Car Rental
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
            {/* Business Details + Location Card */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-6">
              <div className="showroom-card-surface rounded-sm p-6 sm:p-8">
                <h3 className="font-display text-2xl font-bold tracking-[0.08em] text-white uppercase">
                  {BUSINESS_INFO.brandName}
                </h3>
                <p className="mt-2 inline-flex items-center gap-2 text-sm text-[#D4AF37]">
                  <MapPin className="h-4 w-4 shrink-0" />
                  <span>{BUSINESS_INFO.city}</span>
                </p>

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {BUSINESS_INFO.phones.map((phone) => (
                    <a
                      key={phone.raw}
                      href={phone.tel}
                      className="flex flex-col rounded-sm border border-white/12 bg-[#101215] px-3.5 py-3 transition-colors hover:border-[#00D5E8]/60"
                    >
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#00D5E8] uppercase">
                        <Phone className="h-3 w-3" />
                        Call
                      </span>
                      <span className="mt-1 font-display text-lg font-bold tracking-wide text-white tabular-nums">
                        {phone.raw}
                      </span>
                    </a>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={buildQuickWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="showroom-cyan-btn inline-flex h-11 items-center gap-2 rounded-sm px-5 text-xs font-semibold tracking-[0.14em] text-white uppercase"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp {BUSINESS_INFO.whatsappDisplay}
                  </a>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Jodhpur,+Rajasthan,+India"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-2 rounded-sm border border-white/15 bg-transparent px-5 text-xs font-semibold tracking-[0.12em] text-white/90 uppercase transition-colors hover:border-[#D4AF37]/60 hover:text-[#F6E299]"
                  >
                    Open Jodhpur Map
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              {/* Clean Service-Area Map (Jodhpur, Rajasthan, India — no unverified street address) */}
              <div className="relative h-60 overflow-hidden rounded-sm border border-white/12 bg-[#0d1014]">
                <iframe
                  title="Jodhpur, Rajasthan Service Area Map"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=72.92%2C26.20%2C73.12%2C26.35&layer=mapnik&marker=26.2389%2C73.0243"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full grayscale invert contrast-90 opacity-85"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#050505]/90 to-transparent px-4 py-2.5">
                  <p className="text-[11px] font-medium tracking-wide text-white/85">
                    Serving Jodhpur City, Airport, Railway Station &amp; Rajasthan Routes
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Contact Inquiry Form */}
            <div className="showroom-glass flex flex-col justify-center rounded-sm p-6 sm:p-8 lg:col-span-6">
              <h3 className="font-display text-2xl font-bold tracking-[0.06em] text-white uppercase">
                Send a Quick Inquiry
              </h3>
              <p className="mt-1.5 text-sm text-[#A0A0A0]">
                Questions about multi-day bookings, wedding fleets, or custom pickups? Send us a message directly.
              </p>

              <form onSubmit={handleContactSubmit} className="mt-6 space-y-4" noValidate>
                <div>
                  <label
                    htmlFor="contactName"
                    className="mb-1.5 block text-xs font-medium tracking-[0.1em] text-[#A0A0A0] uppercase"
                  >
                    Your Name *
                  </label>
                  <input
                    id="contactName"
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Full name"
                    className="h-11 w-full rounded-sm border border-white/12 bg-[#0b0c0e] px-3.5 text-sm text-white placeholder:text-white/35 focus:border-[#00D5E8] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contactPhone"
                    className="mb-1.5 block text-xs font-medium tracking-[0.1em] text-[#A0A0A0] uppercase"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="contactPhone"
                    type="tel"
                    required
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    placeholder="+91 98XXXXXXXX"
                    className="h-11 w-full rounded-sm border border-white/12 bg-[#0b0c0e] px-3.5 text-sm text-white placeholder:text-white/35 focus:border-[#00D5E8] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contactMsg"
                    className="mb-1.5 block text-xs font-medium tracking-[0.1em] text-[#A0A0A0] uppercase"
                  >
                    Message
                  </label>
                  <textarea
                    id="contactMsg"
                    rows={4}
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    placeholder="Tell us which vehicle, dates, or service you need..."
                    className="w-full resize-none rounded-sm border border-white/12 bg-[#0b0c0e] p-3.5 text-sm text-white placeholder:text-white/35 focus:border-[#00D5E8] focus:outline-none"
                  />
                </div>

                {contactError && (
                  <p
                    role="alert"
                    className="rounded-sm border border-red-500/40 bg-red-950/40 px-4 py-2 text-xs text-red-200"
                  >
                    {contactError}
                  </p>
                )}

                <button
                  type="submit"
                  className="showroom-gold-btn flex h-12 w-full items-center justify-center gap-2 rounded-sm text-xs font-bold tracking-[0.16em] text-[#F6E299] uppercase"
                >
                  <MessageCircle className="h-4 w-4" />
                  Send Message via WhatsApp
                </button>

                {contactSentUrl && (
                  <div className="flex items-center gap-2 rounded-sm border border-[#00D5E8]/35 bg-[#07181c] px-4 py-3 text-xs text-white/90">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#00D5E8]" />
                    <span>
                      Inquiry ready —{' '}
                      <a
                        href={contactSentUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#00D5E8] underline hover:text-white"
                      >
                        open WhatsApp
                      </a>
                      .
                    </span>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
