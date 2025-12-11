import { useState } from 'react';
import { Settings, User, LogOut, Search, TrendingUp } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

interface TicketsForOfficePageProps {
  office: string;
  onLogout: () => void;
  onNavigateHome: () => void;
  onNavigateToTicketsAssigned?: () => void;
  onViewTicket?: (ticketId: string) => void;
}

interface Ticket {
  id: string;
  serviceCode: string;
  title: string;
  status: 'New' | 'Opened' | 'In Progress' | 'Waiting For' | 'On Hold' | 'Resolved' | 'Closed';
  assignees: string[];
  createdBy: string;
  createdDate: string;
  lastUpdated: string;
  updates: number;
}

export function TicketsForOfficePage({ 
  office, 
  onLogout, 
  onNavigateHome,
  onNavigateToTicketsAssigned,
  onViewTicket
}: TicketsForOfficePageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('latest');

  const tickets: Ticket[] = [
    {
      id: '6210',
      serviceCode: 'CPNI',
      title: 'Computer, peripherals, and network maintenance and problems troubleshooting',
      status: 'In Progress',
      assignees: ['assignee1', 'assignee2'],
      createdBy: 'user1',
      createdDate: '2025-10-29 11:32:21 (3 days ago)',
      lastUpdated: '2025-10-28 14:22:08 (37 minutes ago)',
      updates: 2
    },
    {
      id: '6212',
      serviceCode: 'Accounting',
      title: 'Technical support to users of software and information systems',
      status: 'Resolved',
      assignees: ['assignee3'],
      createdBy: 'user2',
      createdDate: '2025-10-30 15:13:48 (2 days ago)',
      lastUpdated: '2025-10-28 13:28:50 (1 hour ago)',
      updates: 3
    },
    {
      id: '6220',
      serviceCode: 'OAO',
      title: 'Computer, peripherals, and network maintenance and problems troubleshooting',
      status: 'Resolved',
      assignees: ['assignee4'],
      createdBy: 'user3',
      createdDate: '2025-10-28 10:27:58 (4 hours ago)',
      lastUpdated: '2025-10-28 11:40:09 (3 hours ago)',
      updates: 2
    },
    {
      id: '6180',
      serviceCode: 'NHI-MRD',
      title: 'Creation of UPM email accounts (@post.upm.edu.ph) for UPM offices, faculty members and staff and institutes involved in REDCap projects',
      status: 'Resolved',
      assignees: ['assignee5'],
      createdBy: 'user4',
      createdDate: '2025-10-21 11:32:21',
      lastUpdated: '2025-10-21 14:22:08',
      updates: 1
    },
  ];

  const stats = {
    total: 4168,
    new: 3,
    opened: 0,
    inProgress: 7,
    waitingFor: 9,
    onHold: 1,
    resolved: 1619,
    closed: 2467
  };

  const officeStats = [
    { name: 'CPNI', count: 1505 },
    { name: 'Accounting', count: 44 },
    { name: 'OAO', count: 28 },
    { name: 'Non-MRD', count: 15 },
    { name: 'BUGB', count: 68 },
    { name: 'CAS-ICB', count: 18 },
    { name: 'CAS-DB', count: 29 }
  ];

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'New':
        return 'bg-yellow-500 hover:bg-yellow-600';
      case 'Opened':
        return 'bg-orange-500 hover:bg-orange-600';
      case 'In Progress':
        return 'bg-blue-500 hover:bg-blue-600';
      case 'Waiting For':
        return 'bg-purple-500 hover:bg-purple-600';
      case 'On Hold':
        return 'bg-gray-500 hover:bg-gray-600';
      case 'Resolved':
        return 'bg-green-500 hover:bg-green-600';
      case 'Closed':
        return 'bg-black hover:bg-gray-800';
      default:
        return 'bg-gray-500 hover:bg-gray-600';
    }
  };

  return (
    <div className="min-h-screen relative"
         style={{ 
           backgroundImage: `url(https://images.unsplash.com/photo-1431540015161-0bf868a2d407?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG1lZXRpbmclMjByb29tfGVufDF8fHx8MTc2NTE1NzA3OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral)`,
           backgroundSize: 'cover',
           backgroundPosition: 'center',
           backgroundAttachment: 'fixed'
         }}>
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900/90 via-gray-800/85 to-gray-900/90"></div>

      {/* Content Wrapper */}
      <div className="relative z-10">
        {/* Header */}
        <div className="bg-[#8B1A1A] text-white py-3 px-6 flex items-center justify-between shadow-xl">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Settings className="w-5 h-5" />
              <span>TUGON</span>
            </div>
            <nav className="flex gap-4 text-sm">
              <button onClick={onNavigateHome} className="hover:underline">About</button>
              <button className="hover:underline">Admin</button>
              <button className="hover:underline">Tickets for IMS</button>
              <button onClick={onNavigateToTicketsAssigned} className="hover:underline">Tickets Assigned to Me</button>
              <button className="hover:underline">My Tickets</button>
            </nav>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <button className="hover:underline flex items-center gap-1">
              <User className="w-4 h-4" />
              rstan [System Admin - IMSE]
            </button>
            <button onClick={onLogout} className="hover:underline flex items-center gap-1">
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="container mx-auto px-6 py-8">
          {/* Page Title */}
          <div className="bg-white/95 backdrop-blur-md rounded-lg shadow-xl p-6 mb-6">
            <h1 className="text-2xl">Tickets for {office}</h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Left Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              {/* Total Tickets Card */}
              <div className="bg-white/95 backdrop-blur-md rounded-lg shadow-xl p-6">
                <div className="bg-blue-500 text-white rounded-lg p-4 text-center mb-4">
                  <div className="text-sm mb-1">Total Number of Tickets</div>
                  <div className="text-3xl">{stats.total}</div>
                </div>

                {/* Bar Chart */}
                <div className="space-y-2">
                  <div className="text-xs text-gray-600 mb-3 flex items-center gap-1">
                    <TrendingUp className="w-3 h-3" />
                    Number of Tickets
                  </div>
                  <div className="space-y-2">
                    {['1600', '1400', '1200', '1000', '800', '600', '400', '200', '0'].map((val, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <span className="text-xs text-gray-500 w-8 text-right">{val}</span>
                        {idx === 3 && (
                          <div className="h-8 bg-orange-500 rounded" style={{ width: '120px' }}></div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Offices Requesting */}
              <div className="bg-white/95 backdrop-blur-md rounded-lg shadow-xl p-6">
                <h3 className="text-sm mb-4">Offices Requesting for Service (Open Tickets)</h3>
                <div className="space-y-2">
                  {officeStats.map((office) => (
                    <div key={office.name} className="flex justify-between items-center text-sm py-1 border-b border-gray-100 last:border-0">
                      <span className="text-gray-700">{office.name}</span>
                      <span className="text-gray-900">{office.count}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Main Content Area */}
            <div className="lg:col-span-3">
              <div className="bg-white/95 backdrop-blur-md rounded-lg shadow-xl p-6">
                {/* Header with Search */}
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl">All Tickets</h2>
                  <div className="flex items-center gap-2">
                    <Input
                      type="text"
                      placeholder="Search tickets"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-64"
                    />
                    <Button className="bg-[#8B1A1A] hover:bg-[#6B1414]">
                      <Search className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                {/* Status Badges */}
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge className="bg-yellow-500 hover:bg-yellow-600 text-white">
                    {stats.new} New
                  </Badge>
                  <Badge className="bg-orange-500 hover:bg-orange-600 text-white">
                    {stats.opened} Opened
                  </Badge>
                  <Badge className="bg-blue-500 hover:bg-blue-600 text-white">
                    {stats.inProgress} In Progress
                  </Badge>
                  <Badge className="bg-purple-500 hover:bg-purple-600 text-white">
                    {stats.waitingFor} Waiting For
                  </Badge>
                  <Badge className="bg-gray-500 hover:bg-gray-600 text-white">
                    {stats.onHold} On Hold
                  </Badge>
                  <Badge className="bg-green-500 hover:bg-green-600 text-white">
                    {stats.resolved} Resolved
                  </Badge>
                  <Badge className="bg-black hover:bg-gray-800 text-white">
                    {stats.closed} Closed
                  </Badge>
                </div>

                {/* Sort By */}
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-sm text-gray-600">Sort:</span>
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-40">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="latest">Latest Action</SelectItem>
                      <SelectItem value="oldest">Oldest First</SelectItem>
                      <SelectItem value="status">By Status</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Tickets List */}
                <div className="space-y-4">
                  {tickets.map((ticket) => (
                    <div 
                      key={ticket.id}
                      className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
                      onClick={() => onViewTicket?.(ticket.id)}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-sm">{ticket.serviceCode}</span>
                            <span className="text-sm text-gray-400">-</span>
                            <span className="text-sm">{ticket.title}</span>
                            <Badge className={getStatusBadgeColor(ticket.status)}>
                              {ticket.status}
                            </Badge>
                          </div>
                          <div className="text-xs text-gray-600 space-y-1">
                            <div>Assignees: {ticket.assignees.join(', ')}</div>
                            <div>Created by {ticket.createdBy} on {ticket.createdDate}</div>
                            <div className="flex items-center gap-4">
                              <span>Last updated {ticket.lastUpdated}</span>
                              <button className="text-blue-600 hover:underline">
                                {ticket.updates} updates
                              </button>
                            </div>
                          </div>
                        </div>
                        <div className="text-sm text-gray-500">#{ticket.id}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-6 text-center text-white text-sm bg-black/40 backdrop-blur-md py-3 rounded-lg shadow-lg">
            © 2025 Copyright Information Management Service, University of the Philippines Manila
          </div>
        </div>
      </div>
    </div>
  );
}
