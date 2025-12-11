import { Settings, User, LogOut, Home, ArrowLeft } from 'lucide-react';
import { Button } from './ui/button';
import type { Service } from '../App';

interface ServiceDetailsPageProps {
  service: Service;
  onLogout: () => void;
  onNavigateHome: () => void;
  onRequestService: (service: Service) => void;
  onBack: () => void;
}

export function ServiceDetailsPage({ 
  service, 
  onLogout, 
  onNavigateHome, 
  onRequestService,
  onBack 
}: ServiceDetailsPageProps) {
  const serviceDetails = {
    serviceNumber: service.ticketNumber,
    office: 'IMS',
    serviceName: service.title,
    description: 'This service is for students, faculty members, and staff involved in the use of the Information System on Key Operations for Learning and Academic Resources (iSKOLAR).',
    classification: 'Complex',
    transactionType: 'G2C',
    whoMayAvail: 'Students, Faculty Members, Student Records Evaluators, and members of OUR, OSA, Accounting, and Cash offices',
    requirements: [
      { id: 1, requirement: 'Student number for students, Class Number for faculty', whereToSecure: 'None' }
    ],
    feesToBePaid: 'None',
    processingTime: '1 to 3 days'
  };

  return (
    <div className="min-h-screen relative"
         style={{ 
           backgroundImage: `url(https://images.unsplash.com/flagged/photo-1576697010739-6373b63f3204?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXB0b3AlMjBkZXNrJTIwd29ya3NwYWNlfGVufDF8fHx8MTc2MzM2NTkzMnww&ixlib=rb-4.1.0&q=80&w=1080)`,
           backgroundSize: 'cover',
           backgroundPosition: 'center',
           backgroundAttachment: 'fixed'
         }}>
      {/* Warm Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-900/70 via-orange-900/60 to-yellow-900/70"></div>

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
          {/* Back Button */}
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-white hover:text-amber-200 mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Go Back
          </button>

          {/* Service Information Card */}
          <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-amber-600 to-orange-500 text-white p-6">
              <h1 className="text-2xl">Service Information</h1>
              <Button 
                className="mt-3 bg-[#8B1A1A] hover:bg-[#6B1414]"
                onClick={onBack}
              >
                Go Back
              </Button>
            </div>

            {/* Content */}
            <div className="p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex justify-between items-start pb-3 border-b border-gray-200">
                    <span className="text-gray-600">Service Number</span>
                    <span className="text-right">{serviceDetails.serviceNumber}</span>
                  </div>
                  <div className="flex justify-between items-start pb-3 border-b border-gray-200">
                    <span className="text-gray-600">Office</span>
                    <span className="text-right">{serviceDetails.office}</span>
                  </div>
                  <div className="flex justify-between items-start pb-3 border-b border-gray-200">
                    <span className="text-gray-600">Service</span>
                    <span className="text-right">{serviceDetails.serviceName}</span>
                  </div>
                  <div className="flex justify-between items-start pb-3 border-b border-gray-200">
                    <span className="text-gray-600">Classification</span>
                    <span className="text-right">{serviceDetails.classification}</span>
                  </div>
                  <div className="flex justify-between items-start pb-3 border-b border-gray-200">
                    <span className="text-gray-600">Transaction Type</span>
                    <span className="text-right">{serviceDetails.transactionType}</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="pb-3 border-b border-gray-200">
                    <span className="text-gray-600 block mb-2">Description</span>
                    <p className="text-sm text-gray-800">{serviceDetails.description}</p>
                  </div>
                  <div className="pb-3 border-b border-gray-200">
                    <span className="text-gray-600 block mb-2">Who May Avail</span>
                    <p className="text-sm text-gray-800">{serviceDetails.whoMayAvail}</p>
                  </div>
                </div>
              </div>

              {/* Requirements Table */}
              <div className="mt-6">
                <h3 className="text-lg mb-3">Requirements</h3>
                <div className="overflow-x-auto">
                  <table className="w-full border border-gray-200 rounded-lg overflow-hidden">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="px-4 py-3 text-left text-sm">#</th>
                        <th className="px-4 py-3 text-left text-sm">Requirement</th>
                        <th className="px-4 py-3 text-left text-sm">Where to Secure</th>
                      </tr>
                    </thead>
                    <tbody>
                      {serviceDetails.requirements.map((req) => (
                        <tr key={req.id} className="border-t border-gray-200">
                          <td className="px-4 py-3 text-sm">{req.id}</td>
                          <td className="px-4 py-3 text-sm">{req.requirement}</td>
                          <td className="px-4 py-3 text-sm">{req.whereToSecure}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Additional Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                  <span className="text-gray-600">Fees to be Paid</span>
                  <span>{serviceDetails.feesToBePaid}</span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                  <span className="text-gray-600">Processing Time</span>
                  <span>{serviceDetails.processingTime}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 mt-8 pt-6 border-t border-gray-200">
                <Button 
                  onClick={() => onRequestService(service)}
                  className="bg-[#8B1A1A] hover:bg-[#6B1414]"
                >
                  Request this Service
                </Button>
                <Button 
                  variant="outline"
                  className="border-cyan-500 text-cyan-600 hover:bg-cyan-50"
                >
                  Create Ticket for a Client
                </Button>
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
