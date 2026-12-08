import { ABOUT_HERO_IMAGE, ABOUT_SIDE_IMAGE, BUSINESS_EMAIL, WHATSAPP_NUMBER } from '../data/travelData';

const WHY_CHOOSE_ITEMS = [
  {
    icon: 'directions_car',
    title: 'Multiple vehicle categories',
    description:
      'From compact sedans for solo or couple trips to spacious SUVs and tempo travellers for family groups.',
  },
  {
    icon: 'event_available',
    title: 'Convenient booking enquiries',
    description:
      'Quick and straightforward enquiry process via WhatsApp or Email without complicated forms.',
  },
  {
    icon: 'tune',
    title: 'Flexible travel options',
    description:
      'Tailored arrangements for one-way drops, round trips, local sightseeing, and multi-day outstation tours.',
  },
  {
    icon: 'map',
    title: 'Destination-focused service',
    description:
      'Well-versed in popular routes from Bhopal to Ujjain, Indore, Pachmarhi, Sanchi, Khajuraho, and beyond.',
  },
  {
    icon: 'schedule',
    title: 'Punctual pickup & coordination',
    description:
      'Confirmed vehicle and driver details shared in advance so your journey starts right on schedule.',
  },
  {
    icon: 'person_pin_circle',
    title: 'Personalised customer assistance',
    description:
      'Attentive human support from initial enquiry to trip completion, helping you adjust plans when needed.',
  },
];

