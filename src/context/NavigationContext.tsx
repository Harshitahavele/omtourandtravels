import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

export type AppRoute =
  | { name: 'home' }
  | { name: 'about' }
  | { name: 'vehicles' }
  | { name: 'destinations' }
  | { name: 'destination-detail'; slug: string }
  | { name: 'services' }
  | { name: 'contact' };

interface BookingModalState {
  isOpen: boolean;
  subject: string;
  mode: 'vehicle' | 'destination' | 'service' | 'general';
}

interface NavigationContextValue {
  route: AppRoute;
  navigate: (path: string) => void;
  bookingModal: BookingModalState;
  openBookingModal: (subject: string, mode?: BookingModalState['mode']) => void;
  closeBookingModal: () => void;
  toastMessage: string | null;
  showToast: (message: string) => void;
}

const NavigationContext = createContext<NavigationContextValue | null>(null);

function parsePath(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/' || clean === '/home') return { name: 'home' };
  if (clean === '/about') return { name: 'about' };
  if (clean === '/vehicles') return { name: 'vehicles' };
  if (clean === '/destinations') return { name: 'destinations' };
  if (clean.startsWith('/destinations/')) {
    const slug = clean.slice('/destinations/'.length);
    return { name: 'destination-detail', slug: slug || 'ujjain' };
  }
  if (clean === '/services') return { name: 'services' };
  if (clean === '/contact') return { name: 'contact' };
  return { name: 'home' };
}

export function NavigationProvider({ children }: { children: React.ReactNode }) {
  const [route, setRoute] = useState<AppRoute>(() => parsePath(window.location.pathname));
  const [bookingModal, setBookingModal] = useState<BookingModalState>({
    isOpen: false,
    subject: '',
    mode: 'general',
  });
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(parsePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((path: string) => {
    const [pathname, hash] = path.split('#');
    const targetPath = pathname || '/';
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', path);
      setRoute(parsePath(targetPath));
    }
    if (hash) {
      setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const openBookingModal = useCallback(
    (subject: string, mode: BookingModalState['mode'] = 'general') => {
      setBookingModal({ isOpen: true, subject, mode });
    },
    [],
  );

  const closeBookingModal = useCallback(() => {
    setBookingModal((prev) => ({ ...prev, isOpen: false }));
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 3200);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  return (
    <NavigationContext.Provider
      value={{
        route,
        navigate,
        bookingModal,
        openBookingModal,
        closeBookingModal,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation() {
  const ctx = useContext(NavigationContext);
  if (!ctx) {
    throw new Error('useNavigation must be used inside NavigationProvider');
  }
  return ctx;
}
