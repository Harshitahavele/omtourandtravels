import { NavigationProvider, useNavigation } from './context/NavigationContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Toast } from './components/Toast';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { VehiclesPage } from './pages/VehiclesPage';
import { DestinationsPage } from './pages/DestinationsPage';
import { DestinationDetailsPage } from './pages/DestinationDetailsPage';
import { ServicesPage } from './pages/ServicesPage';
import { ContactPage } from './pages/ContactPage';

function AppShell() {
  const { route } = useNavigation();

  const renderPage = () => {
    switch (route.name) {
      case 'home':
        return <HomePage />;
      case 'about':
        return <AboutPage />;
      case 'vehicles':
        return <VehiclesPage />;
      case 'destinations':
        return <DestinationsPage />;
      case 'destination-detail':
        return <DestinationDetailsPage slug={route.slug} />;
      case 'services':
        return <ServicesPage />;
      case 'contact':
        return <ContactPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-background">
      <Navbar />
      <div className="flex-1 flex flex-col">{renderPage()}</div>
      <Footer />
      <FloatingWhatsApp />
      <BookingModal />
      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <NavigationProvider>
      <AppShell />
    </NavigationProvider>
  );
}
