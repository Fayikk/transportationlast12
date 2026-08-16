'use client';

import { useState, useEffect, Suspense } from 'react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Lock, ChevronLeft } from 'lucide-react';

function AdminHeader({ handleLogout }: { handleLogout: () => void }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const view = searchParams.get('v');

  const isHub = pathname === '/admin' && view !== 'bookings';
  const isBookings = pathname === '/admin' && view === 'bookings';
  const isQr = pathname === '/admin/qr-maneger';
  const isBlog = pathname === '/admin/blog';

  return (
    <header className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-4">
          {!isHub && (
            <Link 
              href="/admin"
              className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 hover:text-gray-900 transition flex items-center gap-1 text-sm font-semibold"
            >
              <ChevronLeft className="w-5 h-5" />
              <span>Dashboard</span>
            </Link>
          )}
          <div>
            <h1 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <span>Admin Panel</span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 font-semibold uppercase tracking-wider">
                {isHub ? 'Dashboard' : isBookings ? 'Reservations' : isBlog ? 'Blog Manager' : 'QR Manager'}
              </span>
            </h1>
            <p className="text-xs text-gray-550">Jackson Hole Taxi Service</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <nav className="flex bg-gray-100 p-1 rounded-lg">
            <Link
              href="/admin?v=bookings"
              className={`px-4 py-1.5 rounded-md text-sm font-semibold transition-colors ${
                isBookings 
                  ? 'bg-white text-blue-600 shadow-sm' 
                  : 'text-gray-655 hover:text-gray-900'
              }`}
            >
              Reservations
            </Link>
            <Link
              href="/admin/qr-maneger"
              className={`px-4 py-1.5 rounded-md text-sm font-semibold transition-colors ${
                isQr
                  ? 'bg-white text-indigo-600 shadow-sm'
                  : 'text-gray-655 hover:text-gray-900'
              }`}
            >
              QR Manager
            </Link>
            <Link
              href="/admin/blog"
              className={`px-4 py-1.5 rounded-md text-sm font-semibold transition-colors ${
                isBlog
                  ? 'bg-white text-green-600 shadow-sm'
                  : 'text-gray-655 hover:text-gray-900'
              }`}
            >
              Blog
            </Link>
          </nav>
          
          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authChecked, setAuthChecked] = useState(true);
  
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  
  useEffect(() => {
    const auth = sessionStorage.getItem('isAdminAuthenticated');
    if (auth === 'true') {
      setUsername('admin');
      setIsAuthenticated(true);
    }
    setAuthChecked(true);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (username === 'admin' && password === 'admin2026!') {
      setIsAuthenticated(true);
      sessionStorage.setItem('isAdminAuthenticated', 'true');
      setError('');
    } else {
      setError('Invalid username or password');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('isAdminAuthenticated');
    setUsername('');
    setPassword('');
    router.push('/');
  };

  if (!authChecked) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 flex items-center justify-center px-4">
        <div className="max-w-md w-full">
          <div className="bg-white rounded-2xl shadow-2xl p-8">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Lock className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Login</h1>
              <p className="text-gray-600">Enter your credentials to access the admin panel</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Username
                </label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent text-gray-900 font-medium"
                  placeholder="admin"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent text-gray-900"
                  placeholder="Enter password"
                  required
                />
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm font-medium">
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors cursor-pointer"
              >
                Login
              </button>
            </form>

            
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Suspense fallback={
        <header className="bg-white border-b border-gray-200 py-6 text-center text-sm text-gray-500">
          Loading...
        </header>
      }>
        <AdminHeader handleLogout={handleLogout} />
      </Suspense>
      
      <div className="flex-grow flex flex-col">
        {children}
      </div>
    </div>
  );
}