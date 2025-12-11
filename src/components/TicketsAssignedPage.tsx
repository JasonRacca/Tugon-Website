import { Settings, User, LogOut, Home, RefreshCw } from 'lucide-react';
import { Badge } from './ui/badge';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface TicketsAssignedPageProps {
  onLogout: () => void;
  onNavigateHome: () => void;
}

interface Ticket {
  id: string;
  ticketNumber: string;
  service: string;
  status: 'Waiting For' | 'Resolved' | 'Pending' | 'Closed';
  assignedTo: string;
  createdBy: string;
  createdDate: string;
  lastUpdated: string;
  updates: number;
}

const mockTickets: Ticket[] = [
  {
    id: '1',
    ticketNumber: 'CAS-003',
    service: 'Technical Support for Users of iSKOLAR',
    status: 'Pending',
    assignedTo: 'rztan',
    createdBy: 'Roland Anthony Z. Tan',
    createdDate: '2025-10-22 08:50:13 (6 days ago)',
    lastUpdated: 'rztan on 2025-10-28 04:40 (8 hours ago)',
    updates: 2
  },
  {
    id: '2',
    ticketNumber: 'CAS-08',
    service: 'Technical Support for Users of iSKOLAR',
    status: 'Pending',
    assignedTo: 'rztan',
    createdBy: 'Roland Anthony Z. Tan',
    createdDate: '2025-08-20 11:43:8 (2 months ago)',
    lastUpdated: 'rztan on 2025-10-28 09:30:17 (8 hours ago)',
    updates: 2
  },
  {
    id: '3',
    ticketNumber: 'CM-IMU',
    service: 'Technical Support for Users of iSKOLAR',
    status: 'Pending',
    assignedTo: 'rztan',
    createdBy: 'Roland Anthony Z. Tan',
    createdDate: '2025-08-13 12:03 (2 months ago)',
    lastUpdated: 'rztan on 2025-10-28 09:28:40 (8 hours ago)',
    updates: 2
  },
  {
    id: '4',
    ticketNumber: 'CM',
    service: 'Technical Support for Users of iSKOLAR',
    status: 'Pending',
    assignedTo: 'rztan',
    createdBy: 'Roland Anthony Z. Tan',
    createdDate: '2025-08-18 08:20:23 (2 months ago)',
    lastUpdated: 'rztan on 2025-10-28 09:30:17 (8 hours ago)',
    updates: 2
  }
];

const chartData = [
  { office: 'CAS-003', count: 56 },
  { office: 'CAS-008', count: 93 },
  { office: 'CM-IMU', count: 73 },
  { office: 'CM', count: 45 },
  { office: 'CM-MSU', count: 62 },
  { office: 'CM-RSD', count: 38 }
];

const statusCounts = {
  waiting: 3,
  resolved: 471,
  closed: 44
};

