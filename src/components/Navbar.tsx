import { useState } from 'react';
import { useNavigation } from '../context/NavigationContext';

const NAV_LINKS = [
  { label: 'Home', path: '/', match: ['home'] },
  { label: 'About Us', path: '/about', match: ['about'] },
  { label: 'Available Vehicles', path: '/vehicles', match: ['vehicles'] },
  { label: 'Destinations', path: '/destinations', match: ['destinations', 'destination-detail'] },
  { label: 'Services', path: '/services', match: ['services'] },
  { label: 'Contact Us', path: '/contact', match: ['contact'] },
];

export function Navbar() {
  const { route, navigate, openBookingModal } = useNavigation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (path: string) => {
    setMobileOpen(false);
    navigate(path);
  };

  const handleBookNow = () => {
    setMobileOpen(false);
    if (route.name === 'home') {
      const el = document.getElementById('booking-form');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    if (route.name === 'destination-detail') {
      const el = document.getElementById('booking-form');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    if (route.name === 'contact') {
      const el = document.getElementById('enquiry-form');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    openBookingModal('Bhopal Cab Arrangement Enquiry', 'general');
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-surface-container-lowest shadow-sm border-b border-outline-variant/40">
      <div className="flex justify-between items-center max-w-7xl mx-auto px-4 md:px-8 h-16 md:h-20">
        <a
          className="flex items-center gap-2.5 group shrink-0 cursor-pointer"
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('/');
          }}
        >
          <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center text-secondary-container shadow-sm">
            <span className="material-symbols-outlined material-symbols-filled text-xl">directions_car</span>
          </div>
          <span className="font-headline-sm text-headline-sm font-bold text-primary tracking-tight">
            OM TOUR AND TRAVELS
          </span>
        </a>

        <nav aria-label="Primary Navigation" className="hidden xl:flex items-center gap-5">
          {NAV_LINKS.map((item) => {
            const isActive = item.match.includes(route.name);
            return (
              <a
                key={item.path}
                aria-current={isActive ? 'page' : undefined}
                className={
                  isActive
                    ? 'text-primary font-bold border-b-2 border-secondary-container pb-1 font-label-lg text-label-lg whitespace-nowrap transition-colors duration-200'
                    : 'text-on-surface-variant font-label-lg text-label-lg hover:text-primary whitespace-nowrap transition-colors duration-200'
                }
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.path);
                }}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-secondary-container text-primary font-label-lg text-label-lg font-bold shadow-sm hover:bg-secondary-fixed-dim active:scale-95 transition-all duration-150 cursor-pointer"
            onClick={handleBookNow}
            type="button"
          >
            BOOK NOW
          </button>
          <button
            aria-expanded={mobileOpen}
            aria-label="Toggle Menu"
            className="xl:hidden p-2 rounded-lg text-primary hover:bg-surface-container-low transition-colors"
            onClick={() => setMobileOpen((prev) => !prev)}
            type="button"
          >
            <span className="material-symbols-outlined">{mobileOpen ? 'close' : 'menu'}</span>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="xl:hidden bg-surface-container-lowest px-4 pb-6 pt-2 shadow-md border-t border-outline-variant/40">
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-2">
            {NAV_LINKS.map((item) => {
              const isActive = item.match.includes(route.name);
              return (
                <a
                  key={item.path}
                  aria-current={isActive ? 'page' : undefined}
                  className={
                    isActive
                      ? 'text-primary font-bold font-label-lg text-label-lg py-2 border-l-4 border-secondary-container pl-3 bg-primary-fixed/30 rounded-r-lg'
                      : 'text-on-surface-variant font-label-lg text-label-lg py-2 pl-3 hover:text-primary hover:bg-surface-container-low rounded-lg transition-colors'
                  }
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.path);
                  }}
                >
                  {item.label}
                </a>
              );
            })}
            <button
              className="mt-2 inline-flex items-center justify-center px-5 py-3 rounded-lg bg-secondary-container text-primary font-label-lg text-label-lg font-bold"
              onClick={handleBookNow}
              type="button"
            >
              BOOK NOW
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
