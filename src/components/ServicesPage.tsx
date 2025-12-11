import { Settings, User, LogOut, Home } from 'lucide-react';
import type { Office, Service } from '../App';

interface ServicesPageProps {
  office: Office;
  onLogout: () => void;
  onNavigateHome: () => void;
  onViewServiceDetails: (service: Service) => void;
}

const servicesData: Record<string, Service[]> = {
  ims: [
    { id: '1', ticketNumber: '1207', title: 'Access to Adobe Apps', officeId: 'ims' },
    { id: '2', ticketNumber: '1201', title: 'Account suspension for clearance and other purposes', officeId: 'ims' },
    { id: '3', ticketNumber: '3', title: 'Computer, peripherals, and network maintenance and/or problems troubleshooting', officeId: 'ims' },
    { id: '4', ticketNumber: '1206', title: 'Creation and modification of mailing lists', officeId: 'ims' },
    { id: '5', ticketNumber: '1', title: 'Creation of Authentication and Directory Services (ADS) accounts', officeId: 'ims' },
    { id: '6', ticketNumber: '7', title: 'Creation of UP email accounts (@up.edu.ph) for faculty members, students, staff, and other stakeholders', officeId: 'ims' },
    { id: '7', ticketNumber: '1204', title: 'Creation of UPM email accounts (@post.upm.edu.ph) for UPM offices, faculty members and staff and institutes involved in REDCap projects', officeId: 'ims' },
    { id: '8', ticketNumber: '17', title: 'Handling computer examinations for UPM job applicants', officeId: 'ims' },
    { id: '9', ticketNumber: '7', title: 'ICT capability building', officeId: 'ims' },
    { id: '10', ticketNumber: '62', title: 'ICT equipment and software inspection', officeId: 'ims' },
    { id: '11', ticketNumber: '1205', title: 'Provision of requested information', officeId: 'ims' },
    { id: '12', ticketNumber: '1210', title: 'Provision of Technical Specifications', officeId: 'ims' },
    { id: '13', ticketNumber: '22', title: 'Referral for the creation of UP (@up.edu.ph) email accounts for UPM units, offices, and projects', officeId: 'ims' },
    { id: '14', ticketNumber: '37', title: 'Technical evaluation of ICT equipment and software purchase requests, bids, abstracts, terms of reference, & OTPMS, etc.', officeId: 'ims' },
    { id: '15', ticketNumber: '1219', title: 'Technical Support for Users of iSKOLAR', officeId: 'ims' },
    { id: '16', ticketNumber: '1224', title: 'Technical Support for Users of ORAS', officeId: 'ims' },
    { id: '17', ticketNumber: '12', title: 'Technical support to users of software and information systems', officeId: 'ims' },
  ],
  ictad: [
    { id: '1', ticketNumber: '101', title: 'Network Infrastructure Support', officeId: 'ictad' },
    { id: '2', ticketNumber: '102', title: 'WiFi Access Request', officeId: 'ictad' },
    { id: '3', ticketNumber: '103', title: 'Website Development', officeId: 'ictad' },
  ],
  hrdo: [
    { id: '1', ticketNumber: '201', title: 'Employee Training Programs', officeId: 'hrdo' },
    { id: '2', ticketNumber: '202', title: 'HR Consultation Services', officeId: 'hrdo' },
    { id: '3', ticketNumber: '203', title: 'Benefits Processing', officeId: 'hrdo' },
  ],
};

export function ServicesPage({ office, onLogout, onNavigateHome, onViewServiceDetails }: ServicesPageProps) {
  const services = servicesData[office.id] || [];

  return (
    <div className="min-h-screen relative"
         style={{ 
           backgroundImage: `url(https://images.unsplash.com/photo-1609391144572-83e4bae1d35d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwdGVjaG5vbG9neSUyMG5ldHdvcmt8ZW58MXx8fHwxNzYzMzUzNzg2fDA&ixlib=rb-4.1.0&q=80&w=1080)`,
           backgroundSize: 'cover',
           backgroundPosition: 'center',
           backgroundAttachment: 'fixed'
         }}>
      {/* Tech Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/80 via-purple-900/75 to-indigo-900/80"></div>

      {/* Content Wrapper */}
      <div className="relative z-10">
        {/* Header */}
        <div className="bg-[#8B1A1A] text-white py-3 px-6 flex items-center justify-between shadow-xl">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <Settings className="w-5 h-5" />
            <span>TUGON</span>
          </div>
          <button 
            onClick={onNavigateHome}
            className="flex items-center gap-1 hover:underline text-sm"
          >
            <Home className="w-4 h-4" />
            Home
          </button>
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
          {/* Services Header */}
          <div className="bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 text-white rounded-t-lg p-5 mb-0 shadow-lg">
            <h1 className="text-2xl">{office.name} Services</h1>
            <p className="text-sm text-white/90 mt-1">Select a service to request or view details</p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 bg-white/95 backdrop-blur-md p-6 rounded-b-lg shadow-2xl border-t-4 border-cyan-400">
            {services.map((service) => (
              <button
                key={service.id}
                onClick={() => onViewServiceDetails(service)}
                className="bg-gradient-to-br from-white to-gray-50 border-2 border-gray-200 rounded-xl p-4 hover:border-cyan-500 hover:shadow-xl hover:scale-105 transition-all duration-300 text-left group"
              >
                <div className="flex items-start gap-3">
                  <div className="bg-gradient-to-br from-[#8B1A1A] to-[#6B1414] text-white px-3 py-1.5 rounded-lg text-sm shrink-0 shadow-md">
                    {service.ticketNumber}
                  </div>
                  <p className="text-sm text-gray-700 group-hover:text-cyan-700 transition-colors">
                    {service.title}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {/* Footer Note */}
          <div className="mt-6 text-center text-sm text-white bg-white/20 backdrop-blur-md p-3 rounded-lg shadow-lg border border-white/30">
            The page where TUGON users can choose services they want to view/avail
          </div>

          {/* Footer */}
          <div className="mt-4 text-center text-white text-sm bg-gradient-to-r from-purple-900/60 to-indigo-900/60 backdrop-blur-md py-3 rounded-lg shadow-lg">
            Developed & Maintained: Information Management Service, University of the Philippines Manila
          </div>
        </div>
      </div>
    </div>
  );
}