export function AboutPage() {
  return (
    <main>
      {/* 1) Page Header with Indian Road-Trip Photography */}
      <section className="relative w-full overflow-hidden bg-primary-container">
        <div className="absolute inset-0">
          <img
            alt="Scenic Indian highway road trip through Madhya Pradesh"
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
            src={ABOUT_HERO_IMAGE}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/30 to-transparent" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-24 lg:py-28">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-surface-container-lowest/10 border border-on-primary/20 rounded-full px-4 py-1.5 mb-6 backdrop-blur-sm">
              <span className="material-symbols-outlined text-secondary-container text-label-lg">location_on</span>
              <span className="font-label-md text-label-md text-on-primary">Bhopal, Madhya Pradesh</span>
            </div>
            <h1 className="font-display-lg-mobile text-display-lg-mobile md:font-display-lg md:text-display-lg text-on-primary mb-5">
              About OM TOUR AND TRAVELS
            </h1>
            <p className="font-body-lg text-body-lg text-primary-fixed max-w-2xl">
              Your dependable Bhopal-based travel and vehicle arrangement partner, connecting families, tourists, and
              corporate travellers with suitable vehicles across Madhya Pradesh.
            </p>
          </div>
        </div>
      </section>

      {/* 2) Who We Are */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-14 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 text-secondary font-label-md text-label-md">
              <span className="w-8 h-0.5 bg-secondary-container inline-block" />
              <span>WHO WE ARE</span>
            </div>
            <h2 className="font-headline-lg text-headline-lg text-primary">
              A Bhopal-Based Travel &amp; Vehicle Arrangement Service
            </h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              Based in the heart of Bhopal, Madhya Pradesh,{' '}
              <strong className="text-primary font-semibold">OM TOUR AND TRAVELS</strong> is dedicated to making regional
              and outstation road travel simple, organised, and stress-free.
            </p>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Whether you are planning a family pilgrimage, a weekend getaway, an airport transfer, or a business trip
              across Madhya Pradesh, we act as your single point of coordination. We focus on understanding your
              itinerary, passenger count, and comfort preferences so every journey starts on the right note.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4">
                <span className="material-symbols-outlined text-secondary-container mb-2">explore</span>
                <p className="font-title-md text-title-md text-primary">Bhopal Roots</p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">Local expertise across MP routes</p>
              </div>
              <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4">
                <span className="material-symbols-outlined text-secondary-container mb-2">handshake</span>
                <p className="font-title-md text-title-md text-primary">Honest Approach</p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">Honest &amp; reliable coordination</p>
              </div>
              <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4">
                <span className="material-symbols-outlined text-secondary-container mb-2">support_agent</span>
                <p className="font-title-md text-title-md text-primary">Personal Care</p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">Dedicated enquiry assistance</p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-3 shadow-sm">
              <img
                alt="Clean tourist car parked near a scenic lakeside promenade in Bhopal"
                className="w-full h-72 md:h-96 object-cover rounded-lg"
                referrerPolicy="no-referrer"
                src={ABOUT_SIDE_IMAGE}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3) What We Do (Honest Third-Party Arrangement Model) */}
      <section className="bg-surface-container-low border-y border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-14 md:py-20">
          <div className="max-w-3xl mb-10">
            <div className="inline-flex items-center gap-2 text-secondary font-label-md text-label-md mb-3">
              <span className="w-8 h-0.5 bg-secondary-container inline-block" />
              <span>WHAT WE DO</span>
            </div>
            <h2 className="font-headline-lg text-headline-lg text-primary mb-4">
              How Our Vehicle Arrangement Works
            </h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              We believe in complete transparency about how we operate. Rather than maintaining a closed, company-owned
              fleet, we help customers arrange suitable vehicles through our trusted network of associated third-party
              vehicle owners and experienced drivers, matched strictly according to your requirements and availability.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm">
              <div className="w-12 h-12 rounded-lg bg-primary-fixed flex items-center justify-center text-primary mb-4">
                <span className="material-symbols-outlined">assignment</span>
              </div>
              <h3 className="font-title-md text-title-md text-primary mb-2">1. Share Your Requirement</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Tell us your pickup point in Bhopal, destination, travel dates, group size, and preferred vehicle
                category.
              </p>
            </div>
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm">
              <div className="w-12 h-12 rounded-lg bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed mb-4">
                <span className="material-symbols-outlined">hub</span>
              </div>
              <h3 className="font-title-md text-title-md text-primary mb-2">2. Network Matching</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                We coordinate with associated third-party vehicle owners and drivers to find a suitable, well-maintained
                vehicle based on availability.
              </p>
            </div>
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm">
              <div className="w-12 h-12 rounded-lg bg-primary-fixed flex items-center justify-center text-primary mb-4">
                <span className="material-symbols-outlined">verified</span>
              </div>
              <h3 className="font-title-md text-title-md text-primary mb-2">3. Confirmed Travel</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                You receive confirmed vehicle details and driver contact ahead of your trip, ensuring a smooth and
                dependable pickup.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4) Our Mission & Our Vision */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-14 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-8 shadow-sm flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary-container text-on-primary mb-5">
                <span className="material-symbols-outlined">flag</span>
              </div>
              <h2 className="font-headline-md text-headline-md text-primary mb-3">Our Mission</h2>
              <p className="font-body-lg text-body-lg text-on-surface">
                &ldquo;To make travel convenient, comfortable and accessible through reliable vehicle
                arrangements&rdquo;
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-outline-variant">
              <span className="font-label-md text-label-md text-on-surface-variant">
                Focused on punctual coordination and customer comfort
              </span>
            </div>
          </div>

          <div className="bg-primary-container text-on-primary rounded-xl p-8 shadow-sm flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-secondary-container text-primary mb-5">
                <span className="material-symbols-outlined">visibility</span>
              </div>
              <h2 className="font-headline-md text-headline-md text-on-primary mb-3">Our Vision</h2>
              <p className="font-body-lg text-body-lg text-primary-fixed">
                &ldquo;To become a trusted travel and cab arrangement service for customers travelling from Bhopal
                throughout Madhya Pradesh&rdquo;
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-on-primary/15">
              <span className="font-label-md text-label-md text-on-primary-container">
                Building long-term trust across Madhya Pradesh
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 5) Why Choose Us? (6 Cards) */}
      <section className="bg-surface-container-low border-t border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-14 md:py-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 text-secondary font-label-md text-label-md mb-3">
              <span>WHY CHOOSE US?</span>
            </div>
            <h2 className="font-headline-lg text-headline-lg text-primary mb-3">Designed Around Your Journey</h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Every arrangement we make is guided by clarity, flexibility, and attentive support.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <div
                key={item.title}
                className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 hover:shadow-md transition-shadow duration-200"
              >
                <div className="w-11 h-11 rounded-lg bg-surface-container-low flex items-center justify-center text-primary mb-4">
                  <span className="material-symbols-outlined">{item.icon}</span>
                </div>
                <h3 className="font-title-md text-title-md text-primary mb-2">{item.title}</h3>
                <p className="font-body-md text-body-md text-on-surface-variant">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6) Booking CTA Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-14 md:py-20" id="booking-cta">
        <div className="bg-primary-container rounded-xl p-8 md:p-12 lg:p-14 text-on-primary shadow-md flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="font-headline-lg text-headline-lg text-on-primary mb-3">
              Ready to Plan Your Trip from Bhopal?
            </h2>
            <p className="font-body-lg text-body-lg text-primary-fixed">
              Reach out to us with your travel dates and destination. We will help arrange a suitable vehicle for your
              journey.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto shrink-0">
            <a
              className="inline-flex items-center justify-center gap-2.5 bg-secondary-container text-primary font-label-lg text-label-lg px-6 py-3.5 rounded-lg hover:bg-secondary-fixed-dim transition-colors duration-200 active:scale-95"
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              rel="noopener noreferrer"
              target="_blank"
            >
              <span className="material-symbols-outlined">chat</span>
              <span>WhatsApp Enquiry</span>
            </a>
            <a
              className="inline-flex items-center justify-center gap-2.5 bg-surface-container-lowest text-primary font-label-lg text-label-lg px-6 py-3.5 rounded-lg hover:bg-primary-fixed transition-colors duration-200 active:scale-95"
              href={`mailto:${BUSINESS_EMAIL}`}
            >
              <span className="material-symbols-outlined">mail</span>
              <span>Email Enquiry</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
