import { useState } from 'react';
import { Settings } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';

interface LoginPageProps {
  onLogin: () => void;
}

export function LoginPage({ onLogin }: LoginPageProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username && password) {
      onLogin();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative" 
         style={{ 
           backgroundImage: `url(https://images.unsplash.com/photo-1631599143424-5bc234fbebf1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bml2ZXJzaXR5JTIwY2FtcHVzJTIwYnVpbGRpbmd8ZW58MXx8fHwxNzYzMzI5MzYwfDA&ixlib=rb-4.1.0&q=80&w=1080)`,
           backgroundSize: 'cover',
           backgroundPosition: 'center'
         }}>
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/50 to-black/60"></div>

      {/* Header */}
      <div className="absolute top-0 left-0 right-0 bg-[#8B1A1A] text-white py-3 px-6 flex items-center gap-2 z-10 shadow-lg">
        <div className="flex items-center gap-2">
          <Settings className="w-5 h-5" />
          <span>TUGON</span>
        </div>
      </div>

      {/* Login Card */}
      <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl p-8 w-full max-w-md relative z-10">
        {/* Privacy Policy Badge */}
        <div className="absolute -top-4 -right-4 bg-white rounded-full p-2 shadow-lg">
          <div className="w-16 h-16 bg-blue-900 rounded-full flex items-center justify-center text-white text-xs text-center p-2">
            UP Privacy Policy
          </div>
        </div>

        {/* Logo */}
        <div className="flex justify-center mb-6">
          <div className="text-center">
            <Settings className="w-16 h-16 text-cyan-500 mx-auto mb-2" />
            <h1 className="text-3xl">tugon</h1>
          </div>
        </div>

        {/* Login Form */}
        <h2 className="text-center mb-6">Log in</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-600 mb-1">ADS Username</label>
            <Input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username"
              className="w-full"
              required
            />
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1">ADS Password</label>
            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••"
              className="w-full"
              required
            />
          </div>
          <Button 
            type="submit"
            className="w-full bg-[#8B1A1A] hover:bg-[#6B1414]"
          >
            LOG IN
          </Button>
        </form>

        {/* Info Text */}
        <div className="mt-6 text-xs text-gray-600 space-y-3">
          <p>
            <strong>TUGON replaces STS.</strong> TUGON means Time-bound and Unified Granting of Needed services.
          </p>
          <p>
            If you cannot remember your ADS credentials or are not sure if you{' '}
            <a href="#" className="text-blue-600 underline">log in using your UP email account</a>.
            We'll try to get you registered.
          </p>
          <p>
            <strong>ADS means Authentication and Directory Service.</strong> ADS accounts are used to log in to various information systems, including this system, hosted by the University. If you do not have an ADS account yet, ask your office's Administrative Officer to make the request for you or email at{' '}
            <a href="mailto:ims@upd.oms.edu.ph" className="text-blue-600">ims@upd.oms.edu.ph</a>.
          </p>
        </div>
      </div>
    </div>
  );
}
