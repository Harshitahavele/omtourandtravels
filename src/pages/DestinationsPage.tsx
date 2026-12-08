import { useState } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { DESTINATIONS_HUB, DESTINATIONS_HERO_IMAGE } from '../data/travelData';

const CATEGORY_TABS = [
  { key: 'all', label: 'All Destinations' },
  { key: 'religious', label: 'Religious Destinations' },
  { key: 'heritage', label: 'Heritage and Tourism' },
  { key: 'hill-nature', label: 'Hill Stations and Nature' },
  { key: 'wildlife', label: 'Wildlife Tourism' },
  { key: 'cities', label: 'Other Popular Cities' },
] as const;

const SECTIONS_META = [
  {
    key: 'religious' as const,
    icon: 'temple_hindu',
    eyebrow: 'SACRED JOURNEYS',
    title: '1. Religious Destinations',
    subtitle: 'Peaceful pilgrimage circuits and Jyotirlinga darshan tours departing from Bhopal.',
    countLabel: '5 Destinations',
  },
  {
    key: 'heritage' as const,
    icon: 'account_balance',
    eyebrow: 'UNESCO & ROYAL ARCHITECTURE',
    title: '2. Heritage and Tourism',
    subtitle: 'Ancient stupas, rock shelters, grand forts, and timeless temples across Madhya Pradesh.',
    countLabel: '9 Destinations',
  },
  {
    key: 'hill-nature' as const,
    icon: 'landscape',
    eyebrow: 'MISTY HILLS & WATERFALLS',
    title: '3. Hill Stations and Nature',
    subtitle: 'Refreshing escapes to Satpura ranges, marble gorges, and serene hill plateaus.',
    countLabel: '5 Destinations',
  },
  {
    key: 'wildlife' as const,
    icon: 'forest',
    eyebrow: 'TIGER RESERVES & SAFARIS',
    title: '4. Wildlife Tourism',
    subtitle: "Direct highway transfers from Bhopal to India's premier national parks and tiger reserves.",
    countLabel: '3 Destinations',
  },
  {
    key: 'cities' as const,
    icon: 'location_city',
    eyebrow: 'INTERCITY & LOCAL TRANSFERS',
    title: '5. Other Popular Cities',
    subtitle: 'Reliable point-to-point corporate, airport, and family cab services across key MP hubs.',
    countLabel: '3 Destinations',
  },
];

