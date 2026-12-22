import { useEffect, useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Copy,
  ExternalLink,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  FLEET_VEHICLES,
  buildWhatsAppBookingUrl,
  type BookingFormPayload,
} from '../data/fleetData';

interface BookingSectionProps {
  preselectedCar: string;
}

export default function BookingSection({ preselectedCar }: BookingSectionProps) {
  const [form, setForm] = useState<BookingFormPayload>({
    customerName: '',
    mobileNumber: '',
    selectedCar: preselectedCar || FLEET_VEHICLES[0].name,
    rentalType: 'Self Drive',
    pickupDate: '',
    returnDate: '',
    pickupLocation: 'Jodhpur',
    message: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [readyUrl, setReadyUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedCar) {
      setForm((prev) => ({ ...prev, selectedCar: preselectedCar }));
    }
  }, [preselectedCar]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (!form.customerName.trim()) {
      setError('Please enter your full name.');
      return;
    }

    const digitsOnly = form.mobileNumber.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    if (form.pickupDate && form.returnDate && form.returnDate < form.pickupDate) {
      setError('Return date cannot be earlier than pickup date.');
      return;
    }

    const url = buildWhatsAppBookingUrl(form);
    setReadyUrl(url);

    // Open WhatsApp using a clean anchor element (works cleanly inside embedded contexts)
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopySummary = async () => {
    const summary = [
      `Mahadev Car Rental Booking Inquiry`,
      `Name: ${form.customerName}`,
      `Mobile: ${form.mobileNumber}`,
      `Car: ${form.selectedCar}`,
      `Type: ${form.rentalType}`,
      `Pickup: ${form.pickupDate || 'TBD'} at ${form.pickupLocation || 'Jodhpur'}`,
      `Return: ${form.returnDate || 'TBD'}`,
      form.message ? `Note: ${form.message}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const inputClass =
    'h-11 w-full rounded-sm border border-white/12 bg-[#0b0c0e] px-3.5 text-sm text-white placeholder:text-white/35 transition-colors focus:border-[#00D5E8] focus:outline-none';
  const labelClass = 'mb-1.5 block text-xs font-medium tracking-[0.1em] text-[#A0A0A0] uppercase';

  return (
    <section id="booking" className="relative bg-[#050505] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Booking Guidance & Direct Phone Lines */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-medium tracking-[0.2em] text-[#00D5E8] uppercase">
              Instant Reservation
            </p>
            <h2 className="font-display mt-2 text-4xl font-bold tracking-[0.04em] text-white uppercase sm:text-5xl text-balance">
              Book Your Ride in Jodhpur
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#A0A0A0]">
              Share your journey details and your booking inquiry will be formatted instantly for WhatsApp ({BUSINESS_INFO.whatsappDisplay}). Need an urgent pickup or custom wedding package? Call any of our three direct lines below.
            </p>

            {/* All 3 Direct Call Buttons */}
            <div className="mt-8 space-y-3">
              <p className="text-xs font-medium tracking-[0.16em] text-[#D4AF37] uppercase">
                Direct Call Desk
              </p>
              {BUSINESS_INFO.phones.map((phone) => (
                <a
                  key={phone.raw}
                  href={phone.tel}
                  className="showroom-card-surface group flex items-center justify-between rounded-sm px-4 py-3.5 transition-colors hover:border-[#D4AF37]/50"
                >
                  <div>
                    <p className="font-display text-xl font-bold tracking-wider text-white tabular-nums group-hover:text-[#F6E299]">
                      {phone.display}
                    </p>
                    <p className="text-xs text-[#A0A0A0]">{phone.label}</p>
                  </div>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#1a160c] text-[#D4AF37] transition-colors group-hover:bg-[#D4AF37] group-hover:text-[#050505]">
                    <Phone className="h-4 w-4" />
                  </span>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Interactive WhatsApp Booking Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="showroom-glass rounded-sm p-6 sm:p-8 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="customerName" className={labelClass}>
                    Customer Name *
                  </label>
                  <input
                    id="customerName"
                    type="text"
                    required
                    value={form.customerName}
                    onChange={(e) => setForm({ ...form, customerName: e.target.value })}
                    placeholder="Enter your full name"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="mobileNumber" className={labelClass}>
                    Mobile Number *
                  </label>
                  <input
                    id="mobileNumber"
                    type="tel"
                    required
                    value={form.mobileNumber}
                    onChange={(e) => setForm({ ...form, mobileNumber: e.target.value })}
                    placeholder="+91 98XXXXXXXX"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="selectedCar" className={labelClass}>
                    Select Car
                  </label>
                  <select
                    id="selectedCar"
                    value={form.selectedCar}
                    onChange={(e) => setForm({ ...form, selectedCar: e.target.value })}
                    className={inputClass}
                  >
                    {FLEET_VEHICLES.map((car) => (
                      <option key={car.id} value={car.name} className="bg-[#0b0c0e] text-white">
                        {car.name} ({car.category})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <span className={labelClass}>Rental Type</span>
                  <div className="grid h-11 grid-cols-2 gap-1 rounded-sm border border-white/12 bg-[#0b0c0e] p-1">
                    {(['Self Drive', 'With Driver'] as const).map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setForm({ ...form, rentalType: type })}
                        className={`rounded-sm text-xs font-semibold tracking-wide transition-colors whitespace-nowrap ${
                          form.rentalType === type
                            ? 'bg-[#00D5E8] text-[#050505]'
                            : 'text-[#A0A0A0] hover:text-white'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="pickupDate" className={labelClass}>
                    Pickup Date
                  </label>
                  <input
                    id="pickupDate"
                    type="date"
                    value={form.pickupDate}
                    onChange={(e) => setForm({ ...form, pickupDate: e.target.value })}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="returnDate" className={labelClass}>
                    Return Date
                  </label>
                  <input
                    id="returnDate"
                    type="date"
                    value={form.returnDate}
                    onChange={(e) => setForm({ ...form, returnDate: e.target.value })}
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="pickupLocation" className={labelClass}>
                  Pickup Location
                </label>
                <input
                  id="pickupLocation"
                  type="text"
                  value={form.pickupLocation}
                  onChange={(e) => setForm({ ...form, pickupLocation: e.target.value })}
                  placeholder="Airport, Railway Station, Hotel, or Area in Jodhpur"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="bookingMessage" className={labelClass}>
                  Additional Message
                </label>
                <textarea
                  id="bookingMessage"
                  rows={3}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Trip destination, preferred timing, or special request..."
                  className="w-full resize-none rounded-sm border border-white/12 bg-[#0b0c0e] p-3.5 text-sm text-white placeholder:text-white/35 transition-colors focus:border-[#00D5E8] focus:outline-none"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="rounded-sm border border-red-500/40 bg-red-950/40 px-4 py-2.5 text-xs text-red-200"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="showroom-cyan-btn flex h-12 w-full items-center justify-center gap-2.5 rounded-sm text-xs font-bold tracking-[0.16em] text-white uppercase"
              >
                <MessageCircle className="h-4 w-4" />
                Book Your Car on WhatsApp
              </button>

              {readyUrl && (
                <div className="rounded-sm border border-[#00D5E8]/35 bg-[#07181c] p-4">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00D5E8]" />
                    <div className="flex-1 text-xs leading-relaxed text-white/85">
                      <p className="font-semibold text-white">
                        WhatsApp booking message ready for {BUSINESS_INFO.whatsappDisplay}
                      </p>
                      <p className="mt-1 text-[#A0A0A0]">
                        If WhatsApp did not open automatically, click below to launch it or copy your inquiry summary.
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <a
                          href={readyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-9 items-center gap-1.5 rounded-sm bg-[#00D5E8] px-3.5 text-[11px] font-semibold text-[#050505] hover:bg-[#35e2f2]"
                        >
                          Open WhatsApp Now
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                        <button
                          type="button"
                          onClick={handleCopySummary}
                          className="inline-flex h-9 items-center gap-1.5 rounded-sm border border-white/15 bg-[#101216] px-3.5 text-[11px] font-medium text-white hover:border-[#D4AF37]"
                        >
                          <Copy className="h-3.5 w-3.5" />
                          {copied ? 'Copied' : 'Copy Details'}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
