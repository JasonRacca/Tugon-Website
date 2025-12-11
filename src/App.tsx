import { useState } from 'react';
import { LoginPage } from './components/LoginPage';
import { HomePage } from './components/HomePage';
import { ServicesPage } from './components/ServicesPage';
import { ServiceDetailsPage } from './components/ServiceDetailsPage';
import { ServiceRequestPage } from './components/ServiceRequestPage';
import { TicketsAssignedPage } from './components/TicketsAssignedPage';
import { TicketViewPage } from './components/TicketViewPage';
import { TicketsForOfficePage } from './components/TicketsForOfficePage';
import { UpdateAssigneesDialog } from './components/UpdateAssigneesDialog';
import { UserProfilePage } from './components/UserProfilePage';
import { UserEditProfilePage } from './components/UserEditProfilePage';
import { Toaster } from './components/ui/sonner';

export type Page = 'login' | 'home' | 'services' | 'serviceDetails' | 'serviceRequest' | 'ticketsAssigned' | 'ticketView' | 'ticketsForOffice' | 'userProfile' | 'userEditProfile';

export interface Office {
  id: string;
  name: string;
  fullName: string;
}

export interface Service {
  id: string;
  ticketNumber: string;
  title: string;
  officeId: string;
}

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('login');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [selectedOffice, setSelectedOffice] = useState<Office | null>(null);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(null);
  const [isUpdateAssigneesOpen, setIsUpdateAssigneesOpen] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
    setCurrentPage('home');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentPage('login');
    setSelectedOffice(null);
    setSelectedService(null);
    setSelectedTicketId(null);
  };

  const handleNavigateHome = () => {
    setCurrentPage('home');
    setSelectedOffice(null);
    setSelectedService(null);
    setSelectedTicketId(null);
  };

  const handleViewServices = (office: Office) => {
    setSelectedOffice(office);
    setCurrentPage('services');
  };

  const handleViewServiceDetails = (service: Service) => {
    setSelectedService(service);
    setCurrentPage('serviceDetails');
  };

  const handleRequestService = (service: Service) => {
    setSelectedService(service);
    setCurrentPage('serviceRequest');
  };

  const handleNavigateToTickets = () => {
    setCurrentPage('ticketsAssigned');
  };

  const handleNavigateToTicketsForOffice = () => {
    setCurrentPage('ticketsForOffice');
  };

  const handleViewTicket = (ticketId: string) => {
    setSelectedTicketId(ticketId);
    setCurrentPage('ticketView');
  };

  const handleNavigateToUserProfile = () => {
    setCurrentPage('userProfile');
  };

  const handleBackToServices = () => {
    if (selectedOffice) {
      setCurrentPage('services');
    } else {
      setCurrentPage('home');
    }
  };

  return (
    <>
      <div className="min-h-screen bg-gray-100">
        {currentPage === 'login' && (
          <LoginPage onLogin={handleLogin} />
        )}
        {currentPage === 'home' && isLoggedIn && (
          <HomePage 
            onLogout={handleLogout}
            onViewServices={handleViewServices}
            onNavigateToTickets={handleNavigateToTickets}
            onNavigateToTicketsForOffice={handleNavigateToTicketsForOffice}
            onNavigateToUserProfile={handleNavigateToUserProfile}
          />
        )}
        {currentPage === 'services' && isLoggedIn && selectedOffice && (
          <ServicesPage
            office={selectedOffice}
            onLogout={handleLogout}
            onNavigateHome={handleNavigateHome}
            onViewServiceDetails={handleViewServiceDetails}
          />
        )}
        {currentPage === 'serviceDetails' && isLoggedIn && selectedService && (
          <ServiceDetailsPage
            service={selectedService}
            onLogout={handleLogout}
            onNavigateHome={handleNavigateHome}
            onRequestService={handleRequestService}
            onBack={handleBackToServices}
          />
        )}
        {currentPage === 'serviceRequest' && isLoggedIn && selectedService && (
          <ServiceRequestPage
            service={selectedService}
            onLogout={handleLogout}
            onNavigateHome={handleNavigateHome}
            onBack={() => setCurrentPage('serviceDetails')}
            onNavigateToTickets={handleNavigateToTickets}
          />
        )}
        {currentPage === 'ticketsAssigned' && isLoggedIn && (
          <TicketsAssignedPage
            onLogout={handleLogout}
            onNavigateHome={handleNavigateHome}
          />
        )}
        {currentPage === 'ticketView' && isLoggedIn && selectedTicketId && (
          <TicketViewPage
            ticketId={selectedTicketId}
            onLogout={handleLogout}
            onNavigateHome={handleNavigateHome}
            onNavigateToTicketsForOffice={handleNavigateToTicketsForOffice}
            onNavigateToTicketsAssigned={handleNavigateToTickets}
            onOpenUpdateAssignees={() => setIsUpdateAssigneesOpen(true)}
          />
        )}
        {currentPage === 'ticketsForOffice' && isLoggedIn && (
          <TicketsForOfficePage
            office="IMS"
            onLogout={handleLogout}
            onNavigateHome={handleNavigateHome}
            onNavigateToTicketsAssigned={handleNavigateToTickets}
            onViewTicket={handleViewTicket}
          />
        )}
        {currentPage === 'userProfile' && isLoggedIn && (
          <UserProfilePage
            onLogout={handleLogout}
            onNavigateHome={handleNavigateHome}
            onEditProfile={() => setCurrentPage('userEditProfile')}
          />
        )}
        {currentPage === 'userEditProfile' && isLoggedIn && (
          <UserEditProfilePage
            onLogout={handleLogout}
            onNavigateHome={handleNavigateHome}
            onSave={() => setCurrentPage('userProfile')}
          />
        )}
      </div>
      <Toaster />
      <UpdateAssigneesDialog
        open={isUpdateAssigneesOpen}
        onOpenChange={setIsUpdateAssigneesOpen}
        ticketId={selectedTicketId || ''}
      />
    </>
  );
}

export default App;