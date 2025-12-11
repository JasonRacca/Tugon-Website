import { Settings, User, LogOut } from 'lucide-react';
import { Button } from './ui/button';

interface UserProfilePageProps {
  onLogout: () => void;
  onNavigateHome: () => void;
  onEditProfile: () => void;
}

export function UserProfilePage({ onLogout, onNavigateHome, onEditProfile }: UserProfilePageProps) {
  const userProfile = {
    adsUserName: 'rztan',
    fullName: 'Rozant Anthony Tan',
    emailAddress: 'rztan@up.edu.ph',
    office: 'IMS',
    systemRole: 'System Admin',
    clientSatisfactionSurvey: {
      disclosureAgreement: { sex: 'M', ageGroup: '', clientType: '', regionalLocation: '' }
    }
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
      <div className="absolute inset-0 bg-gradient-to-br from-gray-700/80 via-gray-600/75 to-gray-700/80"></div>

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
        <div className="container mx-auto px-6 py-8 max-w-4xl">
          <div className="bg-white/95 backdrop-blur-md rounded-lg shadow-2xl overflow-hidden">
            {/* Profile Content */}
            <div className="p-8">
              <h1 className="text-2xl mb-6">User Profile</h1>

              {/* User Information */}
              <div className="space-y-4 mb-8">
                <div className="grid grid-cols-3 gap-4 pb-3 border-b border-gray-200">
                  <span className="text-gray-600">ADS User Name</span>
                  <span className="col-span-2">{userProfile.adsUserName}</span>
                </div>
                <div className="grid grid-cols-3 gap-4 pb-3 border-b border-gray-200">
                  <span className="text-gray-600">Full Name</span>
                  <span className="col-span-2">{userProfile.fullName}</span>
                </div>
                <div className="grid grid-cols-3 gap-4 pb-3 border-b border-gray-200">
                  <span className="text-gray-600">Email Address</span>
                  <span className="col-span-2">{userProfile.emailAddress}</span>
                </div>
                <div className="grid grid-cols-3 gap-4 pb-3 border-b border-gray-200">
                  <span className="text-gray-600">Office</span>
                  <span className="col-span-2">{userProfile.office}</span>
                </div>
                <div className="grid grid-cols-3 gap-4 pb-3 border-b border-gray-200">
                  <span className="text-gray-600">System Role</span>
                  <span className="col-span-2">{userProfile.systemRole}</span>
                </div>
              </div>

              {/* Client Satisfaction Survey Form Data */}
              <div className="mb-8">
                <h2 className="text-lg mb-4">Client Satisfaction Survey Form Data</h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="mb-3">Disclosure Agreement</h3>
                    <div className="space-y-3">
                      <div className="grid grid-cols-3 gap-4 pb-3 border-b border-gray-200">
                        <span className="text-gray-600">Sex</span>
                        <span className="col-span-2">{userProfile.clientSatisfactionSurvey.disclosureAgreement.sex}</span>
                      </div>
                      <div className="grid grid-cols-3 gap-4 pb-3 border-b border-gray-200">
                        <span className="text-gray-600">Age Group</span>
                        <span className="col-span-2">{userProfile.clientSatisfactionSurvey.disclosureAgreement.ageGroup || '-'}</span>
                      </div>
                      <div className="grid grid-cols-3 gap-4 pb-3 border-b border-gray-200">
                        <span className="text-gray-600">Client Type</span>
                        <span className="col-span-2">{userProfile.clientSatisfactionSurvey.disclosureAgreement.clientType || '-'}</span>
                      </div>
                      <div className="grid grid-cols-3 gap-4 pb-3 border-b border-gray-200">
                        <span className="text-gray-600">Regional Location of Office</span>
                        <span className="col-span-2">{userProfile.clientSatisfactionSurvey.disclosureAgreement.regionalLocation || '-'}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Edit Profile Button */}
              <div className="flex justify-center">
                <Button 
                  onClick={onEditProfile}
                  className="bg-[#8B1A1A] hover:bg-[#6B1414] px-8"
                >
                  Edit Profile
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
