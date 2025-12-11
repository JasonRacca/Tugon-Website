import { useState } from 'react';
import { Settings, User, LogOut, Copy } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { toast } from 'sonner@2.0.3';

interface TicketViewPageProps {
  ticketId: string;
  onLogout: () => void;
  onNavigateHome: () => void;
  onNavigateToTicketsForOffice?: () => void;
  onNavigateToTicketsAssigned?: () => void;
  onOpenUpdateAssignees?: () => void;
}

interface TicketUpdate {
  id: string;
  timestamp: string;
  hoursSpent: string;
  status: string;
  attendedBy: string;
  update: string;
}

export function TicketViewPage({ 
  ticketId, 
  onLogout, 
  onNavigateHome,
  onNavigateToTicketsForOffice,
  onNavigateToTicketsAssigned,
  onOpenUpdateAssignees
}: TicketViewPageProps) {
  const [assignees] = useState(['testuser1', 'testuser2']);
  const [serviceTags] = useState(['Update Tags']);

  const ticketData = {
    dateCreated: '2025-10-21 17:05:40 (6 days ago)',
    lastUpdated: '2025-10-21 17:16:23 (6 days ago)',
    serviceRequested: 'Technical Support for Users of iSKOLAR',
    serviceProvider: 'IMS',
    priority: 'Normal',
    status: 'Closed',
    requestedBy: 'Rosant Anthony Tan (dummy account for dev) - CAS',
    email: '(rstandardberry@editorial.com)',
    requestDetails: 'TEST',
  };

  const ticketUpdates: TicketUpdate[] = [
    {
      id: '13928',
      timestamp: '2025-10-21 17:16:23',
      hoursSpent: '1min',
      status: 'Closed',
      attendedBy: 'rstan_dummy',
      update: 'TEST CLOSE'
    },
    {
      id: '13927',
      timestamp: '2025-10-21 17:15:14',
      hoursSpent: '1min',
      status: 'Resolved',
      attendedBy: 'rstan',
      update: 'TEST RESOLVE'
    },
    {
      id: '13926',
      timestamp: '2025-10-21 17:14:14',
      hoursSpent: '1min',
      status: 'Waiting For',
      attendedBy: 'rstan_dummy',
      update: 'TEST REPOND'
    },
    {
      id: '13925',
      timestamp: '2025-10-21 17:13:29',
      hoursSpent: '6min',
      status: 'Waiting For',
      attendedBy: 'rstan',
      update: 'TEST UPDATE'
    },
  ];

  const handleCopyRequest = () => {
    toast.success('Request details copied to clipboard');
  };

  return (
    <div className="min-h-screen relative"
         style={{ 
           backgroundImage: `url(https://images.unsplash.com/photo-1700451761308-ec56f93c82be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2UlMjBkZXNrJTIwd29ya3NwYWNlfGVufDF8fHx8MTc2NTE3Mzg2M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral)`,
           backgroundSize: 'cover',
           backgroundPosition: 'center',
           backgroundAttachment: 'fixed'
         }}>
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900/85 via-slate-800/80 to-slate-900/85"></div>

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
              <button onClick={onNavigateToTicketsForOffice} className="hover:underline">Tickets for IMS</button>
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
          {/* Ticket View Card */}
          <div className="bg-white/95 backdrop-blur-md rounded-lg shadow-2xl overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-slate-700 to-slate-600 text-white p-5">
              <h1 className="text-xl">View of Ticket #{ticketId}</h1>
            </div>

            {/* Content */}
            <div className="p-6 space-y-6">
              {/* Top Section - Ticket Info Grid */}
              <div className="grid grid-cols-6 gap-4 pb-4 border-b border-gray-200">
                <div>
                  <div className="text-xs text-gray-600 mb-1">Date Created</div>
                  <div className="text-sm">{ticketData.dateCreated}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-600 mb-1">Last Updated</div>
                  <div className="text-sm">{ticketData.lastUpdated}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-600 mb-1">Service Requested</div>
                  <div className="text-sm">{ticketData.serviceRequested}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-600 mb-1">Service Provider</div>
                  <Badge className="bg-cyan-500 hover:bg-cyan-600 text-white">
                    {ticketData.serviceProvider}
                  </Badge>
                </div>
                <div>
                  <div className="text-xs text-gray-600 mb-1">Priority</div>
                  <div className="text-sm">{ticketData.priority}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-600 mb-1">Status</div>
                  <Badge className="bg-black hover:bg-gray-800 text-white">
                    {ticketData.status}
                  </Badge>
                </div>
              </div>

              {/* Requested By */}
              <div className="pb-4 border-b border-gray-200">
                <div className="text-sm text-gray-600 mb-1">Requested By</div>
                <div className="text-sm">
                  {ticketData.requestedBy}
                  <br />
                  <span className="text-gray-500">{ticketData.email}</span>
                </div>
              </div>

              {/* Request Details */}
              <div className="pb-4 border-b border-gray-200">
                <div className="text-sm text-gray-600 mb-1">Request Details</div>
                <div className="text-sm">{ticketData.requestDetails}</div>
              </div>

              {/* Assigned To and Service Tags */}
              <div className="grid grid-cols-2 gap-6 pb-4 border-b border-gray-200">
                <div>
                  <div className="text-sm text-gray-600 mb-2">Assigned To</div>
                  <div className="flex items-center gap-2">
                    <Input 
                      value={assignees.join(', ')} 
                      readOnly 
                      className="flex-1 bg-gray-100"
                    />
                    <Button 
                      onClick={onOpenUpdateAssignees}
                      className="bg-cyan-500 hover:bg-cyan-600 text-white"
                    >
                      Update Assignees
                    </Button>
                  </div>
                </div>
                <div>
                  <div className="text-sm text-gray-600 mb-2">Service Tags</div>
                  <div className="flex items-center gap-2">
                    <Badge className="bg-cyan-500 hover:bg-cyan-600 text-white">
                      {serviceTags[0]}
                    </Badge>
                  </div>
                </div>
              </div>

              {/* Service Channel and Priority */}
              <div className="grid grid-cols-2 gap-6 pb-4 border-b border-gray-200">
                <div>
                  <div className="text-sm text-gray-600 mb-2">Service Channel</div>
                  <Select defaultValue="online">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="online">Online only</SelectItem>
                      <SelectItem value="in-person">In Person</SelectItem>
                      <SelectItem value="both">Both</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <div className="text-sm text-gray-600 mb-2">Priority</div>
                  <Select defaultValue="normal">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="normal">Normal</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="urgent">Urgent</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Copy Request Button */}
              <div>
                <Button 
                  onClick={handleCopyRequest}
                  className="bg-cyan-500 hover:bg-cyan-600 text-white"
                >
                  <Copy className="w-4 h-4 mr-2" />
                  Copy Request
                </Button>
              </div>

              {/* Ticket Updates */}
              <div className="mt-6">
                <h3 className="text-lg mb-3">Ticket Updates</h3>
                <div className="overflow-x-auto">
                  <table className="w-full border border-gray-200 rounded-lg overflow-hidden">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="px-4 py-3 text-left text-sm">ID</th>
                        <th className="px-4 py-3 text-left text-sm">Timestamp</th>
                        <th className="px-4 py-3 text-left text-sm">Hours Spent</th>
                        <th className="px-4 py-3 text-left text-sm">Status</th>
                        <th className="px-4 py-3 text-left text-sm">Attended By</th>
                        <th className="px-4 py-3 text-left text-sm">Update</th>
                      </tr>
                    </thead>
                    <tbody>
                      {ticketUpdates.map((update) => (
                        <tr key={update.id} className="border-t border-gray-200 hover:bg-gray-50">
                          <td className="px-4 py-3 text-sm">{update.id}</td>
                          <td className="px-4 py-3 text-sm">{update.timestamp}</td>
                          <td className="px-4 py-3 text-sm">{update.hoursSpent}</td>
                          <td className="px-4 py-3 text-sm">
                            <Badge className={
                              update.status === 'Closed' ? 'bg-black hover:bg-gray-800' :
                              update.status === 'Resolved' ? 'bg-green-500 hover:bg-green-600' :
                              'bg-orange-500 hover:bg-orange-600'
                            }>
                              {update.status}
                            </Badge>
                          </td>
                          <td className="px-4 py-3 text-sm">{update.attendedBy}</td>
                          <td className="px-4 py-3 text-sm">{update.update}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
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
