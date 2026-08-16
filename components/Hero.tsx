'use client';

import { useState } from 'react';
import { Phone, Users, Award, Clock, MessageSquare } from 'lucide-react';
import PhoneModal from './PhoneModal';
import Image from 'next/image';

export default function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDriver, setSelectedDriver] = useState<{
    name: string;
    phone: string;
  } | null>(null);

  const drivers = [
    { name: 'Contact Us', phone: '(307) 203-0770' },
  ];

  const handleDriverClick = (driver: { name: string; phone: string }) => {
    setSelectedDriver(driver);
    setIsModalOpen(true);
  };

  return (
    <>
      {/* Grand Teton Hero Image */}
      {/* Grand Teton Hero Background */}
      <div className="relative h-[500px] md:h-[600px] w-full overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=2000&auto=format&fit=crop"
          alt="Grand Teton Mountains - Jackson Hole, Wyoming"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <p className="text-lg md:text-xl uppercase tracking-wider drop-shadow-2xl font-semibold mb-2">
              Jackson Hole, Wyoming
            </p>
            <h1 className="text-5xl md:text-7xl font-bold mb-4 drop-shadow-2xl">
              Safe and Comfortable Taxi Service
            </h1>
            <p className="text-2xl md:text-3xl drop-shadow-2xl font-light">
              Premium Transportation Service
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+13072030770"
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-full transition-all shadow-2xl hover:scale-105"
              >
                Call (307) 203-0770
              </a>
              <a
                href="sms:+13072030770"
                className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white font-bold py-4 px-8 rounded-full transition-all shadow-2xl border-2 border-white/40 hover:scale-105"
              >
                Text for Quick Booking
              </a>
            </div>
          </div>
        </div>
      </div>

      <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-white to-blue-50 px-4 py-20">
        <div className="max-w-4xl w-full text-center">
          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center gap-6 mb-12">
            <div className="flex items-center gap-3 bg-white rounded-2xl px-6 py-4 shadow-lg">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <Award className="w-6 h-6 text-blue-600" />
              </div>
              <div className="text-left">
                <div className="text-2xl font-bold text-gray-900">13 Years</div>
                <div className="text-sm text-gray-600">Experience</div>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-white rounded-2xl px-6 py-4 shadow-lg">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <Users className="w-6 h-6 text-green-600" />
              </div>
              <div className="text-left">
                <div className="text-2xl font-bold text-gray-900">2000+</div>
                <div className="text-sm text-gray-600">Happy Passengers</div>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-white rounded-2xl px-6 py-4 shadow-lg">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                <Clock className="w-6 h-6 text-purple-600" />
              </div>
              <div className="text-left">
                <div className="text-2xl font-bold text-gray-900">24/7</div>
                <div className="text-sm text-gray-600">Service</div>
              </div>
            </div>
          </div>

          {/* Main Title */}
          <h2 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
            Safe and Comfortable
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-800">
              Taxi Service
            </span>
          </h2>

          {/* Grand Teton Image Below Title */}
          <div className="relative w-full max-w-3xl mx-auto h-64 rounded-3xl overflow-hidden shadow-2xl mb-8">
            <Image
              src="https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?w=2000&auto=format&fit=crop"
              alt="Grand Teton National Park"
              fill
              className="object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
              <p className="text-white text-center font-semibold text-lg">
                Serving the Beautiful Grand Teton Region
              </p>
            </div>
          </div>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-2xl mx-auto">
            Professional drivers ready to serve all your transportation needs in Jackson Hole
          </p>

          {/* Reservation Section */}
          <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 mb-8">
            <div className="flex items-center justify-center gap-3 mb-6">
              <Phone className="w-8 h-8 text-blue-600" />
              <h2 className="text-3xl font-bold text-gray-900">Make a Reservation Now</h2>
            </div>
            
         
            {/* Contact Button */}
            <div className="max-w-md mx-auto">
              {drivers.map((driver, idx) => (
                <button
                  key={idx}
                  onClick={() => handleDriverClick(driver)}
                  className="w-full group bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-2xl py-8 px-8 font-bold text-2xl transition-all transform hover:scale-105 shadow-lg hover:shadow-2xl flex flex-col items-center gap-4"
                >
                  <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center group-hover:bg-white/30 transition-colors">
                    <Phone className="w-10 h-10" />
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <span className="text-sm font-normal opacity-90">Call or Text</span>
                    <span className="text-3xl font-bold">{driver.phone}</span>
                  </div>
                </button>
              ))}
            </div>

            <div className="mt-6 text-center">
              <p className="text-sm text-gray-500 mb-2">
                WhatsApp also available, but text message is preferred
              </p>
              <p className="text-xs text-gray-400">
                🚗 Airport transfer • City transportation • Special events
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Phone Modal */}
      {selectedDriver && (
        <PhoneModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          phoneNumber={selectedDriver.phone}
          driverName={selectedDriver.name}
        />
      )}
    </>
  );
}
