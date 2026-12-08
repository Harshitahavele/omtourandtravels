import { useNavigation } from '../context/NavigationContext';
import { BUSINESS_EMAIL, OFFICE_ADDRESS, PHONE_DISPLAY } from '../data/travelData';

export function Footer() {
  const { route, navigate } = useNavigation();

  const linkClass = (active: boolean) =>
    active
      ? 'font-label-md text-label-md text-secondary-container font-semibold'
      : 'font-label-md text-label-md text-on-primary-container hover:text-secondary-container transition-colors duration-200';

  return (
    <footer className="w-full bg-primary text-on-primary border-t border-primary-container">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-1 space-y-4">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-lg bg-secondary-container text-primary flex items-center justify-center">
              <span className="material-symbols-outlined material-symbols-filled text-lg">directions_car</span>
            </span>
            <span className="font-headline-sm text-headline-sm font-bold text-on-primary">
              OM TOUR AND TRAVELS
            </span>
          </div>
          <p className="font-body-md text-body-md text-on-primary-container">
            Your Journey, Our Responsibility. Dependable cab and travel arrangements from Bhopal, Madhya Pradesh.
          </p>
        </div>

        <div>
          <h4 className="font-title-md text-title-md text-on-primary mb-4">Quick Links</h4>
          <ul className="space-y-2.5">
            <li>
              <a
                className={linkClass(route.name === 'home')}
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/');
                }}
              >
                Home
              </a>
            </li>
            <li>
              <a
                className={linkClass(route.name === 'about')}
                href="/about"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/about');
                }}
              >
                About Us
              </a>
            </li>
            <li>
              <a
                className={linkClass(route.name === 'vehicles')}
                href="/vehicles"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/vehicles');
                }}
              >
                Available Vehicles
              </a>
            </li>
            <li>
              <a
                className={linkClass(route.name === 'destinations' || route.name === 'destination-detail')}
                href="/destinations"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/destinations');
                }}
              >
                Destinations
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-title-md text-title-md text-on-primary mb-4">Travel Info</h4>
          <ul className="space-y-2.5">
            <li>
              <a
                className={linkClass(route.name === 'services')}
                href="/services"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/services');
                }}
              >
                Services
              </a>
            </li>
            <li>
              <a
                className={linkClass(route.name === 'contact')}
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/contact');
                }}
              >
                Contact Us
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-title-md text-title-md text-on-primary mb-4">Contact Bhopal Desk</h4>
          <ul className="space-y-3 font-body-md text-body-md text-on-primary-container">
            <li className="flex items-start gap-2">
              <span className="material-symbols-outlined text-secondary-container text-lg mt-0.5">location_on</span>
              <span>{OFFICE_ADDRESS}</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary-container text-lg">call</span>
              <span>{PHONE_DISPLAY}</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary-container text-lg">mail</span>
              <span>{BUSINESS_EMAIL}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-primary-container/60">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 text-center md:text-left font-body-sm text-body-sm text-on-primary-container flex flex-col sm:flex-row justify-between items-center gap-2">
          <p>© 2025 OM TOUR AND TRAVELS, Bhopal, Madhya Pradesh. All rights reserved.</p>
          <p>24/7 Outstation &amp; Local Cab Arrangement</p>
        </div>
      </div>
    </footer>
  );
}
