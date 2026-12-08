import React, { useState, useEffect } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { buildGmailWebUrl, buildMailtoUrl, openUserMailClient } from '../utils/emailHelper';
import {
  BOOKINGS_EMAIL,
  DETAIL_SUGGESTED_VEHICLES,
  getDestinationDetail,
  WHATSAPP_NUMBER,
} from '../data/travelData';

export function DestinationDetailsPage({ slug }: { slug: string }) {
  const { navigate, showToast } = useNavigation();
  const detail = getDestinationDetail(slug);

  const [tripType, setTripType] = useState<'One-Way' | 'Round-Trip'>('One-Way');
  const [pickup, setPickup] = useState('Bhopal, MP');
  const [drop, setDrop] = useState(`${detail.name}, MP`);
  const [travelDate, setTravelDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [vehicleSelect, setVehicleSelect] = useState(DETAIL_SUGGESTED_VEHICLES[0].selectValue);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setDrop(`${detail.name}, MP`);
    setSubmitted(false);
  }, [detail.name]);

  const selectVehicleAndScroll = (value: string) => {
    setVehicleSelect(value);
    const el = document.getElementById('booking-form');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const getEmailDraft = () => ({
    to: BOOKINGS_EMAIL,
    subject: `Bhopal to ${detail.name} Cab Enquiry - ${fullName.trim() || 'Traveler'}`,
    body: `Hello OM TOUR AND TRAVELS,\n\nTrip Type: ${tripType}\nPickup City: ${pickup.trim() || 'Bhopal, MP'}\nDestination: ${drop.trim()}\nPickup Date: ${travelDate || 'Flexible'}\nReturn Date: ${tripType === 'Round-Trip' ? returnDate || 'Flexible' : 'N/A'}\nPreferred Vehicle: ${vehicleSelect}\nName: ${fullName.trim() || 'Traveler'}\nPhone: ${phone.trim() || 'Not provided'}\nEmail: ${email.trim() || 'Not provided'}`,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    openUserMailClient(getEmailDraft());
    setSubmitted(true);
    showToast(`Opened your email app with ${detail.name} cab enquiry!`);
  };

  return (
    <main>
      {/* Hero Destination Photograph */}
      <section className="relative w-full h-[420px] md:h-[520px] overflow-hidden bg-primary">
        <img
          alt={detail.heroAlt}
          className="w-full h-full object-cover object-center opacity-80"
          referrerPolicy="no-referrer"
          src={detail.heroImage}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-transparent" />
        <div className="absolute inset-0 max-w-7xl mx-auto px-4 md:px-8 flex flex-col justify-end pb-12 md:pb-16">
          <div className="flex items-center gap-2 text-secondary-fixed mb-3">
            <a
              className="font-label-md text-label-md hover:underline"
              href="/destinations"
              onClick={(e) => {
                e.preventDefault();
                navigate('/destinations');
              }}
            >
              Destinations
            </a>
            <span className="material-symbols-outlined text-sm">chevron_right</span>
            <span className="font-label-md text-label-md text-on-primary">Bhopal to {detail.name}</span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-container text-primary font-label-sm text-label-sm mb-3">
                <span className="material-symbols-outlined text-sm">verified</span>
                {detail.heroBadge}
              </span>
              <h1 className="font-display-lg-mobile text-display-lg-mobile md:font-display-lg md:text-display-lg text-on-primary mb-3">
                {detail.heroTitle}
              </h1>
              <p className="font-body-lg text-body-lg text-primary-fixed">{detail.heroSubtitle}</p>
            </div>
            <div className="flex items-center gap-3">
              <a
                className="inline-flex items-center gap-2 bg-secondary-container text-primary font-label-lg text-label-lg px-6 py-3.5 rounded-lg hover:bg-secondary-fixed-dim active:scale-95 transition-all shadow-lg"
                href="#booking-form"
              >
                <span>Book Your Cab</span>
                <span className="material-symbols-outlined text-lg">arrow_forward</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Key Stats Bar */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 -mt-8 relative z-10">
        <div className="bg-surface-container-lowest rounded-xl border border-outline-variant shadow-md p-5 md:p-6 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-surface-container-low text-primary-container flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined">distance</span>
            </div>
            <div>
              <p className="font-label-md text-label-md text-on-surface-variant">Distance from Bhopal</p>
              <p className="font-headline-sm text-headline-sm text-primary">{detail.distance}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-surface-container-low text-primary-container flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined">schedule</span>
            </div>
            <div>
              <p className="font-label-md text-label-md text-on-surface-variant">Estimated Travel Time</p>
              <p className="font-headline-sm text-headline-sm text-primary">{detail.travelTime}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-surface-container-low text-primary-container flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined">route</span>
            </div>
            <div>
              <p className="font-label-md text-label-md text-on-surface-variant">Primary Highway</p>
              <p className="font-headline-sm text-headline-sm text-primary">{detail.highway}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-surface-container-low text-primary-container flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined">payments</span>
            </div>
            <div>
              <p className="font-label-md text-label-md text-on-surface-variant">Starting One-Way Fare</p>
              <p className="font-headline-sm text-headline-sm text-primary">{detail.startingFare}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Asymmetric Main Content */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-10">
            {/* Destination Introduction */}
            <div className="bg-surface-container-lowest rounded-xl border border-outline-variant p-6 md:p-8 shadow-sm">
              <div className="flex items-center gap-2 text-secondary font-label-md text-label-md mb-2">
                <span className="material-symbols-outlined text-base">temple_hindu</span>
                <span>DESTINATION OVERVIEW</span>
              </div>
              <h2 className="font-headline-md text-headline-md md:font-headline-lg md:text-headline-lg text-primary mb-4">
                {detail.overviewTitle}
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-4">{detail.overviewPara1}</p>
              <p className="font-body-md text-body-md text-on-surface-variant">{detail.overviewPara2}</p>

              <div className="flex flex-wrap gap-2.5 mt-6 pt-6 border-t border-outline-variant">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-surface-container-low text-primary-container font-label-md text-label-md">
                  <span className="material-symbols-outlined text-sm">ac_unit</span>
                  100% AC Sanitized Cabs
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-surface-container-low text-primary-container font-label-md text-label-md">
                  <span className="material-symbols-outlined text-sm">support_agent</span>
                  24/7 Trip Support
                </span>
              </div>
            </div>

            {/* Route Overview Section */}
            <div className="bg-surface-container-lowest rounded-xl border border-outline-variant p-6 md:p-8 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
                <div>
                  <div className="flex items-center gap-2 text-secondary font-label-md text-label-md mb-1">
                    <span className="material-symbols-outlined text-base">map</span>
                    <span>ROUTE OVERVIEW</span>
                  </div>
                  <h3 className="font-headline-md text-headline-md text-primary">{detail.routeTitle}</h3>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-fixed text-primary font-label-md text-label-md self-start">
                  <span className="material-symbols-outlined text-sm">check_circle</span>
                  {detail.routeBadge}
                </span>
              </div>

              <div className="relative pl-6 space-y-6 before:content-[''] before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-outline-variant">
                {detail.routeSteps.map((step) => {
                  const dotClass =
                    step.tone === 'start'
                      ? 'absolute -left-6 top-1 w-5 h-5 rounded-full bg-primary-container border-4 border-primary-fixed'
                      : step.tone === 'end'
                        ? 'absolute -left-6 top-1 w-5 h-5 rounded-full bg-secondary-container border-4 border-secondary-fixed'
                        : 'absolute -left-6 top-1 w-5 h-5 rounded-full bg-surface-container-highest border-2 border-primary-container';
                  return (
                    <div key={step.title} className="relative">
                      <span className={dotClass} />
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="font-title-md text-title-md text-primary">{step.title}</h4>
                        <span
                          className={
                            step.tone === 'end'
                              ? 'font-label-md text-label-md text-secondary font-bold'
                              : 'font-label-md text-label-md text-on-surface-variant'
                          }
                        >
                          {step.meta}
                        </span>
                      </div>
                      <p className="font-body-md text-body-md text-on-surface-variant mt-1">{step.description}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Integrated Booking Enquiry Form */}
          <div className="lg:col-span-5 lg:sticky lg:top-24" id="booking-form">
            <div className="bg-surface-container-lowest rounded-xl border border-outline-variant shadow-lg overflow-hidden">
              <div className="bg-primary-container text-on-primary px-6 py-5">
                <h3 className="font-headline-sm text-headline-sm">Book Your Cab to {detail.name}</h3>
                <p className="font-body-sm text-body-sm text-primary-fixed mt-1">
                  Instant quote &amp; confirmed driver details
                </p>
              </div>

              <form className="p-6 space-y-4" onSubmit={handleSubmit}>
                <div>
                  <label className="block font-label-md text-label-md text-on-surface-variant mb-2">Trip Type</label>
                  <div className="grid grid-cols-2 gap-2 p-1 bg-surface-container-low rounded-lg border border-outline-variant">
                    {(['One-Way', 'Round-Trip'] as const).map((t) => {
                      const active = tripType === t;
                      return (
                        <button
                          key={t}
                          className={
                            active
                              ? 'py-2.5 px-3 rounded-md font-label-lg text-label-lg bg-primary-container text-on-primary shadow-sm transition-all cursor-pointer'
                              : 'py-2.5 px-3 rounded-md font-label-lg text-label-lg text-on-surface-variant hover:text-primary transition-all cursor-pointer'
                          }
                          onClick={() => setTripType(t)}
                          type="button"
                        >
                          {t}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-label-md text-label-md text-on-surface-variant mb-1.5" htmlFor="pickup">
                      Pickup City
                    </label>
                    <input
                      className="w-full h-12 px-3.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface font-body-md text-body-md focus:ring-2 focus:ring-primary-container focus:border-primary-container"
                      id="pickup"
                      required
                      type="text"
                      value={pickup}
                      onChange={(e) => setPickup(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block font-label-md text-label-md text-on-surface-variant mb-1.5" htmlFor="drop">
                      Destination
                    </label>
                    <input
                      className="w-full h-12 px-3.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface font-body-md text-body-md focus:ring-2 focus:ring-primary-container focus:border-primary-container"
                      id="drop"
                      required
                      type="text"
                      value={drop}
                      onChange={(e) => setDrop(e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      className="block font-label-md text-label-md text-on-surface-variant mb-1.5"
                      htmlFor="travel-date"
                    >
                      Pickup Date
                    </label>
                    <input
                      className="w-full h-12 px-3.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface font-body-md text-body-md focus:ring-2 focus:ring-primary-container focus:border-primary-container"
                      id="travel-date"
                      required
                      type="date"
                      value={travelDate}
                      onChange={(e) => setTravelDate(e.target.value)}
                    />
                  </div>
                  {tripType === 'Round-Trip' && (
                    <div>
                      <label
                        className="block font-label-md text-label-md text-on-surface-variant mb-1.5"
                        htmlFor="return-date"
                      >
                        Return Date
                      </label>
                      <input
                        className="w-full h-12 px-3.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface font-body-md text-body-md focus:ring-2 focus:ring-primary-container focus:border-primary-container"
                        id="return-date"
                        required
                        type="date"
                        value={returnDate}
                        onChange={(e) => setReturnDate(e.target.value)}
                      />
                    </div>
                  )}
                </div>

                <div>
                  <label
                    className="block font-label-md text-label-md text-on-surface-variant mb-1.5"
                    htmlFor="vehicle-select"
                  >
                    Preferred Vehicle
                  </label>
                  <select
                    className="w-full h-12 px-3.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface font-body-md text-body-md focus:ring-2 focus:ring-primary-container focus:border-primary-container"
                    id="vehicle-select"
                    value={vehicleSelect}
                    onChange={(e) => setVehicleSelect(e.target.value)}
                  >
                    <option value="Sedan (Swift Dzire / Etios)">
                      Sedan (Swift Dzire / Etios) — 4+1 Seater
                    </option>
                    <option value="MUV (Maruti Suzuki Ertiga)">MUV (Maruti Suzuki Ertiga) — 6+1 Seater</option>
                    <option value="MUV (Toyota Innova)">MUV (Toyota Innova) — 7+1 Seater</option>
                    <option value="MUV (Toyota Innova Crysta)">
                      MUV (Toyota Innova Crysta) — 7+1 Seater
                    </option>
                    <option value="SUV (Scorpio / Tavera)">SUV (Scorpio / Tavera) — 7+1 Seater</option>
                    <option value="Tempo Traveller (12 Seater)">Tempo Traveller — 12 Seater</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      className="block font-label-md text-label-md text-on-surface-variant mb-1.5"
                      htmlFor="full-name"
                    >
                      Full Name
                    </label>
                    <input
                      className="w-full h-12 px-3.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface font-body-md text-body-md focus:ring-2 focus:ring-primary-container focus:border-primary-container"
                      id="full-name"
                      placeholder="e.g. Rajesh Sharma"
                      required
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block font-label-md text-label-md text-on-surface-variant mb-1.5" htmlFor="phone">
                      Mobile Number
                    </label>
                    <input
                      className="w-full h-12 px-3.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface font-body-md text-body-md focus:ring-2 focus:ring-primary-container focus:border-primary-container"
                      id="phone"
                      placeholder="+91 98XXX XXXXX"
                      required
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-label-md text-label-md text-on-surface-variant mb-1.5" htmlFor="dest-email">
                    Email Address (Optional)
                  </label>
                  <input
                    className="w-full h-12 px-3.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface font-body-md text-body-md focus:ring-2 focus:ring-primary-container focus:border-primary-container"
                    id="dest-email"
                    placeholder="you@example.com"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <button
                  className="w-full bg-secondary-container text-primary font-label-lg text-label-lg py-3.5 px-6 rounded-lg hover:bg-secondary-fixed-dim active:scale-95 transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer"
                  type="submit"
                >
                  <span>Send Booking Enquiry via Email</span>
                  <span className="material-symbols-outlined text-lg">mail</span>
                </button>

                {submitted && (
                  <div className="p-3.5 rounded-lg bg-primary-fixed text-primary font-body-md text-body-md flex flex-col gap-2.5">
                    <div className="flex items-start gap-2">
                      <span className="material-symbols-outlined text-primary shrink-0">check_circle</span>
                      <span>
                        Your email app has been opened with your {detail.name} trip details addressed to{' '}
                        {BOOKINGS_EMAIL}. Press Send in your mail app, or use Gmail Web below.
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <a
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-primary-container text-on-primary font-label-md text-label-md hover:bg-primary transition-colors"
                        href={buildMailtoUrl(getEmailDraft())}
                      >
                        <span className="material-symbols-outlined text-sm">mail</span>
                        <span>Open Email App</span>
                      </a>
                      <a
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-primary text-primary font-label-md text-label-md hover:bg-surface-container-lowest transition-colors"
                        href={buildGmailWebUrl(getEmailDraft())}
                        rel="noopener noreferrer"
                        target="_blank"
                      >
                        <span className="material-symbols-outlined text-sm">open_in_new</span>
                        <span>Compose in Gmail Web</span>
                      </a>
                    </div>
                  </div>
                )}

                <div className="relative flex py-2 items-center">
                  <div className="flex-grow border-t border-outline-variant" />
                  <span className="flex-shrink mx-3 font-label-sm text-label-sm text-on-surface-variant">
                    OR ENQUIRE DIRECTLY
                  </span>
                  <div className="flex-grow border-t border-outline-variant" />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <a
                    className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg border border-primary-container text-primary-container font-label-lg text-label-lg hover:bg-surface-container-low transition-colors"
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                      `Hi OM TOUR AND TRAVELS, I want to book a ${tripType} cab from ${pickup} to ${drop}. Vehicle: ${vehicleSelect}`,
                    )}`}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <span className="material-symbols-outlined text-lg">chat</span>
                    <span>WhatsApp</span>
                  </a>
                  <a
                    className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg border border-primary-container text-primary-container font-label-lg text-label-lg hover:bg-surface-container-low transition-colors"
                    href={buildMailtoUrl(getEmailDraft())}
                  >
                    <span className="material-symbols-outlined text-lg">mail</span>
                    <span>Email App</span>
                  </a>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Attractions Grid */}
      <section className="bg-surface-container-low py-12 md:py-16 border-y border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="font-label-md text-label-md text-secondary">EXPLORE {detail.name.toUpperCase()}</span>
              <h2 className="font-headline-md text-headline-md md:font-headline-lg md:text-headline-lg text-primary mt-1">
                {detail.attractionsHeading}
              </h2>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-md">{detail.attractionsSubtext}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {detail.attractions.map((attr) => (
              <div
                key={attr.name}
                className="group bg-surface-container-lowest rounded-xl border border-outline-variant overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-surface-container">
                  <img
                    alt={attr.alt}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                    src={attr.image}
                  />
                  <div className="absolute inset-0 bg-[#102B46]/75 group-hover:opacity-0 transition-opacity duration-300 pointer-events-none" />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h3 className="font-title-md text-title-md text-primary">{attr.name}</h3>
                    <span className="px-2.5 py-0.5 rounded-full bg-surface-container-low text-primary-container font-label-sm text-label-sm shrink-0">
                      {attr.tag}
                    </span>
                  </div>
                  <p className="font-body-md text-body-md text-on-surface-variant">{attr.description}</p>
                  <div className="mt-4 pt-3 border-t border-outline-variant flex items-center justify-between">
                    <span className="font-label-sm text-label-sm text-on-surface-variant">GENERAL RATE</span>
                    <span className="font-title-md text-title-md text-primary font-bold">{attr.rate}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Suggested Vehicle Options Cards */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="font-label-md text-label-md text-secondary">FLEET FOR THIS ROUTE</span>
            <h2 className="font-headline-md text-headline-md md:font-headline-lg md:text-headline-lg text-primary mt-1">
              Suggested Vehicle Options
            </h2>
          </div>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
            Choose from our well-maintained, GPS-enabled fleet. All fares include fuel and driver allowance for standard
            packages.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {DETAIL_SUGGESTED_VEHICLES.map((veh) => (
            <div
              key={veh.name}
              className="bg-surface-container-lowest rounded-xl border border-outline-variant p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col"
            >
              <div className="aspect-video w-full rounded-lg overflow-hidden bg-surface-container-low mb-4">
                <img
                  alt={veh.alt}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  src={veh.image}
                />
              </div>
              <div className="flex items-start justify-between gap-2 mb-2">
                <div>
                  <h3 className="font-title-md text-title-md text-primary">{veh.name}</h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">{veh.subtitle}</p>
                </div>
                <span className={`px-2.5 py-1 rounded-full font-label-sm text-label-sm ${veh.badgeClass}`}>
                  {veh.badge}
                </span>
              </div>
              <div className="flex flex-wrap gap-2 my-3">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-container-low text-primary-container font-label-md text-label-md">
                  <span className="material-symbols-outlined text-sm">person</span> {veh.seats}
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-container-low text-primary-container font-label-md text-label-md">
                  <span className="material-symbols-outlined text-sm">luggage</span> {veh.bags}
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-container-low text-primary-container font-label-md text-label-md">
                  <span className="material-symbols-outlined text-sm">ac_unit</span> {veh.ac}
                </span>
              </div>
              <button
                className="mt-auto w-full bg-secondary-container text-primary font-label-lg text-label-lg py-3 px-4 rounded-lg hover:bg-secondary-fixed-dim active:scale-95 transition-all cursor-pointer"
                onClick={() => selectVehicleAndScroll(veh.selectValue)}
                type="button"
              >
                {veh.ctaLabel}
              </button>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
