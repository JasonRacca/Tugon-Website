import { useState } from 'react';
import { Search, Settings, User, LogOut } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import type { Office } from '../App';

interface HomePageProps {
  onLogout: () => void;
  onViewServices: (office: Office) => void;
  onNavigateToTickets?: () => void;
  onNavigateToTicketsForOffice?: () => void;
  onNavigateToUserProfile?: () => void;
}

const offices: Office[] = [
  { id: 'ictad', name: 'ICTAD', fullName: 'Information and Communications Technology Advancement Division' },
  { id: 'hrdo', name: 'HRDO', fullName: 'Human Resource Development Office' },
  { id: 'ims', name: 'IMS', fullName: 'Information Management Service' },
];

export function HomePage({ onLogout, onViewServices, onNavigateToTickets, onNavigateToTicketsForOffice, onNavigateToUserProfile }: HomePageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [ticketNumber, setTicketNumber] = useState('');

  return (
    <div className="min-h-screen relative"
         style={{ 
           backgroundImage: `url(https://images.unsplash.com/photo-1630283017802-785b7aff9aac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzYzMzk2MjI0fDA&ixlib=rb-4.1.0&q=80&w=1080)`,
           backgroundSize: 'cover',
           backgroundPosition: 'center',
           backgroundAttachment: 'fixed'
         }}>
      {/* Light Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/85 via-white/75 to-white/85"></div>

      {/* Content Wrapper */}
      <div className="relative z-10">
        {/* Header */}
        <div className="bg-[#8B1A1A] text-white py-3 px-6 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <Settings className="w-5 h-5" />
            <span>TUGON</span>
          </div>
          <nav className="flex gap-4 text-sm">
            <a href="#" className="hover:underline">About</a>
            <a href="#" className="hover:underline">Admin</a>
            <button onClick={onNavigateToTicketsForOffice} className="hover:underline">Tickets for IMS</button>
            <button onClick={onNavigateToTickets} className="hover:underline">Tickets Assigned to Me</button>
            <a href="#" className="hover:underline">My Tickets</a>
          </nav>
        </div>
        <div className="flex items-center gap-4 text-sm">
          <button onClick={onNavigateToUserProfile} className="hover:underline flex items-center gap-1">
            <User className="w-4 h-4" />
            System Admin - IMSE
          </button>
          <button onClick={onLogout} className="hover:underline flex items-center gap-1">
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </div>

        {/* Main Content */}
        <div className="container mx-auto px-6 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Search Section */}
            <div className="lg:col-span-2">
              <div className="bg-white/90 backdrop-blur-sm rounded-lg shadow-lg p-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search the service you need or type the office name to list its services"
                  className="pl-10 w-full"
                />
              </div>
            </div>
          </div>

            {/* Ticket Tracker */}
            <div className="lg:col-span-1">
              <div className="bg-white/90 backdrop-blur-sm rounded-lg shadow-lg p-4">
              <div className="flex gap-2">
                <Input
                  type="text"
                  value={ticketNumber}
                  onChange={(e) => setTicketNumber(e.target.value)}
                  placeholder="Enter the Ticket Number you wish to track"
                  className="flex-1"
                />
                <Button className="bg-[#8B1A1A] hover:bg-[#6B1414]">
                  <Search className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>

          {/* List Services By Office */}
          <div className="mt-6 bg-white/90 backdrop-blur-sm rounded-lg shadow-lg p-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-1 h-6 bg-[#8B1A1A]"></div>
              <h2 className="text-lg">List Services By Office</h2>
            </div>
            <div className="space-y-2">
              {offices.map((office) => (
                <button
                  key={office.id}
                  onClick={() => onViewServices(office)}
                  className="block w-full text-left px-4 py-3 bg-gradient-to-r from-gray-50 to-white hover:from-[#8B1A1A]/10 hover:to-[#8B1A1A]/5 border-l-4 border-transparent hover:border-[#8B1A1A] rounded shadow-sm hover:shadow-md transition-all"
                >
                  <span className="text-[#8B1A1A]">{office.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="mt-8 text-center text-gray-800 text-sm bg-white/60 backdrop-blur-sm py-3 rounded shadow">
            Developed & Maintained: Information Management Service, University of the Philippines Manila
          </div>
        </div>
      </div>
    </div>
  );
}