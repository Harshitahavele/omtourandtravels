import { useState } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { buildGmailWebUrl, buildMailtoUrl, openUserMailClient } from '../utils/emailHelper';
import {
  BHOPAL_MAP_IMAGE,
  BUSINESS_EMAIL,
  OFFICE_ADDRESS,
  PHONE_DISPLAY,
  WHATSAPP_NUMBER,
} from '../data/travelData';

type EnquiryFeedback = {
  type: 'success' | 'error';
  text: string;
};

export function ContactPage() {
  const { showToast } = useNavigation();
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');
  const [serviceType, setServiceType] = useState('Outstation Cab');
  const [pickupLocation, setPickupLocation] = useState('');
  const [travelDate, setTravelDate] = useState('');
  const [message, setMessage] = useState('');
  const [feedback, setFeedback] = useState<EnquiryFeedback | null>(null);
  const [mapZoom, setMapZoom] = useState(1);

  const officeAddress = OFFICE_ADDRESS;

  const copyAddress = async () => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(officeAddress);
      }
      showToast('Office address copied to clipboard');
    } catch {
      showToast(`Office address: ${officeAddress}`);
    }
  };

  const getFormSummary = () => ({
    name: fullName.trim() || 'Traveler',
    phone: phoneNumber.trim() || 'Not provided',
    email: email.trim() || 'Not provided',
    service: serviceType,
    pickup: pickupLocation.trim() || 'Bhopal',
    date: travelDate || 'Flexible',
    details: message.trim() || 'Please share cab availability and fare quote.',
  });

  const getEmailDraft = () => {
    const data = getFormSummary();
    return {
      to: BUSINESS_EMAIL,
      subject: `Travel Enquiry: ${data.service} - ${data.name}`,
      body: `Hello OM TOUR AND TRAVELS,\n\nName: ${data.name}\nPhone: ${data.phone}\nEmail: ${data.email}\nService: ${data.service}\nPickup Location: ${data.pickup}\nTravel Date: ${data.date}\n\nTrip Details:\n${data.details}`,
    };
  };

  const submitViaWhatsApp = () => {
    const data = getFormSummary();
    const text = encodeURIComponent(
      `Hello OM TOUR AND TRAVELS,\nName: ${data.name}\nPhone: ${data.phone}\nService: ${data.service}\nPickup: ${data.pickup}\nDate: ${data.date}\nDetails: ${data.details}`,
    );
    setFeedback({ type: 'success', text: 'Opening WhatsApp with your trip enquiry...' });
    showToast('Prepared WhatsApp enquiry message');
    const link = document.createElement('a');
    link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.click();
  };

  const submitViaEmail = () => {
    if (!fullName.trim() || !phoneNumber.trim()) {
      const msg = 'Please enter your full name and phone number before sending your email enquiry.';
      setFeedback({ type: 'error', text: msg });
      showToast(msg);
      return;
    }

    openUserMailClient(getEmailDraft());
    setFeedback({
      type: 'success',
      text: `Your email app has been opened with all trip details addressed to ${BUSINESS_EMAIL}. Just click Send in your mail app (or use Gmail Web below).`,
    });
    showToast('Opened your email app with enquiry details');
  };

  return (
    <main className="flex-1">
      {/* Hero Header Section */}
      <section className="bg-primary text-on-primary relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16 relative z-10">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-container text-secondary-fixed font-label-md text-label-md mb-4">
              <span className="material-symbols-outlined text-[16px]">support_agent</span>
              24/7 Travel Desk • Bhopal, Madhya Pradesh
            </span>
            <h1 className="font-display-lg-mobile text-display-lg-mobile md:font-display-lg md:text-display-lg text-on-primary mb-4">
              Get in Touch with OM TOUR AND TRAVELS
            </h1>
            <p className="font-body-lg text-body-lg text-primary-fixed-dim max-w-2xl">
              Planning an outstation trip, airport transfer, or corporate cab arrangement in Bhopal? Reach our travel
              desk directly by phone, WhatsApp, or email for quick availability and instant bookings.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Details Bento Grid */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 -mt-6 relative z-20 mb-12 md:mb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Business Phone Number */}
          <div className="bg-surface-container-lowest rounded-xl border border-outline-variant p-6 ambient-shadow ambient-shadow-hover transition-all duration-200 flex flex-col justify-between">
            <div>
              <div className="w-11 h-11 rounded-lg bg-primary-fixed text-primary flex items-center justify-center mb-4">
                <span className="material-symbols-outlined">call</span>
              </div>
              <h2 className="font-title-md text-title-md text-primary mb-1">Business Phone Number</h2>
              <p className="font-body-sm text-body-sm text-on-surface-variant mb-4">
                Direct line for immediate cab bookings and travel enquiries.
              </p>
            </div>
            <div className="pt-3 border-t border-surface-container flex items-center justify-between gap-2">
              <span className="font-label-lg text-label-lg text-primary select-all">{PHONE_DISPLAY}</span>
              <a
                className="inline-flex items-center gap-1 text-secondary font-label-md text-label-md hover:underline"
                href={`tel:+${WHATSAPP_NUMBER}`}
              >
                Call Now
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </a>
            </div>
          </div>

          {/* WhatsApp Number */}
          <div className="bg-surface-container-lowest rounded-xl border border-outline-variant p-6 ambient-shadow ambient-shadow-hover transition-all duration-200 flex flex-col justify-between">
            <div>
              <div className="w-11 h-11 rounded-lg bg-secondary-fixed text-on-secondary-fixed flex items-center justify-center mb-4">
                <span className="material-symbols-outlined">chat</span>
              </div>
              <h2 className="font-title-md text-title-md text-primary mb-1">WhatsApp Number</h2>
              <p className="font-body-sm text-body-sm text-on-surface-variant mb-4">
                Share your itinerary or pickup pin for quick fare estimates.
              </p>
            </div>
            <div className="pt-3 border-t border-surface-container flex items-center justify-between gap-2">
              <span className="font-label-lg text-label-lg text-primary select-all">{PHONE_DISPLAY}</span>
              <a
                className="inline-flex items-center gap-1 text-secondary font-label-md text-label-md hover:underline"
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                rel="noopener noreferrer"
                target="_blank"
              >
                Chat on WhatsApp
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </a>
            </div>
          </div>

          {/* Business Email */}
          <div className="bg-surface-container-lowest rounded-xl border border-outline-variant p-6 ambient-shadow ambient-shadow-hover transition-all duration-200 flex flex-col justify-between">
            <div>
              <div className="w-11 h-11 rounded-lg bg-primary-fixed text-primary flex items-center justify-center mb-4">
                <span className="material-symbols-outlined">mail</span>
              </div>
              <h2 className="font-title-md text-title-md text-primary mb-1">Business Email</h2>
              <p className="font-body-sm text-body-sm text-on-surface-variant mb-4">
                For corporate accounts, group tours, and formal quotations.
              </p>
            </div>
            <div className="pt-3 border-t border-surface-container flex items-center justify-between gap-2">
              <span className="font-label-lg text-label-lg text-primary break-all select-all">{BUSINESS_EMAIL}</span>
              <a
                className="inline-flex items-center gap-1 text-secondary font-label-md text-label-md hover:underline shrink-0"
                href={`mailto:${BUSINESS_EMAIL}`}
              >
                Email Us
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </a>
            </div>
          </div>

          {/* Office Address */}
          <div className="bg-surface-container-lowest rounded-xl border border-outline-variant p-6 ambient-shadow ambient-shadow-hover transition-all duration-200 md:col-span-2 flex flex-col justify-between">
            <div className="flex flex-col sm:flex-row sm:items-start gap-4">
              <div className="w-11 h-11 rounded-lg bg-primary-fixed text-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined">location_on</span>
              </div>
              <div className="flex-1">
                <h2 className="font-title-md text-title-md text-primary mb-1">Office Address</h2>
                <p className="font-body-md text-body-md text-on-surface-variant mb-3">{officeAddress}</p>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-outline-variant bg-surface-container-low hover:bg-surface-container text-primary font-label-md text-label-md transition-colors cursor-pointer"
                    onClick={copyAddress}
                    type="button"
                  >
                    <span className="material-symbols-outlined text-[16px]">content_copy</span>
                    Copy Address
                  </button>
                  <a
                    className="inline-flex items-center gap-1 text-secondary font-label-md text-label-md hover:underline"
                    href="#bhopal-map"
                  >
                    View on Bhopal Map
                    <span className="material-symbols-outlined text-[16px]">south</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Working Hours */}
          <div className="bg-surface-container-lowest rounded-xl border border-outline-variant p-6 ambient-shadow ambient-shadow-hover transition-all duration-200 flex flex-col justify-between">
            <div>
              <div className="w-11 h-11 rounded-lg bg-secondary-fixed text-on-secondary-fixed flex items-center justify-center mb-4">
                <span className="material-symbols-outlined">schedule</span>
              </div>
              <h2 className="font-title-md text-title-md text-primary mb-1">Working Hours</h2>
              <p className="font-body-sm text-body-sm text-on-surface-variant mb-4">
                Office support &amp; 24/7 on-road assistance.
              </p>
            </div>
            <div className="pt-3 border-t border-surface-container flex items-center justify-between gap-2">
              <span className="font-label-lg text-label-lg text-primary">Mon–Sun, 6:00 AM – 11:00 PM</span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-surface-container-low text-primary font-label-sm text-label-sm shrink-0">
                Open Daily
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Asymmetric Split: Enquiry Form + Interactive Bhopal Map */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Enquiry Form */}
          <div
            className="lg:col-span-7 bg-surface-container-lowest rounded-xl border border-outline-variant p-6 md:p-8 ambient-shadow"
            id="enquiry-form"
          >
            <div className="mb-6">
              <span className="font-label-md text-label-md text-secondary uppercase tracking-wider">Quick Enquiry</span>
              <h2 className="font-headline-md text-headline-md text-primary mt-1 mb-2">
                Send Us Your Travel Requirement
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Fill in your trip details below and choose whether to send your enquiry directly via WhatsApp or Email.
              </p>
            </div>

            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block font-label-lg text-label-lg text-primary mb-1.5" htmlFor="full-name">
                    Full Name
                  </label>
                  <input
                    className="w-full h-12 px-4 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface font-body-md text-body-md focus:outline-none focus:ring-2 focus:ring-primary-container focus:border-primary-container transition-shadow"
                    id="full-name"
                    placeholder="Enter your full name"
                    required
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block font-label-lg text-label-lg text-primary mb-1.5" htmlFor="phone-number">
                    Phone / WhatsApp Number
                  </label>
                  <input
                    className="w-full h-12 px-4 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface font-body-md text-body-md focus:outline-none focus:ring-2 focus:ring-primary-container focus:border-primary-container transition-shadow"
                    id="phone-number"
                    placeholder="+91 XXXXX XXXXX"
                    required
                    type="tel"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block font-label-lg text-label-lg text-primary mb-1.5" htmlFor="email-address">
                    Email Address
                  </label>
                  <input
                    className="w-full h-12 px-4 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface font-body-md text-body-md focus:outline-none focus:ring-2 focus:ring-primary-container focus:border-primary-container transition-shadow"
                    id="email-address"
                    placeholder="you@example.com"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block font-label-lg text-label-lg text-primary mb-1.5" htmlFor="service-type">
                    Service Required
                  </label>
                  <select
                    className="w-full h-12 px-4 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface font-body-md text-body-md focus:outline-none focus:ring-2 focus:ring-primary-container focus:border-primary-container transition-shadow"
                    id="service-type"
                    value={serviceType}
                    onChange={(e) => setServiceType(e.target.value)}
                  >
                    <option value="Outstation Cab">Outstation Cab</option>
                    <option value="Local Bhopal Rental">Local Bhopal Rental</option>
                    <option value="Raja Bhoj Airport Transfer">Raja Bhoj Airport Transfer</option>
                    <option value="Corporate Travel">Corporate Travel</option>
                    <option value="Tempo Traveller / Group Tour">Tempo Traveller / Group Tour</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block font-label-lg text-label-lg text-primary mb-1.5" htmlFor="pickup-location">
                    Pickup Location (Bhopal)
                  </label>
                  <input
                    className="w-full h-12 px-4 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface font-body-md text-body-md focus:outline-none focus:ring-2 focus:ring-primary-container focus:border-primary-container transition-shadow"
                    id="pickup-location"
                    placeholder="e.g., MP Nagar, Habibganj, Airport"
                    type="text"
                    value={pickupLocation}
                    onChange={(e) => setPickupLocation(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block font-label-lg text-label-lg text-primary mb-1.5" htmlFor="travel-date">
                    Travel Date
                  </label>
                  <input
                    className="w-full h-12 px-4 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface font-body-md text-body-md focus:outline-none focus:ring-2 focus:ring-primary-container focus:border-primary-container transition-shadow"
                    id="travel-date"
                    type="date"
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="block font-label-lg text-label-lg text-primary mb-1.5" htmlFor="enquiry-message">
                  Trip Details &amp; Vehicle Preference
                </label>
                <textarea
                  className="w-full p-4 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface font-body-md text-body-md focus:outline-none focus:ring-2 focus:ring-primary-container focus:border-primary-container transition-shadow resize-y"
                  id="enquiry-message"
                  placeholder="Mention destination, number of passengers, preferred vehicle (Sedan, SUV, Tempo Traveller), or any special requests..."
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              {/* Dual Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row gap-4">
                <button
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-secondary-container hover:bg-secondary text-primary hover:text-on-secondary font-label-lg text-label-lg px-6 py-3.5 rounded-lg transition-colors duration-200 active:scale-95 cursor-pointer"
                  onClick={submitViaWhatsApp}
                  type="button"
                >
                  <span className="material-symbols-outlined text-[20px]">chat</span>
                  Send via WhatsApp
                </button>
                <button
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-primary-container hover:bg-primary text-on-primary font-label-lg text-label-lg px-6 py-3.5 rounded-lg transition-colors duration-200 active:scale-95 cursor-pointer"
                  onClick={submitViaEmail}
                  type="button"
                >
                  <span className="material-symbols-outlined text-[20px]">mail</span>
                  <span>Send via Email</span>
                </button>
              </div>

              {feedback && (
                <div
                  className={`rounded-lg p-4 font-body-md text-body-md flex flex-col gap-3 ${
                    feedback.type === 'success'
                      ? 'bg-primary-fixed text-primary'
                      : 'bg-secondary-fixed/60 text-primary border border-secondary-container'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <span className="material-symbols-outlined text-[20px] shrink-0 mt-0.5">
                      {feedback.type === 'success' ? 'check_circle' : 'info'}
                    </span>
                    <span>{feedback.text}</span>
                  </div>
                  {feedback.type === 'success' && (
                    <div className="flex flex-wrap gap-2">
                      <a
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-primary-container text-on-primary font-label-md text-label-md hover:bg-primary transition-colors"
                        href={buildMailtoUrl(getEmailDraft())}
                      >
                        <span className="material-symbols-outlined text-[16px]">mail</span>
                        <span>Open Email App</span>
                      </a>
                      <a
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-primary text-primary font-label-md text-label-md hover:bg-surface-container-lowest transition-colors"
                        href={buildGmailWebUrl(getEmailDraft())}
                        rel="noopener noreferrer"
                        target="_blank"
                      >
                        <span className="material-symbols-outlined text-[16px]">open_in_new</span>
                        <span>Compose in Gmail Web</span>
                      </a>
                    </div>
                  )}
                </div>
              )}
            </form>
          </div>

          {/* Interactive Bhopal Map Section */}
          <div className="lg:col-span-5 space-y-6" id="bhopal-map">
            <div className="bg-surface-container-lowest rounded-xl border border-outline-variant overflow-hidden ambient-shadow">
              <div className="p-5 border-b border-outline-variant flex items-center justify-between">
                <div>
                  <h2 className="font-title-md text-title-md text-primary">Our Bhopal Office Location</h2>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Kolar Rd, Sarvdharm Colony, Bhopal 462042
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-container-low text-primary font-label-sm text-label-sm">
                  <span className="material-symbols-outlined text-[14px]">my_location</span>
                  Interactive Map
                </span>
              </div>

              <div className="relative h-80 md:h-96 bg-surface-container overflow-hidden group">
                <img
                  alt="Architectural map of Bhopal, Madhya Pradesh"
                  className="w-full h-full object-cover transition-transform duration-300"
                  referrerPolicy="no-referrer"
                  src={BHOPAL_MAP_IMAGE}
                  style={{ transform: `scale(${mapZoom})` }}
                />

                {/* Interactive Map Controls */}
                <div className="absolute top-4 right-4 flex flex-col gap-2">
                  <button
                    aria-label="Zoom in"
                    className="w-9 h-9 rounded-lg bg-surface-container-lowest/95 border border-outline-variant text-primary flex items-center justify-center shadow-sm hover:bg-surface-container-low transition-colors cursor-pointer"
                    onClick={() => {
                      setMapZoom((z) => Math.min(1.4, Number((z + 0.1).toFixed(2))));
                      showToast('Map zoomed in');
                    }}
                    type="button"
                  >
                    <span className="material-symbols-outlined text-[18px]">add</span>
                  </button>
                  <button
                    aria-label="Zoom out"
                    className="w-9 h-9 rounded-lg bg-surface-container-lowest/95 border border-outline-variant text-primary flex items-center justify-center shadow-sm hover:bg-surface-container-low transition-colors cursor-pointer"
                    onClick={() => {
                      setMapZoom((z) => Math.max(1, Number((z - 0.1).toFixed(2))));
                      showToast('Map zoomed out');
                    }}
                    type="button"
                  >
                    <span className="material-symbols-outlined text-[18px]">remove</span>
                  </button>
                </div>

                {/* Floating Office Pin Card */}
                <div className="absolute bottom-4 left-4 right-4 bg-surface-container-lowest/95 backdrop-blur-sm rounded-xl border border-outline-variant p-4 shadow-md">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-secondary-container text-primary flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[20px]">location_on</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-label-lg text-label-lg text-primary truncate">OM TOUR AND TRAVELS</p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">{officeAddress}</p>
                    </div>
                    <a
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-primary-container text-on-primary font-label-md text-label-md hover:bg-primary transition-colors shrink-0"
                      href={`https://maps.google.com/?q=${encodeURIComponent(officeAddress)}`}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      Directions
                      <span className="material-symbols-outlined text-[15px]">open_in_new</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Trust & Service Highlights Card */}
            <div className="bg-surface-container-low rounded-xl border border-outline-variant p-6 space-y-4">
              <h3 className="font-title-md text-title-md text-primary">Why Book With Us?</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-secondary text-[20px] shrink-0">verified</span>
                  <span className="font-body-md text-body-md text-on-surface-variant">
                    Well-maintained AC Sedans, SUVs, MUVs &amp; Tempo Travellers
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-secondary text-[20px] shrink-0">shield_person</span>
                  <span className="font-body-md text-body-md text-on-surface-variant">
                    Verified, courteous drivers experienced across Madhya Pradesh
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
