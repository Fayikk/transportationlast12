'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Phone, Send, Clock, MapPin, Users, Plane } from 'lucide-react';

type QuickBookingData = {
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
};

export default function QuickBookingForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm<QuickBookingData>();

  const onSubmit = async (data: QuickBookingData) => {
    try {
      // API'ye rezervasyon gönder
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (result.success) {
        // Show success message
        setIsSubmitted(true);
        
        setTimeout(() => {
          setIsSubmitted(false);
          reset();
        }, 5000);
      } else {
        alert('Booking failed. Please try again or call us directly.');
      }
    } catch (error) {
      console.error('Error submitting booking:', error);
      alert('Booking failed. Please try again or call us directly.');
    }
  };

  return (
    <div className="bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900 rounded-3xl shadow-2xl p-8 md:p-10 text-white">
      <div className="text-center mb-8">
        <p className="text-gray-300">
          Fill out the form below and we'll text you to confirm
        </p>
      </div>

      {isSubmitted ? (
        <div className="bg-green-500/20 border-2 border-green-500 rounded-2xl p-8 text-center backdrop-blur-sm">
          <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-white mb-2">Booking Request Received!</h3>
          <p className="text-gray-200">
            We'll text you shortly at the number you provided to confirm your reservation.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Full Name */}
          <div>
            <label className="block text-sm font-semibold text-gray-200 mb-2">
              Full Name *
            </label>
            <input
              {...register('fullName', { required: 'Full name is required' })}
              type="text"
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent backdrop-blur-sm"
              placeholder="John Smith"
            />
            {errors.fullName && (
              <p className="text-red-400 text-sm mt-1">{errors.fullName.message}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-semibold text-gray-200 mb-2">
              Email
            </label>
            <input
              {...register('email', {
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Invalid email address',
                },
              })}
              type="email"
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent backdrop-blur-sm"
              placeholder="john@example.com"
            />
            {errors.email && (
              <p className="text-red-400 text-sm mt-1">{errors.email.message}</p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-semibold text-gray-200 mb-2">
              Phone Number *
            </label>
            <input
              {...register('phone', { required: 'Phone number is required' })}
              type="tel"
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent backdrop-blur-sm"
              placeholder="(307) 555-0123"
            />
            {errors.phone && (
              <p className="text-red-400 text-sm mt-1">{errors.phone.message}</p>
            )}
          </div>

          {/* Date and Time Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-200 mb-2">
                Pick Up Date *
              </label>
              <input
                {...register('pickupDate', { required: 'Date is required' })}
                type="date"
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent backdrop-blur-sm"
              />
              {errors.pickupDate && (
                <p className="text-red-400 text-sm mt-1">{errors.pickupDate.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-200 mb-2">
                Pick Up Time *
              </label>
              <input
                {...register('pickupTime', { required: 'Time is required' })}
                type="time"
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent backdrop-blur-sm"
              />
              {errors.pickupTime && (
                <p className="text-red-400 text-sm mt-1">{errors.pickupTime.message}</p>
              )}
            </div>
          </div>

          {/* Flight Information */}
          <div>
            <label className="block text-sm font-semibold text-gray-200 mb-2 flex items-center gap-2">
              <Plane className="w-4 h-4" />
              Flight Information
            </label>
            <input
              {...register('flightInfo')}
              type="text"
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent backdrop-blur-sm"
              placeholder="AA 1234 (optional)"
            />
          </div>

          {/* Pick up Location */}
          <div>
            <label className="block text-sm font-semibold text-gray-200 mb-2 flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              Pick up Location *
            </label>
            <input
              {...register('pickupLocation', { required: 'Pickup location is required' })}
              type="text"
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent backdrop-blur-sm"
              placeholder="Jackson Hole Airport"
            />
            {errors.pickupLocation && (
              <p className="text-red-400 text-sm mt-1">{errors.pickupLocation.message}</p>
            )}
          </div>

          {/* Drop off Location */}
          <div>
            <label className="block text-sm font-semibold text-gray-200 mb-2 flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              Drop off Location *
            </label>
            <input
              {...register('dropoffLocation', { required: 'Dropoff location is required' })}
              type="text"
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent backdrop-blur-sm"
              placeholder="Hotel Terra, Teton Village"
            />
            {errors.dropoffLocation && (
              <p className="text-red-400 text-sm mt-1">{errors.dropoffLocation.message}</p>
            )}
          </div>

          {/* Passengers */}
          <div>
            <label className="block text-sm font-semibold text-gray-200 mb-2 flex items-center gap-2">
              <Users className="w-4 h-4" />
              How many passengers (1-6 passengers) *
            </label>
            <select
              {...register('passengers', { required: 'Please select number of passengers' })}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent backdrop-blur-sm"
            >
              <option value="" className="bg-gray-900">Select passengers</option>
              <option value="1" className="bg-gray-900">1 passenger</option>
              <option value="2" className="bg-gray-900">2 passengers</option>
              <option value="3" className="bg-gray-900">3 passengers</option>
              <option value="4" className="bg-gray-900">4 passengers</option>
              <option value="5" className="bg-gray-900">5 passengers</option>
              <option value="6" className="bg-gray-900">6 passengers</option>
            </select>
            {errors.passengers && (
              <p className="text-red-400 text-sm mt-1">{errors.passengers.message}</p>
            )}
          </div>

          {/* Type of Ride */}
          <div>
            <label className="block text-sm font-semibold text-gray-200 mb-3">
              Type of Ride *
            </label>
            <div className="space-y-3">
              <label className="flex items-center gap-3 cursor-pointer group">
                <input
                  {...register('rideType', { required: 'Please select a ride type' })}
                  type="radio"
                  value="taxi"
                  className="w-5 h-5 text-blue-600 focus:ring-2 focus:ring-blue-500"
                />
                <span className="text-gray-200 group-hover:text-white transition-colors">Taxi</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer group">
                <input
                  {...register('rideType', { required: 'Please select a ride type' })}
                  type="radio"
                  value="executive"
                  className="w-5 h-5 text-blue-600 focus:ring-2 focus:ring-blue-500"
                />
                <span className="text-gray-200 group-hover:text-white transition-colors">Executive Car</span>
              </label>
            </div>
            {errors.rideType && (
              <p className="text-red-400 text-sm mt-1">{errors.rideType.message}</p>
            )}
          </div>

          {/* Notes */}
          <div>
            <label className="block text-sm font-semibold text-gray-200 mb-2">
              Note
            </label>
            <textarea
              {...register('notes')}
              rows={3}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent backdrop-blur-sm resize-none"
              placeholder="Any special requests or additional information..."
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-2xl flex items-center justify-center gap-2"
          >
            <Send className="w-5 h-5" />
            Submit Booking Request
          </button>

          {/* Contact Info */}
          <div className="text-center pt-4 border-t border-white/10">
            <p className="text-gray-300 text-sm mb-2">
              Need immediate assistance?
            </p>
            <a
              href="sms:+13072030770"
              className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 font-semibold transition-colors"
            >
              <Phone className="w-4 h-4" />
              Text us at (307) 203-0770
            </a>
          </div>
        </form>
      )}
    </div>
  );
}
