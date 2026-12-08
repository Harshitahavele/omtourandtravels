import { useNavigation } from '../context/NavigationContext';
import { BOOKINGS_EMAIL, SERVICES_LIST, WHATSAPP_NUMBER } from '../data/travelData';

export function ServicesPage() {
  const { openBookingModal } = useNavigation();

  const regularServices = SERVICES_LIST.filter((s) => !s.featured);
  const featuredService = SERVICES_LIST.find((s) => s.featured);

  return (
    <main className="flex-1">
      {/* Page Header */}
      <section className="bg-primary-container text-on-primary py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-tint/30 text-secondary-fixed font-label-md text-label-md mb-4">
              <span className="material-symbols-outlined material-symbols-filled text-base">verified</span>
              <span>Bhopal &amp; Madhya Pradesh Travel Specialists</span>
            </div>
            <h1 className="font-display-lg-mobile text-display-lg-mobile md:font-display-lg md:text-display-lg text-on-primary mb-4">
              Tailored Vehicle Arrangement Services
            </h1>
            <p className="font-body-lg text-body-lg text-primary-fixed-dim max-w-2xl">
              From punctual Bhopal airport transfers to multi-day Madhya Pradesh heritage tours, OM TOUR AND TRAVELS
              delivers clean vehicles, verified chauffeurs, and dependable coordination for every journey.
            </p>
          </div>

          {/* Quick Trust Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10 pt-8 border-t border-on-primary-fixed-variant/40">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-secondary-container text-2xl">schedule</span>
              <div>
                <p className="font-title-md text-title-md text-on-primary">24/7 Dispatch</p>
                <p className="font-body-sm text-body-sm text-primary-fixed-dim">Always on time</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-secondary-container text-2xl">verified_user</span>
              <div>
                <p className="font-title-md text-title-md text-on-primary">Verified Drivers</p>
                <p className="font-body-sm text-body-sm text-primary-fixed-dim">Experienced &amp; polite</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-secondary-container text-2xl">directions_car</span>
              <div>
                <p className="font-title-md text-title-md text-on-primary">Flexible Trips</p>
                <p className="font-body-sm text-body-sm text-primary-fixed-dim">One-way, round &amp; group rides</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-secondary-container text-2xl">ac_unit</span>
              <div>
                <p className="font-title-md text-title-md text-on-primary">Well-Maintained</p>
                <p className="font-body-sm text-body-sm text-primary-fixed-dim">AC sedans, SUVs &amp; Tempo</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10 Professional Services Grid */}
      <section className="py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <p className="font-label-lg text-label-lg text-secondary mb-1">OUR CORE OFFERINGS</p>
              <h2 className="font-headline-lg text-headline-lg text-primary">10 Ways We Move You Safely</h2>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
              Select a service below to enquire instantly with our Bhopal dispatch desk for customized quotes and vehicle
              availability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {regularServices.map((srv) => (
              <article
                key={srv.number}
                className="bg-surface-container-lowest rounded-xl border border-outline-variant p-6 flex flex-col justify-between ambient-shadow ambient-shadow-hover transition-all duration-200"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-primary-fixed flex items-center justify-center text-primary">
                      <span className="material-symbols-outlined text-2xl">{srv.icon}</span>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-surface-container-low text-primary font-label-md text-label-md">
                      {srv.badge}
                    </span>
                  </div>
                  <h3 className="font-title-md text-title-md text-primary mb-2">{srv.title}</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-5">{srv.description}</p>
                </div>
                <button
                  className="w-full inline-flex items-center justify-center gap-2 bg-secondary-container text-primary font-label-lg text-label-lg px-4 py-3 rounded-lg hover:bg-secondary-fixed-dim active:scale-95 transition-all duration-150 cursor-pointer"
                  onClick={() => openBookingModal(srv.modalLabel, 'service')}
                  type="button"
                >
                  <span>Enquire Now</span>
                  <span className="material-symbols-outlined text-lg">arrow_forward</span>
                </button>
              </article>
            ))}

            {featuredService && (
              <article className="md:col-span-2 lg:col-span-3 bg-surface-container-lowest rounded-xl border border-outline-variant p-6 md:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 ambient-shadow ambient-shadow-hover transition-all duration-200">
                <div className="flex flex-col sm:flex-row items-start gap-5 max-w-3xl">
                  <div className="w-14 h-14 shrink-0 rounded-xl bg-primary-container flex items-center justify-center text-secondary-container">
                    <span className="material-symbols-outlined text-3xl">{featuredService.icon}</span>
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <h3 className="font-headline-sm text-headline-sm text-primary">{featuredService.title}</h3>
                      <span className="px-3 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-md text-label-md">
                        {featuredService.badge}
                      </span>
                    </div>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      {featuredService.description}
                    </p>
                  </div>
                </div>
                <div className="shrink-0">
                  <button
                    className="w-full lg:w-auto inline-flex items-center justify-center gap-2 bg-primary-container text-on-primary font-label-lg text-label-lg px-6 py-3.5 rounded-lg hover:bg-primary active:scale-95 transition-all duration-150 cursor-pointer"
                    onClick={() => openBookingModal(featuredService.modalLabel, 'service')}
                    type="button"
                  >
                    <span>Enquire Now</span>
                    <span className="material-symbols-outlined text-lg">arrow_forward</span>
                  </button>
                </div>
              </article>
            )}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner for WhatsApp and Email Enquiries */}
      <section className="pb-16 md:pb-20" id="enquiry-banner">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="bg-primary-container rounded-xl p-8 md:p-12 text-on-primary flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 ambient-shadow">
            <div className="max-w-2xl">
              <p className="font-label-lg text-label-lg text-secondary-container mb-2">FAST &amp; DIRECT BOOKING DESK</p>
              <h2 className="font-headline-lg text-headline-lg text-on-primary mb-3">
                Need a Custom Quote or Immediate Cab in Bhopal?
              </h2>
              <p className="font-body-lg text-body-lg text-primary-fixed-dim">
                Reach our 24/7 travel coordinators directly on WhatsApp or Email for instant fare estimates, vehicle
                availability, and tailored itineraries.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto shrink-0">
              <a
                className="inline-flex items-center justify-center gap-2.5 bg-secondary-container text-primary font-label-lg text-label-lg px-6 py-3.5 rounded-lg hover:bg-secondary-fixed-dim active:scale-95 transition-all duration-150"
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20OM%20TOUR%20AND%20TRAVELS%2C%20I%20would%20like%20to%20enquire%20about%20a%20vehicle%20booking.`}
                rel="noopener noreferrer"
                target="_blank"
              >
                <span className="material-symbols-outlined text-xl">chat</span>
                <span>Enquire on WhatsApp</span>
              </a>
              <a
                className="inline-flex items-center justify-center gap-2.5 bg-transparent border border-primary-fixed-dim text-on-primary font-label-lg text-label-lg px-6 py-3.5 rounded-lg hover:bg-on-primary-fixed-variant/40 active:scale-95 transition-all duration-150"
                href={`mailto:${BOOKINGS_EMAIL}?subject=Vehicle%20Booking%20Enquiry%20-%20OM%20TOUR%20AND%20TRAVELS`}
              >
                <span className="material-symbols-outlined text-xl">mail</span>
                <span>Email Us</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
