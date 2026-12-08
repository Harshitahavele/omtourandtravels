import React, { useState } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { buildGmailWebUrl, buildMailtoUrl, openUserMailClient } from '../utils/emailHelper';
import {
  AVAILABLE_VEHICLES,
  BUSINESS_EMAIL,
  HERO_BG_IMAGE,
  HOME_DESTINATIONS,
  WHATSAPP_NUMBER,
} from '../data/travelData';

const TRIP_TYPES = ['One Way', 'Round Trip', 'Local Rental'] as const;

const HOME_SERVICES = [
  { icon: 'location_city', title: 'Local Bhopal Taxi', desc: 'Hourly and full-day city rides across Bhopal.' },
  { icon: 'route', title: 'Outstation Taxi', desc: 'Intercity cabs across Madhya Pradesh & beyond.' },
  { icon: 'trending_flat', title: 'One-Way Cab', desc: 'Pay only for your drop-off distance.' },
  { icon: 'sync', title: 'Round-Trip Taxi', desc: 'Convenient return journeys with dedicated cabs.' },
  { icon: 'temple_hindu', title: 'Religious Travel', desc: 'Ujjain, Omkareshwar & Kubereshwar Dham tours.' },
  { icon: 'family_restroom', title: 'Family Trips', desc: 'Safe, comfortable rides for weekend getaways.' },
  { icon: 'groups', title: 'Group Travel', desc: 'Tempo Travellers & vans for large groups.' },
  { icon: 'flight_takeoff', title: 'Airport Transfers', desc: 'Punctual pickups & drops at Raja Bhoj Airport.' },
];