export function TicketsAssignedPage({ onLogout, onNavigateHome }: TicketsAssignedPageProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Waiting For':
        return 'bg-orange-500';
      case 'Resolved':
        return 'bg-green-500';
      case 'Pending':
        return 'bg-green-500';
      case 'Closed':
        return 'bg-gray-500';
      default:
        return 'bg-blue-500';
    }
  };

  return (
    <div className="min-h-screen relative"
         style={{ 
           backgroundImage: `url(https://images.unsplash.com/photo-1748609160056-7b95f30041f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwZGFzaGJvYXJkJTIwYW5hbHl0aWNzfGVufDF8fHx8MTc2MzM3MDQ5Mnww&ixlib=rb-4.1.0&q=80&w=1080)`,
           backgroundSize: 'cover',
           backgroundPosition: 'center',
           backgroundAttachment: 'fixed'
         }}>
      {/* Dashboard Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/80 via-teal-900/75 to-cyan-900/80"></div>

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
              <button className="hover:underline bg-white/10 px-2 py-1 rounded">Tickets Assigned to Me</button>
              <button className="hover:underline">My Tickets</button>
            </nav>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <button className="hover:underline flex items-center gap-1">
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
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Left Sidebar - Statistics */}
            <div className="lg:col-span-1 space-y-4">
              {/* Total Tickets Card */}
              <div className="bg-white/95 backdrop-blur-md rounded-xl shadow-xl p-6">
                <div className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white p-3 rounded-lg mb-4">
                  <h3 className="text-sm">Total Number of Tickets</h3>
                  <p className="text-3xl mt-2">537</p>
                </div>

                {/* Chart */}
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis 
                        dataKey="office" 
                        angle={-45}
                        textAnchor="end"
                        height={80}
                        style={{ fontSize: '10px' }}
                      />
                      <YAxis style={{ fontSize: '10px' }} />
                      <Tooltip />
                      <Bar dataKey="count" fill="#f97316">
                        {chartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill="#f97316" />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Offices List */}
              <div className="bg-white/95 backdrop-blur-md rounded-xl shadow-xl p-4">
                <h3 className="text-sm mb-3">Offices Requesting for Service (Open Tickets)</h3>
                <div className="space-y-2 text-sm">
                  {chartData.map((office) => (
                    <div key={office.office} className="flex justify-between items-center">
                      <span className="text-gray-700">{office.office}</span>
                      <span className="text-gray-900">{office.count}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Content - Tickets List */}
            <div className="lg:col-span-3">
              <div className="bg-white/95 backdrop-blur-md rounded-xl shadow-xl overflow-hidden">
                {/* Header */}
                <div className="bg-gradient-to-r from-gray-800 to-slate-700 text-white p-6">
                  <h1 className="text-2xl mb-4">Tickets Assigned to Me</h1>
                  
                  {/* Status Filters */}
                  <div className="flex gap-3 text-sm">
                    <button className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 transition-colors">
                      {statusCounts.waiting} Waiting For
                    </button>
                    <button className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition-colors">
                      {statusCounts.resolved} Resolved
                    </button>
                    <button className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition-colors">
                      {statusCounts.closed} Closed
                    </button>
                    <div className="ml-auto text-sm flex items-center gap-2">
                      <span>Sort:</span>
                      <select className="bg-white/20 text-white px-2 py-1 rounded border border-white/30">
                        <option>Latest Action</option>
                        <option>Oldest First</option>
                        <option>By Status</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Tickets List */}
                <div className="p-6 space-y-4 max-h-[600px] overflow-y-auto">
                  <h2 className="text-lg mb-3">All Tickets</h2>
                  
                  {mockTickets.map((ticket) => (
                    <div key={ticket.id} className="border-l-4 border-gray-300 bg-gradient-to-r from-gray-50 to-white p-4 rounded-r-lg shadow hover:shadow-lg transition-all">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center gap-3">
                          <span className="text-[#8B1A1A]">{ticket.ticketNumber}</span>
                          <span className="text-gray-600">- {ticket.service}</span>
                          <Badge className={`${getStatusColor(ticket.status)} text-white`}>
                            {ticket.status}
                          </Badge>
                        </div>
                        <span className="text-gray-500 text-sm">#{ticket.id.padStart(4, '0')}</span>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-sm text-gray-600 mt-3">
                        <div>
                          <span className="opacity-75">Assigned to: </span>
                          <span className="bg-gray-200 px-2 py-0.5 rounded">{ticket.assignedTo}</span>
                        </div>
                        <div>
                          <span className="opacity-75">Created by: </span>
                          <span className="bg-gray-200 px-2 py-0.5 rounded">{ticket.createdBy}</span>
                          <span className="ml-1 text-xs">on {ticket.createdDate}</span>
                        </div>
                        <div>
                          <span className="opacity-75">Last updated by: </span>
                          <span className="bg-gray-200 px-2 py-0.5 rounded">{ticket.lastUpdated}</span>
                          <RefreshCw className="inline-block w-3 h-3 ml-1" />
                          <span className="ml-1">{ticket.updates} updates</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-6 text-center text-white text-sm bg-black/40 backdrop-blur-md py-3 rounded-lg shadow-lg">
            Redacted data are just usernames for assignees (e.g. rztan) and names for created by (e.g. Roland Anthony Z. Tan)
          </div>
        </div>
      </div>
    </div>
  );
}
