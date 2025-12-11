import { useState } from 'react';
import { Settings, User, LogOut, Home, ChevronDown } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import type { Service } from '../App';

interface ServiceRequestPageProps {
  service: Service;
  onLogout: () => void;
  onNavigateHome: () => void;
  onBack: () => void;
  onNavigateToTickets: () => void;
}

export function ServiceRequestPage({ 
  service, 
  onLogout, 
  onNavigateHome,
  onBack,
  onNavigateToTickets
}: ServiceRequestPageProps) {
  const [requestorOffice, setRequestorOffice] = useState('');
  const [requestor, setRequestor] = useState('');
  const [dateTime, setDateTime] = useState('');
  const [details, setDetails] = useState('');
  const [category, setCategory] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    alert('Service request submitted successfully!');
    onNavigateToTickets();
  };

  return (
    <div className="min-h-screen relative"
         style={{ 
           backgroundImage: `url(https://images.unsplash.com/photo-1637763723578-79a4ca9225f7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGZvcm0lMjBkb2N1bWVudHxlbnwxfHx8fDE3NjM0NDQ4OTV8MA&ixlib=rb-4.1.0&q=80&w=1080)`,
           backgroundSize: 'cover',
           backgroundPosition: 'center',
           backgroundAttachment: 'fixed'
         }}>
      {/* Cool Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900/75 via-gray-800/70 to-slate-900/80"></div>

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
              <button onClick={onNavigateToTickets} className="hover:underline">Tickets Assigned to Me</button>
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
        <div className="container mx-auto px-6 py-8 max-w-4xl">
          {/* Service Request Form Card */}
          <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl overflow-hidden">
            {/* Form Header */}
            <div className="bg-gradient-to-r from-gray-800 to-slate-700 text-white p-6">
              <h1 className="text-2xl">Service Request Form</h1>
            </div>

            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              {/* Service Information Section */}
              <div className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white p-4 rounded-lg">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <h2 className="text-lg">Service Information</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="opacity-90">Service Providing Office:</span>
                    <p>IMS</p>
                  </div>
                  <div>
                    <span className="opacity-90">Service:</span>
                    <p>{service.title}</p>
                  </div>
                </div>
                <div className="mt-4 bg-white/10 backdrop-blur-sm p-3 rounded">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="opacity-90 block mb-1"># Requirement</span>
                      <p className="text-sm">Student number for students, Class Number for faculty</p>
                    </div>
                    <div className="text-right">
                      <span className="opacity-90 block mb-1">Where to Secure</span>
                      <p className="text-sm">None</p>
                    </div>
                  </div>
                </div>
                <Button 
                  type="button"
                  className="mt-4 bg-teal-500 hover:bg-teal-600 text-white"
                >
                  Show All
                </Button>
              </div>

              {/* Request Information Section */}
              <div className="bg-gray-700 text-white p-4 rounded-lg">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <h2 className="text-lg">Request Information</h2>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm mb-2">Requestor's Office</label>
                      <Select value={requestorOffice} onValueChange={setRequestorOffice}>
                        <SelectTrigger className="bg-white text-gray-800">
                          <SelectValue placeholder="[Select office]" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="ims">Information Management Service</SelectItem>
                          <SelectItem value="ictad">ICTAD</SelectItem>
                          <SelectItem value="hrdo">HRDO</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <label className="block text-sm mb-2">Requestor</label>
                      <Select value={requestor} onValueChange={setRequestor}>
                        <SelectTrigger className="bg-white text-gray-800">
                          <SelectValue placeholder="[Select user]" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="user1">John Doe</SelectItem>
                          <SelectItem value="user2">Jane Smith</SelectItem>
                          <SelectItem value="user3">System Admin</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm mb-2">Date and Time</label>
                    <Input
                      type="datetime-local"
                      value={dateTime}
                      onChange={(e) => setDateTime(e.target.value)}
                      className="bg-white text-gray-800"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm mb-2">
                      Details <span className="text-xs opacity-75">(Write in the box all the necessary data (MIN 200 CHARACTERS, MAX 5000 CHARACTERS - Paragraph, you can add any number of words, attach files to your message as email, cite the URL of the previously added file so the office personnel receiving your request can easily access the file you previously saved online.)</span>
                    </label>
                    <Textarea
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="Enter details..."
                      className="bg-white text-gray-800 min-h-32"
                      minLength={200}
                      maxLength={5000}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm mb-2">Attach up to 3 files (optional)</label>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Button type="button" variant="outline" size="sm" className="bg-white text-gray-800">
                          Choose file
                        </Button>
                        <span className="text-sm">No file chosen</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button type="button" variant="outline" size="sm" className="bg-white text-gray-800">
                          Choose file
                        </Button>
                        <span className="text-sm">No file chosen</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button type="button" variant="outline" size="sm" className="bg-white text-gray-800">
                          Choose file
                        </Button>
                        <span className="text-sm">No file chosen</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm mb-2">Requesting as or on behalf of</label>
                    <Select value={category} onValueChange={setCategory}>
                      <SelectTrigger className="bg-white text-gray-800">
                        <SelectValue placeholder="[Select Category]" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="self">Self</SelectItem>
                        <SelectItem value="behalf">On behalf of someone</SelectItem>
                        <SelectItem value="office">Office/Department</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <div className="flex gap-4">
                <Button 
                  type="submit"
                  className="bg-[#8B1A1A] hover:bg-[#6B1414]"
                >
                  Send Service Request
                </Button>
                <Button 
                  type="button"
                  variant="outline"
                  onClick={onBack}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </div>

          {/* Footer Note */}
          <div className="mt-6 text-center text-white text-sm bg-white/20 backdrop-blur-md p-3 rounded-lg shadow-lg">
            This page is for submitting service requests to university offices
          </div>

          {/* Footer */}
          <div className="mt-4 text-center text-white text-sm bg-black/40 backdrop-blur-md py-3 rounded-lg shadow-lg">
            © 2025 Copyright Information Management Service, University of the Philippines Manila
          </div>
        </div>
      </div>
    </div>
  );
}
