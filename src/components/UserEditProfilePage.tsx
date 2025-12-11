import { useState } from 'react';
import { Settings, User, LogOut, AlertCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Checkbox } from './ui/checkbox';
import { Alert, AlertDescription } from './ui/alert';
import { toast } from 'sonner@2.0.3';

interface UserEditProfilePageProps {
  onLogout: () => void;
  onNavigateHome: () => void;
  onSave: () => void;
}

export function UserEditProfilePage({ onLogout, onNavigateHome, onSave }: UserEditProfilePageProps) {
  const [formData, setFormData] = useState({
    username: 'rztan',
    fullName: 'Rozant Anthony Tan',
    emailAddress: 'rztan@up.edu.ph',
    title: '',
    office: 'IMS',
    defaultRole: '[Select Role]',
    disclosureAgreement: false,
    sex: 'Male',
    ageGroup: '[Select Age Group]',
    clientType: '[Select Client Type]',
    regionalLocation: '[Select Region]'
  });

  const handleChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    toast.success('Profile updated successfully!');
    onSave();
  };

  return (
    <div className="min-h-screen relative"
         style={{ 
           backgroundImage: `url(https://images.unsplash.com/photo-1642315743728-d9e84ac06030?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXB0b3AlMjBoZWFkc2V0JTIwd29ya3NwYWNlfGVufDF8fHx8MTc2NTE4NzY3N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral)`,
           backgroundSize: 'cover',
           backgroundPosition: 'center',
           backgroundAttachment: 'fixed'
         }}>
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-teal-900/75 via-teal-800/70 to-teal-900/75"></div>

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
              <button onClick={onNavigateHome} className="hover:underline flex items-center gap-1">
                <User className="w-4 h-4" />
                rztan [System Admin - IMS]
              </button>
            </nav>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <button onClick={onLogout} className="hover:underline flex items-center gap-1">
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="container mx-auto px-6 py-8 max-w-3xl">
          <div className="bg-white/95 backdrop-blur-md rounded-lg shadow-2xl overflow-hidden">
            {/* Important Notice */}
            <Alert className="m-6 mb-0 bg-blue-50 border-blue-200">
              <AlertCircle className="h-4 w-4 text-blue-600" />
              <AlertDescription className="text-blue-800">
                <div className="text-sm">IMPORTANT</div>
                <div className="text-sm mt-1">
                  We were able to pull your ADS profile data into this system. Although, to fully use SITS, you need to complete your profile by filling in at least the required fields below.
                </div>
                <div className="text-sm mt-2 text-red-600">● Required field</div>
              </AlertDescription>
            </Alert>

            {/* Form Content */}
            <div className="p-6">
              <div className="space-y-5">
                {/* Username */}
                <div className="grid grid-cols-3 gap-4 items-center">
                  <label className="text-sm">Username</label>
                  <Input 
                    value={formData.username}
                    onChange={(e) => handleChange('username', e.target.value)}
                    className="col-span-2"
                    readOnly
                  />
                </div>

                {/* Full Name */}
                <div className="grid grid-cols-3 gap-4 items-center">
                  <label className="text-sm">Full Name</label>
                  <Input 
                    value={formData.fullName}
                    onChange={(e) => handleChange('fullName', e.target.value)}
                    className="col-span-2"
                  />
                </div>

                {/* Email Address */}
                <div className="grid grid-cols-3 gap-4 items-center">
                  <label className="text-sm">Email Address</label>
                  <Input 
                    value={formData.emailAddress}
                    onChange={(e) => handleChange('emailAddress', e.target.value)}
                    className="col-span-2"
                  />
                </div>

                {/* Title */}
                <div className="grid grid-cols-3 gap-4 items-center">
                  <label className="text-sm">Title</label>
                  <Input 
                    value={formData.title}
                    onChange={(e) => handleChange('title', e.target.value)}
                    className="col-span-2"
                  />
                </div>

                {/* Office */}
                <div className="grid grid-cols-3 gap-4 items-center">
                  <label className="text-sm flex items-center gap-1">
                    Office <span className="text-red-600">●</span>
                  </label>
                  <Select value={formData.office} onValueChange={(value) => handleChange('office', value)}>
                    <SelectTrigger className="col-span-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="IMS">IMS</SelectItem>
                      <SelectItem value="ICTAD">ICTAD</SelectItem>
                      <SelectItem value="HRDO">HRDO</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Default/Primary Role */}
                <div className="grid grid-cols-3 gap-4 items-center">
                  <label className="text-sm flex items-center gap-1">
                    Default/Primary Role <span className="text-red-600">●</span>
                  </label>
                  <Select value={formData.defaultRole} onValueChange={(value) => handleChange('defaultRole', value)}>
                    <SelectTrigger className="col-span-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="[Select Role]">[Select Role]</SelectItem>
                      <SelectItem value="System Admin">System Admin</SelectItem>
                      <SelectItem value="Staff">Staff</SelectItem>
                      <SelectItem value="Student">Student</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Client Satisfaction Survey Notice */}
                <div className="py-4 border-t border-gray-200">
                  <p className="text-sm text-gray-600">
                    The following fields will be used for the Client Satisfaction Survey form that you may accomplish for your feedback to the service you have received.
                  </p>
                </div>

                {/* Disclosure Agreement */}
                <div className="grid grid-cols-3 gap-4 items-start">
                  <label className="text-sm pt-2">Disclosure Agreement</label>
                  <div className="col-span-2">
                    <div className="flex items-start gap-2">
                      <Checkbox 
                        id="disclosure"
                        checked={formData.disclosureAgreement}
                        onCheckedChange={(checked) => handleChange('disclosureAgreement', checked as boolean)}
                        className="mt-1"
                      />
                      <label htmlFor="disclosure" className="text-sm text-gray-700">
                        (You agree to the collection and use of your personal information for the purposes of the system)
                      </label>
                    </div>
                  </div>
                </div>

                {/* Sex */}
                <div className="grid grid-cols-3 gap-4 items-center">
                  <label className="text-sm">Sex</label>
                  <Select value={formData.sex} onValueChange={(value) => handleChange('sex', value)}>
                    <SelectTrigger className="col-span-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Male">Male</SelectItem>
                      <SelectItem value="Female">Female</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Age Group */}
                <div className="grid grid-cols-3 gap-4 items-center">
                  <label className="text-sm">Age Group</label>
                  <Select value={formData.ageGroup} onValueChange={(value) => handleChange('ageGroup', value)}>
                    <SelectTrigger className="col-span-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="[Select Age Group]">[Select Age Group]</SelectItem>
                      <SelectItem value="18-24">18-24</SelectItem>
                      <SelectItem value="25-34">25-34</SelectItem>
                      <SelectItem value="35-44">35-44</SelectItem>
                      <SelectItem value="45-54">45-54</SelectItem>
                      <SelectItem value="55+">55+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Client Type */}
                <div className="grid grid-cols-3 gap-4 items-center">
                  <label className="text-sm">Client Type</label>
                  <Select value={formData.clientType} onValueChange={(value) => handleChange('clientType', value)}>
                    <SelectTrigger className="col-span-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="[Select Client Type]">[Select Client Type]</SelectItem>
                      <SelectItem value="Student">Student</SelectItem>
                      <SelectItem value="Faculty">Faculty</SelectItem>
                      <SelectItem value="Staff">Staff</SelectItem>
                      <SelectItem value="External">External</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Regional Location of Office */}
                <div className="grid grid-cols-3 gap-4 items-center">
                  <label className="text-sm">Regional Location of Office</label>
                  <Select value={formData.regionalLocation} onValueChange={(value) => handleChange('regionalLocation', value)}>
                    <SelectTrigger className="col-span-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="[Select Region]">[Select Region]</SelectItem>
                      <SelectItem value="NCR">NCR - National Capital Region</SelectItem>
                      <SelectItem value="CAR">CAR - Cordillera Administrative Region</SelectItem>
                      <SelectItem value="Region I">Region I - Ilocos Region</SelectItem>
                      <SelectItem value="Region II">Region II - Cagayan Valley</SelectItem>
                      <SelectItem value="Region III">Region III - Central Luzon</SelectItem>
                      <SelectItem value="Region IV-A">Region IV-A - CALABARZON</SelectItem>
                      <SelectItem value="Region IV-B">Region IV-B - MIMAROPA</SelectItem>
                      <SelectItem value="Region V">Region V - Bicol Region</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Save Button */}
                <div className="flex justify-center pt-6 border-t border-gray-200">
                  <Button 
                    onClick={handleSave}
                    className="bg-[#8B1A1A] hover:bg-[#6B1414] px-8"
                  >
                    Save
                  </Button>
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