export function DestinationsPage() {
  const { navigate, openBookingModal } = useNavigation();
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORY_TABS)[number]['key']>('all');

  const visibleSections =
    activeCategory === 'all' ? SECTIONS_META : SECTIONS_META.filter((s) => s.key === activeCategory);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-primary overflow-hidden">
        <div className="absolute inset-0 opacity-25">
          <img
            alt="Bhopal Upper Lake"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
            src={DESTINATIONS_HERO_IMAGE}
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 md:px-8 py-14 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-5">
            <div className="inline-flex items-center gap-2 bg-primary-container/90 border border-on-primary-container/30 text-secondary-fixed px-3.5 py-1.5 rounded-full">
              <span className="material-symbols-outlined material-symbols-filled text-base text-secondary-container">
                location_on
              </span>
              <span className="font-label-md text-label-md">Departing from Bhopal, Madhya Pradesh</span>
            </div>
            <h1 className="font-display-lg-mobile text-display-lg-mobile md:font-display-lg md:text-display-lg text-on-primary">
              Explore Madhya Pradesh with Comfort &amp; Trust
            </h1>
            <p className="font-body-lg text-body-lg text-inverse-primary max-w-2xl">
              Seamless outstation cab rentals, family tour packages, and corporate travel starting right from Bhopal.
              Verified drivers, spacious seating, and well-maintained AC vehicles.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                className="inline-flex items-center gap-2 bg-secondary-container text-primary font-label-lg text-label-lg px-6 py-3 rounded-lg hover:bg-secondary-fixed-dim active:scale-95 transition-all"
                href="#destinations-hub"
              >
                <span>Browse Destinations</span>
                <span className="material-symbols-outlined text-lg">arrow_downward</span>
              </a>
              <button
                className="inline-flex items-center gap-2 bg-transparent border border-inverse-primary/50 text-on-primary font-label-lg text-label-lg px-6 py-3 rounded-lg hover:bg-primary-container transition-colors cursor-pointer"
                onClick={() => openBookingModal('Bhopal Outstation Cab', 'destination')}
                type="button"
              >
                <span className="material-symbols-outlined text-lg">call</span>
                <span>Request Instant Quote</span>
              </button>
            </div>
          </div>

          {/* Quick Stats Bento Card */}
          <div className="lg:col-span-4 bg-surface-container-lowest/95 backdrop-blur-sm rounded-xl p-6 border border-outline-variant shadow-lg space-y-4">
            <div className="flex items-center justify-between border-b border-outline-variant pb-3">
              <span className="font-title-md text-title-md text-primary">Bhopal Departure Hub</span>
              <span className="bg-primary-fixed text-primary font-label-sm text-label-sm px-2.5 py-1 rounded-full">
                24/7 Service
              </span>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-surface-container-low p-3.5 rounded-lg">
                <p className="font-headline-md text-headline-md text-primary">25+</p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">Curated MP Routes</p>
              </div>
              <div className="bg-surface-container-low p-3.5 rounded-lg">
                <p className="font-headline-md text-headline-md text-primary">100%</p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">Verified Drivers</p>
              </div>
              <div className="bg-surface-container-low p-3.5 rounded-lg">
                <p className="font-headline-md text-headline-md text-primary">4–17</p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">Seater Fleet Options</p>
              </div>
              <div className="bg-surface-container-low p-3.5 rounded-lg">
                <p className="font-headline-md text-headline-md text-primary">AC</p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">Sanitized Vehicles</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Category Filter Bar */}
      <section
        className="sticky top-16 md:top-20 z-30 bg-surface-container-lowest/95 backdrop-blur-md border-b border-outline-variant shadow-sm"
        id="destinations-hub"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-3.5">
          <div
            aria-label="Destination Categories"
            className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 md:pb-0"
            role="tablist"
          >
            {CATEGORY_TABS.map((tab) => {
              const active = activeCategory === tab.key;
              return (
                <button
                  key={tab.key}
                  aria-selected={active}
                  className={
                    active
                      ? 'shrink-0 px-4 py-2 rounded-full font-label-lg text-label-lg bg-primary text-on-primary transition-all cursor-pointer'
                      : 'shrink-0 px-4 py-2 rounded-full font-label-lg text-label-lg bg-surface-container-low text-on-surface-variant hover:bg-surface-container transition-all cursor-pointer'
                  }
                  onClick={() => setActiveCategory(tab.key)}
                  role="tab"
                  type="button"
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Content: 5 Destination Sections */}
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-10 md:py-14 space-y-16">
        {visibleSections.map((section) => {
          const items = DESTINATIONS_HUB.filter((item) => item.category === section.key);
          return (
            <section key={section.key} className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-outline-variant pb-4">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 text-secondary font-label-md text-label-md">
                    <span className="material-symbols-outlined text-base">{section.icon}</span>
                    <span>{section.eyebrow}</span>
                  </div>
                  <h2 className="font-headline-lg text-headline-lg text-primary">{section.title}</h2>
                  <p className="font-body-md text-body-md text-on-surface-variant">{section.subtitle}</p>
                </div>
                <span className="font-label-md text-label-md text-on-surface-variant bg-surface-container-low px-3 py-1.5 rounded-full self-start md:self-auto">
                  {section.countLabel}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {items.map((item) => (
                  <article
                    key={item.slug}
                    className="bg-surface-container-lowest rounded-xl border border-outline-variant card-shadow overflow-hidden flex flex-col transition-all duration-300 group"
                  >
                    <div
                      className="relative aspect-video overflow-hidden bg-surface-container cursor-pointer"
                      onClick={() => navigate(`/destinations/${item.slug}`)}
                    >
                      <img
                        alt={`${item.name}, Madhya Pradesh`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                        src={item.image}
                      />
                      <div className="absolute top-3 left-3 bg-primary/85 backdrop-blur-sm text-on-primary px-3 py-1 rounded-full flex items-center gap-1.5">
                        <span className="material-symbols-outlined text-sm text-secondary-container">route</span>
                        <span className="font-label-sm text-label-sm">From Bhopal</span>
                      </div>
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-2.5">
                        <h3
                          className="font-title-md text-title-md text-primary group-hover:text-secondary transition-colors cursor-pointer"
                          onClick={() => navigate(`/destinations/${item.slug}`)}
                        >
                          {item.name}
                        </h3>
                        <p className="font-body-md text-body-md text-on-surface-variant line-clamp-2">{item.intro}</p>

                        {/* Distance & Time */}
                        <div className="grid grid-cols-2 gap-2.5 pt-2">
                          <div className="bg-surface-container-low rounded-lg px-3 py-2 flex items-center gap-2">
                            <span className="material-symbols-outlined text-base text-primary">distance</span>
                            <div>
                              <p className="font-label-sm text-label-sm text-on-surface-variant">Distance</p>
                              <p className="font-label-lg text-label-lg text-primary">{item.distance}</p>
                            </div>
                          </div>
                          <div className="bg-surface-container-low rounded-lg px-3 py-2 flex items-center gap-2">
                            <span className="material-symbols-outlined text-base text-primary">schedule</span>
                            <div>
                              <p className="font-label-sm text-label-sm text-on-surface-variant">Est. Time</p>
                              <p className="font-label-lg text-label-lg text-primary">{item.estTime}</p>
                            </div>
                          </div>
                        </div>

                        {/* Suggested Vehicles */}
                        <div className="pt-1">
                          <p className="font-label-sm text-label-sm text-on-surface-variant mb-1.5">
                            Suggested Vehicles
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {item.vehicles.map((v) => (
                              <span
                                key={v}
                                className="bg-surface-container-low text-primary font-label-md text-label-md px-2.5 py-1 rounded-full border border-outline-variant/60"
                              >
                                {v}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="pt-3 border-t border-outline-variant/60 grid grid-cols-2 gap-2.5">
                        <button
                          className="px-3 py-2.5 rounded-lg border border-primary text-primary font-label-lg text-label-lg hover:bg-surface-container-low transition-colors text-center cursor-pointer"
                          onClick={() => navigate(`/destinations/${item.slug}`)}
                          type="button"
                        >
                          Explore Destination
                        </button>
                        <button
                          className="px-3 py-2.5 rounded-lg bg-secondary-container text-primary font-label-lg text-label-lg hover:bg-secondary-fixed-dim active:scale-95 transition-all text-center cursor-pointer"
                          onClick={() => openBookingModal(`Bhopal → ${item.name}`, 'destination')}
                          type="button"
                        >
                          Book a Cab
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          );
        })}
      </main>
    </div>
  );
}
