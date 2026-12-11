import { PlatformProvider, usePlatform } from './context/PlatformContext';
import { AboutPage } from './pages/AboutPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { CitizenDashboardPage } from './pages/CitizenDashboardPage';
import { ComplaintsPage } from './pages/ComplaintsPage';
import { EmergencyRequestPage } from './pages/EmergencyRequestPage';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { PoliceDashboardPage } from './pages/PoliceDashboardPage';
import { PrivacySecurityPage } from './pages/PrivacySecurityPage';
import { RequestTrackingPage } from './pages/RequestTrackingPage';
import { ServicesPage } from './pages/ServicesPage';
import { TransparencyPage } from './pages/TransparencyPage';

function AppRouter() {
  const { route } = usePlatform();

  switch (route) {
    case '/':
      return <LandingPage />;
    case '/login':
      return <LoginPage />;
    case '/citizen':
      return <CitizenDashboardPage />;
    case '/emergency-request':
      return <EmergencyRequestPage />;
    case '/track':
      return <RequestTrackingPage />;
    case '/complaints':
      return <ComplaintsPage />;
    case '/services':
      return <ServicesPage />;
    case '/police':
      return <PoliceDashboardPage />;
    case '/admin':
      return <AdminDashboardPage />;
    case '/transparency':
      return <TransparencyPage />;
    case '/about':
      return <AboutPage />;
    case '/privacy-security':
      return <PrivacySecurityPage />;
    default:
      return <LandingPage />;
  }
}

export default function App() {
  return (
    <PlatformProvider>
      <AppRouter />
    </PlatformProvider>
  );
}
