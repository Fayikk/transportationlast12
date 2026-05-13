'use client';

import { X, Phone, MessageCircle } from 'lucide-react';
import { useEffect } from 'react';

interface PhoneModalProps {
  isOpen: boolean;
  onClose: () => void;
  phoneNumber: string;
  driverName: string;
}

export default function PhoneModal({ isOpen, onClose, phoneNumber, driverName }: PhoneModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleWhatsApp = () => {
    const message = encodeURIComponent('Hello, I would like to make a reservation.');
    const cleanPhone = phoneNumber.replace(/\D/g, ''); // Remove all non-digits
    window.open(`https://wa.me/${cleanPhone}?text=${message}`, '_blank');
    onClose();
  };

  const handleCall = () => {
    window.location.href = `tel:${phoneNumber.replace(/\s/g, '')}`;
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 animate-in fade-in zoom-in duration-300">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <X className="w-5 h-5 text-gray-500" />
        </button>

        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Phone className="w-8 h-8 text-blue-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Contact {driverName}
          </h2>
          <p className="text-gray-600">
            How would you like to communicate?
          </p>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button
            onClick={handleWhatsApp}
            className="w-full bg-green-600 hover:bg-green-700 text-white rounded-xl py-4 px-6 font-semibold text-lg flex items-center justify-center gap-3 transition-all transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            <MessageCircle className="w-6 h-6" />
            Send Message via WhatsApp
          </button>

          <button
            onClick={handleCall}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-4 px-6 font-semibold text-lg flex items-center justify-center gap-3 transition-all transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            <Phone className="w-6 h-6" />
            Call Now
          </button>
        </div>

        {/* Phone Number Display */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-500">Phone Number</p>
          <p className="text-xl font-bold text-gray-900 mt-1">{phoneNumber}</p>
        </div>
      </div>
    </div>
  );
}
