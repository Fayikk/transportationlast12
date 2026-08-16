'use client';

import { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  Calendar, QrCode, MapPin, Phone, User, Users, Car, Clock, CheckCircle, FileText
} from 'lucide-react';

type Booking = {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  pickupDate: string;
  pickupTime: string;
  flightInfo?: string;
  pickupLocation: string;
  dropoffLocation: string;
  passengers: string;
  rideType: 'taxi' | 'executive';
  notes?: string;
  createdAt: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
};

function AdminPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const view = searchParams.get('v') === 'bookings' ? 'bookings' : 'hub';
  
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(false);
  const [pendingCount, setPendingCount] = useState(0);
  const [qrCount, setQrCount] = useState(0);
  const [postCount, setPostCount] = useState(0);

  // Load Bookings
  const loadBookings = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/bookings');
      const data = await response.json();
      
      if (data.success) {
        const sortedBookings = data.bookings.sort((a: Booking, b: Booking) => 
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        setBookings(sortedBookings);
        setPendingCount(sortedBookings.filter((b: Booking) => b.status === 'pending').length);
      }
    } catch (error) {
      console.error('Error loading bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBookings();

    // Load QR count from storage
    const stored = localStorage.getItem("admin_qr_items");
    if (stored) {
      try {
        const items = JSON.parse(stored);
        if (Array.isArray(items)) {
          setQrCount(items.length);
        }
      } catch (e) {
        console.error(e);
      }
    }

    // Load blog post count
    fetch('/api/posts')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setPostCount(data.posts.length);
      })
      .catch((e) => console.error(e));
  }, []);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (view === 'hub') {
    return (
      <div className="container mx-auto px-4 py-16 max-w-4xl flex-grow flex flex-col justify-center">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Welcome to the Administration System</h2>
          <p className="mt-2 text-gray-600 text-lg">Please select the action you want to perform.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1: Bookings */}
          <Link 
            href="/admin?v=bookings"
            className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between"
          >
            <div>
              <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Calendar className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Reservations Management</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                View customer booking requests, update their status, and track all travel details.
              </p>
            </div>
            <div className="border-t border-gray-100 pt-4 mt-auto flex items-center justify-between">
              <span className="text-xs font-semibold text-blue-650 bg-blue-50 px-2.5 py-1 rounded-full">
                {pendingCount} pending reservation{pendingCount !== 1 ? 's' : ''}
              </span>
              <span className="text-sm font-bold text-blue-650 group-hover:underline flex items-center gap-1">
                Go to Panel &rarr;
              </span>
            </div>
          </Link>

          {/* Card 2: QR Manager */}
          <Link 
            href="/admin/qr-maneger"
            className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between"
          >
            <div>
              <div className="w-14 h-14 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <QrCode className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">QR Code Manager</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                Create, test, and download high-resolution QR codes for different pages of your website or special campaigns.
              </p>
            </div>
            <div className="border-t border-gray-100 pt-4 mt-auto flex items-center justify-between">
              <span className="text-xs font-semibold text-indigo-650 bg-indigo-50 px-2.5 py-1 rounded-full">
                {qrCount} saved QR code{qrCount !== 1 ? 's' : ''}
              </span>
              <span className="text-sm font-bold text-indigo-650 group-hover:underline flex items-center gap-1">
                Go to Manager &rarr;
              </span>
            </div>
          </Link>

          {/* Card 3: Blog Manager */}
          <Link
            href="/admin/blog"
            className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between"
          >
            <div>
              <div className="w-14 h-14 bg-green-100 text-green-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <FileText className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Blog Manager</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                Write and publish articles and travel guides to boost search engine visibility.
              </p>
            </div>
            <div className="border-t border-gray-100 pt-4 mt-auto flex items-center justify-between">
              <span className="text-xs font-semibold text-green-650 bg-green-50 px-2.5 py-1 rounded-full">
                {postCount} article{postCount !== 1 ? 's' : ''}
              </span>
              <span className="text-sm font-bold text-green-650 group-hover:underline flex items-center gap-1">
                Go to Manager &rarr;
              </span>
            </div>
          </Link>
        </div>
      </div>
    );
  }

  // view === 'bookings'
  return (
    <div className="container mx-auto px-4 py-8 flex-grow">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Total Bookings</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{bookings.length}</p>
            </div>
            <Calendar className="w-10 h-10 text-blue-600" />
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Pending</p>
              <p className="text-3xl font-bold text-yellow-600 mt-1">
                {bookings.filter(b => b.status === 'pending').length}
              </p>
            </div>
            <Clock className="w-10 h-10 text-yellow-600" />
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Confirmed</p>
              <p className="text-3xl font-bold text-green-600 mt-1">
                {bookings.filter(b => b.status === 'confirmed').length}
              </p>
            </div>
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Today</p>
              <p className="text-3xl font-bold text-blue-600 mt-1">
                {bookings.filter(b => 
                  new Date(b.createdAt).toDateString() === new Date().toDateString()
                ).length}
              </p>
            </div>
            <Calendar className="w-10 h-10 text-blue-600" />
          </div>
        </div>
      </div>

      {/* Bookings Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold text-gray-900">Reservations List</h2>
            <button
              onClick={loadBookings}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors text-sm font-medium cursor-pointer"
            >
              Refresh
            </button>
          </div>
        </div>

        {loading ? (
          <div className="p-12 text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="text-gray-500 mt-4">Loading bookings...</p>
          </div>
        ) : bookings.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-gray-500">No bookings yet.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-xs font-bold text-gray-550 uppercase">Customer</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-550 uppercase">Contact</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-550 uppercase">Trip Details</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-555 uppercase">Date & Time</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-555 uppercase">Details</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-555 uppercase">Created</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {bookings.map((booking) => (
                  <tr key={booking.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center shrink-0">
                          <User className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">{booking.fullName}</p>
                          <p className="text-sm text-gray-500">{booking.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-gray-700">
                        <Phone className="w-4 h-4 text-gray-400" />
                        <span className="font-medium text-sm">{booking.phone}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="space-y-1.5">
                        <div className="flex items-start gap-2">
                          <MapPin className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
                          <span className="text-sm text-gray-700 font-medium">{booking.pickupLocation}</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <MapPin className="w-4 h-4 text-red-600 mt-0.5 shrink-0" />
                          <span className="text-sm text-gray-700 font-medium">{booking.dropoffLocation}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        <span className="text-sm font-semibold text-gray-900">
                          {booking.pickupDate}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <Clock className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-650 font-medium">
                          {booking.pickupTime}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="space-y-1 text-sm text-gray-700">
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4 text-gray-400" />
                          <span>{booking.passengers} Passenger{booking.passengers !== '1' ? 's' : ''}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Car className="w-4 h-4 text-gray-400" />
                          <span className="capitalize">{booking.rideType === 'taxi' ? 'Taxi' : 'Executive'}</span>
                        </div>
                        {booking.flightInfo && (
                          <p className="text-xs text-blue-600 bg-blue-50 px-2 py-0.5 rounded inline-block font-semibold mt-1">
                            ✈ {booking.flightInfo}
                          </p>
                        )}
                        {booking.notes && (
                          <p className="text-xs text-gray-500 italic mt-2 max-w-xs break-words border-l-2 border-gray-250 pl-2">
                            {booking.notes}
                          </p>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {formatDate(booking.createdAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default function AdminPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
      </div>
    }>
      <AdminPageContent />
    </Suspense>
  );
}