export function HomePage() {
  const { navigate, openBookingModal, showToast } = useNavigation();
  const [tripType, setTripType] = useState<(typeof TRIP_TYPES)[number]>('One Way');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [pickup, setPickup] = useState('');
  const [destination, setDestination] = useState('');
  const [travelDate, setTravelDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [passengers, setPassengers] = useState('1 - 4 Passengers');
  const [vehicle, setVehicle] = useState('Any Available Vehicle');
  const [formSubmitted, setFormSubmitted] = useState(false);

  const getEmailDraft = () => ({
    to: BUSINESS_EMAIL,
    subject: `Quick Cab Enquiry: ${pickup.trim() || 'Bhopal'} to ${destination.trim() || 'MP'} (${tripType})`,
    body: `Hello OM TOUR AND TRAVELS,\n\nName: ${customerName.trim() || 'Traveler'}\nPhone: ${customerPhone.trim() || 'Not provided'}\nTrip Type: ${tripType}\nPickup Location: ${pickup.trim() || 'Bhopal'}\nDestination: ${destination.trim() || 'MP'}\nTravel Date: ${travelDate || 'Flexible'}\nReturn Date: ${returnDate || 'N/A'}\nPassengers: ${passengers}\nPreferred Vehicle: ${vehicle}`,
  });

  const handleQuickEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    openUserMailClient(getEmailDraft());
    setFormSubmitted(true);
    showToast('Opened your email app with your ride enquiry!');
  };

  const prefillDestinationAndScroll = (destName: string) => {
    setDestination(destName);
    setFormSubmitted(false);
    const el = document.getElementById('booking-form');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const prefillVehicleAndScroll = (vehicleName: string) => {
    const matched = [
      'Hyundai Aura (Sedan)',
      'Maruti Suzuki Dzire (Sedan)',
      'Mahindra Scorpio (SUV)',
      'Chevrolet Tavera (SUV)',
      'Toyota Innova Crysta (MUV)',
      'Maruti Suzuki Ertiga (MUV)',
      'Toyota Innova (MUV)',
      'Maruti Suzuki Eeco (Van)',
      'Other Passenger Vans',
      'Tempo Traveller',
    ].find((v) => v.toLowerCase().startsWith(vehicleName.toLowerCase()));
    if (matched) setVehicle(matched);
    setFormSubmitted(false);
    const el = document.getElementById('booking-form');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main id="home">
      {/* Full-Width Hero Section */}
      <section className="relative w-full overflow-hidden bg-primary">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{ backgroundImage: `url('${HERO_BG_IMAGE}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-primary/60" />
        <div className="relative max-w-7xl mx-auto px-4 md:px-8 py-14 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary-container/80 border border-on-primary-container/30 text-secondary-fixed">
                <span className="material-symbols-outlined text-sm">verified</span>
                <span className="font-label-md text-label-md">Your Journey, Our Responsibility.</span>
              </div>
              <h1 className="font-display-lg-mobile text-display-lg-mobile md:font-display-lg md:text-display-lg text-on-primary">
                Your Journey Begins Here
              </h1>
              <p className="font-body-lg text-body-lg text-inverse-primary max-w-xl">
                Reliable, comfortable and affordable cab arrangements from Bhopal to your favourite destinations.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-secondary-container text-primary font-label-lg text-label-lg font-bold shadow-md hover:bg-secondary-fixed-dim active:scale-95 transition-all"
                  href="#booking-form"
                >
                  <span>Book Your Cab</span>
                  <span className="material-symbols-outlined text-lg">arrow_forward</span>
                </a>
                <button
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-surface-container-lowest/10 text-on-primary border border-on-primary/30 font-label-lg text-label-lg hover:bg-surface-container-lowest/20 transition-all cursor-pointer"
                  onClick={() => navigate('/vehicles')}
                  type="button"
                >
                  <span>Explore Vehicles</span>
                </button>
                <a
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg bg-primary-container text-secondary-fixed border border-secondary-container/40 font-label-lg text-label-lg hover:bg-primary-container/80 transition-all"
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20OM%20TOUR%20AND%20TRAVELS,%20I%20would%20like%20to%20enquire%20about%20a%20cab%20booking.`}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <span className="material-symbols-outlined text-lg">chat</span>
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
            </div>

            {/* Premium Booking Form */}
            <div className="lg:col-span-6" id="booking-form">
              <div className="bg-surface-container-lowest rounded-xl p-6 md:p-8 shadow-xl border border-outline-variant/50">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <h2 className="font-headline-sm text-headline-sm text-primary">Quick Cab Enquiry</h2>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Instant arrangement from Bhopal &amp; nearby regions
                    </p>
                  </div>
                  <span className="material-symbols-outlined text-secondary-container text-3xl">local_taxi</span>
                </div>

                {/* Trip Type Selector */}
                <div className="grid grid-cols-3 gap-2 p-1 bg-surface-container-low rounded-lg mb-5" role="tablist">
                  {TRIP_TYPES.map((type) => {
                    const active = tripType === type;
                    return (
                      <button
                        key={type}
                        aria-selected={active}
                        className={
                          active
                            ? 'py-2 px-3 rounded-md font-label-md text-label-md bg-primary text-on-primary shadow-sm transition-all'
                            : 'py-2 px-3 rounded-md font-label-md text-label-md text-on-surface-variant hover:text-primary transition-all'
                        }
                        onClick={() => setTripType(type)}
                        role="tab"
                        type="button"
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>

                <form className="space-y-4" onSubmit={handleQuickEnquiry}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-label-md text-label-md text-on-surface mb-1.5">
                        Pickup Location
                      </label>
                      <div className="relative">
                        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-lg">
                          my_location
                        </span>
                        <input
                          className="w-full h-12 pl-10 pr-3 rounded-lg border border-outline-variant bg-surface-container-lowest font-body-md text-body-md text-on-surface focus:ring-2 focus:ring-primary focus:border-primary"
                          placeholder="e.g. Bhopal Junction / Airport"
                          required
                          type="text"
                          value={pickup}
                          onChange={(e) => setPickup(e.target.value)}
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block font-label-md text-label-md text-on-surface mb-1.5">
                        Destination
                      </label>
                      <div className="relative">
                        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-lg">
                          location_on
                        </span>
                        <input
                          className="w-full h-12 pl-10 pr-3 rounded-lg border border-outline-variant bg-surface-container-lowest font-body-md text-body-md text-on-surface focus:ring-2 focus:ring-primary focus:border-primary"
                          placeholder="e.g. Ujjain, Pachmarhi, Indore"
                          required
                          type="text"
                          value={destination}
                          onChange={(e) => setDestination(e.target.value)}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-label-md text-label-md text-on-surface mb-1.5">
                        Travel Date
                      </label>
                      <input
                        className="w-full h-12 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest font-body-md text-body-md text-on-surface focus:ring-2 focus:ring-primary focus:border-primary"
                        required
                        type="date"
                        value={travelDate}
                        onChange={(e) => setTravelDate(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="block font-label-md text-label-md text-on-surface mb-1.5">
                        Return Date
                      </label>
                      <input
                        className="w-full h-12 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest font-body-md text-body-md text-on-surface focus:ring-2 focus:ring-primary focus:border-primary"
                        type="date"
                        value={returnDate}
                        onChange={(e) => setReturnDate(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-label-md text-label-md text-on-surface mb-1.5">
                        Number of Passengers
                      </label>
                      <select
                        className="w-full h-12 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest font-body-md text-body-md text-on-surface focus:ring-2 focus:ring-primary focus:border-primary"
                        value={passengers}
                        onChange={(e) => setPassengers(e.target.value)}
                      >
                        <option>1 - 4 Passengers</option>
                        <option>5 - 7 Passengers</option>
                        <option>8 - 12 Passengers</option>
                        <option>13+ Passengers (Group)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block font-label-md text-label-md text-on-surface mb-1.5">
                        Preferred Vehicle
                      </label>
                      <select
                        className="w-full h-12 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest font-body-md text-body-md text-on-surface focus:ring-2 focus:ring-primary focus:border-primary"
                        value={vehicle}
                        onChange={(e) => setVehicle(e.target.value)}
                      >
                        <option>Any Available Vehicle</option>
                        <option>Hyundai Aura (Sedan)</option>
                        <option>Maruti Suzuki Dzire (Sedan)</option>
                        <option>Mahindra Scorpio (SUV)</option>
                        <option>Chevrolet Tavera (SUV)</option>
                        <option>Toyota Innova Crysta (MUV)</option>
                        <option>Maruti Suzuki Ertiga (MUV)</option>
                        <option>Toyota Innova (MUV)</option>
                        <option>Maruti Suzuki Eeco (Van)</option>
                        <option>Other Passenger Vans</option>
                        <option>Tempo Traveller</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-label-md text-label-md text-on-surface mb-1.5">
                        Your Name
                      </label>
                      <input
                        className="w-full h-12 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest font-body-md text-body-md text-on-surface focus:ring-2 focus:ring-primary focus:border-primary"
                        placeholder="Enter your name"
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="block font-label-md text-label-md text-on-surface mb-1.5">
                        Phone / WhatsApp Number
                      </label>
                      <input
                        className="w-full h-12 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest font-body-md text-body-md text-on-surface focus:ring-2 focus:ring-primary focus:border-primary"
                        placeholder="+91 XXXXX XXXXX"
                        required
                        type="tel"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                      />
                    </div>
                  </div>

                  <button
                    className="w-full h-12 rounded-lg bg-secondary-container text-primary font-label-lg text-label-lg font-bold shadow-sm hover:bg-secondary-fixed-dim active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer"
                    type="submit"
                  >
                    <span>SEND ENQUIRY VIA EMAIL</span>
                    <span className="material-symbols-outlined text-lg">mail</span>
                  </button>

                  {formSubmitted && (
                    <div className="p-3.5 rounded-lg bg-primary-fixed text-primary font-body-md text-body-md flex flex-col gap-2.5">
                      <div className="flex items-start gap-2.5">
                        <span className="material-symbols-outlined text-primary text-xl shrink-0">check_circle</span>
                        <div>
                          <p className="font-semibold">
                            Your email app has been opened with your {tripType} ride enquiry ({pickup || 'Bhopal'} →{' '}
                            {destination || 'MP'}) addressed to {BUSINESS_EMAIL}.
                          </p>
                          <p className="text-body-sm text-on-primary-fixed-variant mt-0.5">
                            Just press Send in your mail app, or choose Gmail Web / WhatsApp below.
                          </p>
                        </div>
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
                        <a
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-primary text-primary font-label-md text-label-md hover:bg-surface-container-lowest transition-colors"
                          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                            `Hello OM TOUR AND TRAVELS,\nName: ${customerName || 'Traveler'}\nPhone: ${customerPhone}\nTrip: ${tripType}\nPickup: ${pickup}\nDestination: ${destination}\nDate: ${travelDate}\nVehicle: ${vehicle}`,
                          )}`}
                          rel="noopener noreferrer"
                          target="_blank"
                        >
                          <span className="material-symbols-outlined text-sm">chat</span>
                          <span>Send via WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="font-label-md text-label-md text-secondary uppercase tracking-wider">Why Choose Us</span>
          <h2 className="font-headline-lg text-headline-lg text-primary mt-2">Trusted Travel Partner in Bhopal</h2>
          <p className="font-body-md text-body-md text-on-surface-variant mt-3">
            We focus on punctuality, clean vehicles, and dependable arrangements so every mile feels effortless.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-surface-container-lowest rounded-xl p-6 border border-outline-variant/60 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-lg bg-primary-fixed flex items-center justify-center text-primary mb-4">
              <span className="material-symbols-outlined text-2xl">directions_car</span>
            </div>
            <h3 className="font-title-md text-title-md text-primary mb-2">Multiple Vehicle Options</h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              From compact sedans to spacious SUVs and Tempo Travellers for every group size.
            </p>
          </div>

          <div className="bg-surface-container-lowest rounded-xl p-6 border border-outline-variant/60 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-lg bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed mb-4">
              <span className="material-symbols-outlined text-2xl">payments</span>
            </div>
            <h3 className="font-title-md text-title-md text-primary mb-2">Flexible Travel Arrangements</h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Dedicated cab arrangements suited for local rides, outstation journeys, and family tours.
            </p>
          </div>

          <div className="bg-surface-container-lowest rounded-xl p-6 border border-outline-variant/60 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-lg bg-primary-fixed flex items-center justify-center text-primary mb-4">
              <span className="material-symbols-outlined text-2xl">airline_seat_recline_extra</span>
            </div>
            <h3 className="font-title-md text-title-md text-primary mb-2">Comfortable Travel Experience</h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Well-maintained, air-conditioned cabs driven by courteous, experienced chauffeurs.
            </p>
          </div>

          <div className="bg-surface-container-lowest rounded-xl p-6 border border-outline-variant/60 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-lg bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed mb-4">
              <span className="material-symbols-outlined text-2xl">mark_chat_read</span>
            </div>
            <h3 className="font-title-md text-title-md text-primary mb-2">Easy WhatsApp and Email Booking</h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Quick confirmation and instant route quotes directly via WhatsApp or email.
            </p>
          </div>
        </div>
      </section>

      {/* Popular Destinations Grid */}
      <section className="bg-surface-container-low py-16 md:py-20" id="destinations">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="font-label-md text-label-md text-secondary uppercase tracking-wider">
                Explore Madhya Pradesh
              </span>
              <h2 className="font-headline-lg text-headline-lg text-primary mt-2">
                Popular Destinations from Bhopal
              </h2>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
                Comfortable outstation cab arrangements to spiritual, heritage, and hill-station getaways.
              </p>
              <button
                className="inline-flex items-center gap-1.5 text-primary font-label-lg text-label-lg hover:text-secondary transition-colors shrink-0 cursor-pointer"
                onClick={() => navigate('/destinations')}
                type="button"
              >
                <span>View All 25+</span>
                <span className="material-symbols-outlined text-lg">arrow_forward</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {HOME_DESTINATIONS.map((dest) => (
              <div
                key={dest.slug}
                className="bg-surface-container-lowest rounded-xl overflow-hidden border border-outline-variant/60 shadow-sm hover:shadow-md transition-all flex flex-col group"
              >
                <button
                  className="aspect-[16/10] w-full overflow-hidden bg-surface-container cursor-pointer block"
                  onClick={() => navigate(`/destinations/${dest.slug}`)}
                  type="button"
                >
                  <img
                    alt={dest.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                    src={dest.image}
                  />
                </button>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-2 gap-2">
                      <button
                        className="font-title-md text-title-md text-primary hover:text-secondary transition-colors text-left cursor-pointer"
                        onClick={() => navigate(`/destinations/${dest.slug}`)}
                        type="button"
                      >
                        {dest.name}
                      </button>
                      <span className="px-2.5 py-1 rounded-full bg-surface-container-low font-label-sm text-label-sm text-primary shrink-0">
                        {dest.distanceBadge}
                      </span>
                    </div>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mb-4">{dest.description}</p>
                  </div>
                  <button
                    className="w-full py-2.5 rounded-lg border border-primary text-primary font-label-lg text-label-lg text-center hover:bg-primary hover:text-on-primary transition-colors cursor-pointer"
                    onClick={() => prefillDestinationAndScroll(dest.name)}
                    type="button"
                  >
                    Book Cab
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Available Vehicles Preview */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-20" id="vehicles">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="font-label-md text-label-md text-secondary uppercase tracking-wider">Our Fleet</span>
          <h2 className="font-headline-lg text-headline-lg text-primary mt-2">Available Vehicles Preview</h2>
          <p className="font-body-md text-body-md text-on-surface-variant mt-3">
            Clean, air-conditioned vehicles suited for solo business trips, family vacations, and large group tours.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {AVAILABLE_VEHICLES.map((v) => {
            const shortTag =
              v.category === 'sedan'
                ? 'Sedan'
                : v.category === 'suv'
                  ? 'SUV'
                  : v.category === 'muv'
                    ? 'MUV'
                    : v.id === 'maruti-eeco'
                      ? 'Compact Van'
                      : v.category === 'van'
                        ? 'Van'
                        : 'Group Coach';
            return (
              <div
                key={v.id}
                className="bg-surface-container-lowest rounded-xl overflow-hidden border border-outline-variant/60 shadow-sm hover:shadow-md transition-all flex flex-col"
              >
                <div className="aspect-[16/9] bg-surface-container-low overflow-hidden">
                  <img
                    alt={v.alt}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                    src={v.homePreviewImage || v.image}
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="px-2.5 py-1 rounded-full bg-primary-fixed font-label-sm text-label-sm text-primary">
                        {shortTag}
                      </span>
                    </div>
                    <h3 className="font-title-md text-title-md text-primary mb-3">{v.name}</h3>
                    <div className="flex flex-wrap gap-2 mb-5">
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-surface-container-low font-label-md text-label-md text-primary">
                        <span className="material-symbols-outlined text-sm">group</span> {v.seats}
                      </span>
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-surface-container-low font-label-md text-label-md text-primary">
                        <span className="material-symbols-outlined text-sm">ac_unit</span> {v.acLabel}
                      </span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      className="py-2.5 rounded-lg bg-primary text-on-primary font-label-lg text-label-lg text-center hover:bg-primary-container transition-colors cursor-pointer"
                      onClick={() => navigate('/vehicles')}
                      type="button"
                    >
                      View Details
                    </button>
                    <button
                      className="py-2.5 rounded-lg border border-primary text-primary font-label-lg text-label-lg text-center hover:bg-surface-container-low transition-colors cursor-pointer"
                      onClick={() => prefillVehicleAndScroll(v.name)}
                      type="button"
                    >
                      Select Cab
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <p className="text-center font-body-md text-body-md text-on-surface-variant mt-8 italic">
          Vehicles are arranged on request according to availability.
        </p>
      </section>

      {/* Services Preview */}
      <section className="bg-surface-container-low py-16 md:py-20" id="services">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="font-label-md text-label-md text-secondary uppercase tracking-wider">What We Offer</span>
            <h2 className="font-headline-lg text-headline-lg text-primary mt-2">Our Travel Services</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {HOME_SERVICES.map((srv) => (
              <div
                key={srv.title}
                className="bg-surface-container-lowest rounded-xl p-5 border border-outline-variant/60 flex items-start gap-4 hover:shadow-sm transition-shadow cursor-pointer"
                onClick={() => navigate('/services')}
              >
                <span className="material-symbols-outlined text-secondary-container text-2xl shrink-0">
                  {srv.icon}
                </span>
                <div>
                  <h3 className="font-title-md text-title-md text-primary">{srv.title}</h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">{srv.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking CTA Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-20">
        <div className="bg-primary rounded-2xl p-8 md:p-14 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-8 shadow-lg">
          <div className="max-w-xl">
            <h2 className="font-headline-lg text-headline-lg text-on-primary">Planning Your Next Journey?</h2>
            <p className="font-body-lg text-body-lg text-inverse-primary mt-3">
              Get instant fare estimates, vehicle availability, and custom itinerary support from our Bhopal travel desk.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-4 shrink-0">
            <a
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-secondary-container text-primary font-label-lg text-label-lg font-bold hover:bg-secondary-fixed-dim transition-colors"
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20OM%20TOUR%20AND%20TRAVELS,%20I%20am%20planning%20a%20journey.`}
              rel="noopener noreferrer"
              target="_blank"
            >
              <span className="material-symbols-outlined text-lg">chat</span>
              <span>Book Through WhatsApp</span>
            </a>
            <button
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-surface-container-lowest text-primary font-label-lg text-label-lg font-bold hover:bg-surface-container-low transition-colors cursor-pointer"
              onClick={() => openBookingModal('Cab Booking Enquiry', 'general')}
              type="button"
            >
              <span className="material-symbols-outlined text-lg">mail</span>
              <span>Send Email Enquiry</span>
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
