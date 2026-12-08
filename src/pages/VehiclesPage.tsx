import { useState } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { AVAILABLE_VEHICLES } from '../data/travelData';

const VEHICLE_FILTERS = [
  { key: 'all', label: 'All Vehicles' },
  { key: 'sedan', label: 'Sedan Cars' },
  { key: 'suv', label: 'SUV Cars' },
  { key: 'muv', label: 'MUV Cars' },
  { key: 'van', label: 'Passenger Vans' },
  { key: 'group', label: 'Group Travel' },
] as const;

export function VehiclesPage() {
  const { openBookingModal } = useNavigation();
  const [activeFilter, setActiveFilter] = useState<(typeof VEHICLE_FILTERS)[number]['key']>('all');

  const filteredVehicles =
    activeFilter === 'all'
      ? AVAILABLE_VEHICLES
      : AVAILABLE_VEHICLES.filter((v) => v.category === activeFilter);

  return (
    <main className="flex-1">
      {/* Prominent Notice Banner */}
      <section className="bg-primary-container text-on-primary">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-3.5 flex items-center justify-center gap-3 text-center">
          <span className="material-symbols-outlined text-secondary-container shrink-0">info</span>
          <p className="font-label-lg text-label-lg text-on-primary">
            Vehicle availability is subject to confirmation. Vehicles are arranged through associated vehicle providers.
          </p>
        </div>
      </section>

      {/* Page Header & Category Filter Bar */}
      <section className="bg-surface-container-lowest border-b border-outline-variant/40">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 md:py-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-low text-primary-container font-label-md text-label-md mb-3">
                <span className="material-symbols-outlined text-secondary text-base">verified</span>
                Bhopal &amp; Madhya Pradesh Fleet
              </span>
              <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight">Available Vehicles</h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant mt-2 max-w-2xl">
                Well-maintained sedans, SUVs, MUVs, passenger vans, and tempo travellers for outstation trips, airport
                transfers, and corporate travel.
              </p>
            </div>
            <div className="flex items-center gap-3 bg-surface-container-low px-4 py-3 rounded-xl border border-outline-variant/50 shrink-0">
              <span className="material-symbols-outlined text-primary-container">support_agent</span>
              <div>
                <p className="font-label-sm text-label-sm text-on-surface-variant">24/7 Booking Desk</p>
                <p className="font-label-lg text-label-lg text-primary">Bhopal, Madhya Pradesh</p>
              </div>
            </div>
          </div>

          {/* Category Filter Tabs */}
          <div aria-label="Vehicle Categories" className="mt-8 flex flex-wrap items-center gap-2.5" role="tablist">
            {VEHICLE_FILTERS.map((tab) => {
              const active = activeFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  aria-selected={active}
                  className={
                    active
                      ? 'px-5 py-2.5 rounded-full font-label-lg text-label-lg bg-primary-container text-on-primary transition-all duration-200 active:scale-95 cursor-pointer'
                      : 'px-5 py-2.5 rounded-full font-label-lg text-label-lg bg-surface-container-low text-on-surface-variant hover:bg-surface-container hover:text-primary transition-all duration-200 active:scale-95 cursor-pointer'
                  }
                  onClick={() => setActiveFilter(tab.key)}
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

      {/* Vehicle Grid */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-10 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVehicles.map((vehicle) => (
            <article
              key={vehicle.id}
              className="bg-surface-container-lowest rounded-xl border border-outline-variant/60 overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col"
            >
              <div className="relative aspect-video w-full bg-surface-container-low overflow-hidden">
                <img
                  alt={vehicle.alt}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  src={vehicle.image}
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-primary-container/90 text-on-primary font-label-md text-label-md backdrop-blur-sm">
                  {vehicle.categoryLabel}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-start justify-between gap-2">
                  <h2 className="font-title-md text-title-md text-primary">{vehicle.name}</h2>
                  <span className="px-2.5 py-1 rounded-full bg-surface-container-low text-primary-container font-label-sm text-label-sm shrink-0">
                    {vehicle.acBadge}
                  </span>
                </div>

                {/* Specs Chips */}
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container-low text-on-surface font-label-md text-label-md">
                    <span className="material-symbols-outlined text-primary-container text-base">
                      airline_seat_recline_normal
                    </span>
                    {vehicle.seats}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container-low text-on-surface font-label-md text-label-md">
                    <span className="material-symbols-outlined text-primary-container text-base">luggage</span>
                    {vehicle.luggage}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container-low text-on-surface font-label-md text-label-md">
                    <span className="material-symbols-outlined text-primary-container text-base">ac_unit</span>
                    {vehicle.acLabel}
                  </span>
                </div>

                {/* Minimum Distance */}
                <div className="mt-5 pt-4 border-t border-outline-variant/50 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-label-sm text-label-sm text-on-surface-variant">Min. Distance</p>
                    <p className="font-title-md text-title-md text-on-surface mt-0.5">{vehicle.minDistance}</p>
                  </div>
                </div>

                <button
                  className="mt-6 w-full bg-secondary-container text-primary font-label-lg text-label-lg py-3 px-4 rounded-lg hover:bg-secondary-fixed-dim transition-colors duration-200 active:scale-95 cursor-pointer"
                  onClick={() => openBookingModal(`${vehicle.name} (${vehicle.categoryLabel})`, 'vehicle')}
                  type="button"
                >
                  Book This Vehicle
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
