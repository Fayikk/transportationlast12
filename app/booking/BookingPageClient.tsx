'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Calendar, Clock, MapPin, Users, Car, Phone, Mail, User, CreditCard } from 'lucide-react';

type BookingFormData = {
  name: string;
  email: string;
  phone: string;
  pickupLocation: string;
  dropoffLocation: string;
  pickupDate: string;
  pickupTime: string;
  passengers: number;
  vehicleType: string;
  serviceType: string;
  notes?: string;
};

const serviceTypes = [
  'Airport Transfer',
  'Corporate Transportation',
  'Special Event',
  'City Transfer',
  'VIP Chauffeur',
  'City Tour',
];

const vehicleTypes = [
  { value: 'sedan', label: 'Sedan Premium (3 passengers)', price: 50 },
  { value: 'suv', label: 'SUV Konfor (5 passengers)', price: 90 },
  { value: 'vip', label: 'VIP Mercedes S-Class (3 passengers)', price: 160 },
  { value: 'vito', label: 'Mercedes Vito (8 passengers)', price: 110 },
  { value: 'sprinter', label: 'Sprinter VIP (12 passengers)', price: 130 },
  { value: 'minibus', label: 'Minibus (16 passengers)', price: 150 },
];

export default function BookingPageClient() {
  const [step, setStep] = useState(1);
  const [estimatedPrice, setEstimatedPrice] = useState<number | null>(null);
  const { register, handleSubmit, watch, formState: { errors } } = useForm<BookingFormData>();

  const selectedVehicle = watch('vehicleType');

  const onSubmit = (data: BookingFormData) => {
    console.log('Booking data:', data);
    // Here the API sending process will be done
    alert('Your reservation has been received! We will contact you as soon as possible.');
  };

  const calculatePrice = () => {
    const vehicle = vehicleTypes.find(v => v.value === selectedVehicle);
    if (vehicle) {
      setEstimatedPrice(vehicle.price);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Make a Reservation
            </h1>
            <p className="text-xl text-gray-300">
              Let your comfortable journey begin with fast and easy booking
            </p>
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                {/* Progress Steps */}
                <div className="flex items-center justify-between mb-8">
                  {[1, 2, 3].map((s) => (
                    <div key={s} className="flex items-center flex-1">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                          step >= s
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-200 text-gray-500'
                        }`}
                      >
                        {s}
                      </div>
                      {s < 3 && (
                        <div
                          className={`flex-1 h-1 mx-2 ${
                            step > s ? 'bg-blue-600' : 'bg-gray-200'
                          }`}
                        />
                      )}
                    </div>
                  ))}
                </div>

                {/* Step 1: Personal Info */}
                {step === 1 && (
                  <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">
                      Personal Information
                    </h2>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        <User className="w-4 h-4 inline mr-2" />
                        Full Name *
                      </label>
                      <input
                        {...register('name', { required: 'Full name is required' })}
                        type="text"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                        placeholder="Your full name"
                      />
                      {errors.name && (
                        <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          <Phone className="w-4 h-4 inline mr-2" />
                          Phone *
                        </label>
                        <input
                          {...register('phone', { required: 'Phone is required' })}
                          type="tel"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                          placeholder="+1 (307) 555-0123"
                        />
                        {errors.phone && (
                          <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          <Mail className="w-4 h-4 inline mr-2" />
                          Email *
                        </label>
                        <input
                          {...register('email', {
                            required: 'Email is required',
                            pattern: {
                              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                              message: 'Invalid email address',
                            },
                          })}
                          type="email"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                          placeholder="example@email.com"
                        />
                        {errors.email && (
                          <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                        )}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="w-full bg-blue-600 text-white py-4 rounded-full font-semibold hover:bg-blue-700 transition-all"
                    >
                      Continue
                    </button>
                  </div>
                )}

                {/* Step 2: Trip Details */}
                {step === 2 && (
                  <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">
                      Trip Details
                    </h2>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        <Car className="w-4 h-4 inline mr-2" />
                        Service Type *
                      </label>
                      <select
                        {...register('serviceType', { required: 'Please select service type' })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                      >
                        <option value="">Select...</option>
                        {serviceTypes.map((service) => (
                          <option key={service} value={service}>
                            {service}
                          </option>
                        ))}
                      </select>
                      {errors.serviceType && (
                        <p className="text-red-500 text-sm mt-1">{errors.serviceType.message}</p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          <MapPin className="w-4 h-4 inline mr-2" />
                          From *
                        </label>
                        <input
                          {...register('pickupLocation', { required: 'Pickup location is required' })}
                          type="text"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                          placeholder="Pickup address"
                        />
                        {errors.pickupLocation && (
                          <p className="text-red-500 text-sm mt-1">{errors.pickupLocation.message}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          <MapPin className="w-4 h-4 inline mr-2" />
                          To *
                        </label>
                        <input
                          {...register('dropoffLocation', { required: 'Dropoff location is required' })}
                          type="text"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                          placeholder="Dropoff address"
                        />
                        {errors.dropoffLocation && (
                          <p className="text-red-500 text-sm mt-1">{errors.dropoffLocation.message}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          <Calendar className="w-4 h-4 inline mr-2" />
                          Date *
                        </label>
                        <input
                          {...register('pickupDate', { required: 'Date is required' })}
                          type="date"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                        />
                        {errors.pickupDate && (
                          <p className="text-red-500 text-sm mt-1">{errors.pickupDate.message}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          <Clock className="w-4 h-4 inline mr-2" />
                          Time *
                        </label>
                        <input
                          {...register('pickupTime', { required: 'Time is required' })}
                          type="time"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                        />
                        {errors.pickupTime && (
                          <p className="text-red-500 text-sm mt-1">{errors.pickupTime.message}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          <Users className="w-4 h-4 inline mr-2" />
                          Number of Passengers *
                        </label>
                        <input
                          {...register('passengers', { required: 'Number of passengers is required', min: 1 })}
                          type="number"
                          min="1"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                          placeholder="1"
                        />
                        {errors.passengers && (
                          <p className="text-red-500 text-sm mt-1">{errors.passengers.message}</p>
                        )}
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="flex-1 bg-gray-200 text-gray-700 py-4 rounded-full font-semibold hover:bg-gray-300 transition-all"
                      >
                        Back
                      </button>
                      <button
                        type="button"
                        onClick={() => setStep(3)}
                        className="flex-1 bg-blue-600 text-white py-4 rounded-full font-semibold hover:bg-blue-700 transition-all"
                      >
                        Continue
                      </button>
                    </div>
                  </div>
                )}

                {/* Step 3: Vehicle Selection */}
                {step === 3 && (
                  <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">
                      Vehicle Selection and Confirmation
                    </h2>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-4">
                        <Car className="w-4 h-4 inline mr-2" />
                        Vehicle Type *
                      </label>
                      <div className="space-y-3">
                        {vehicleTypes.map((vehicle) => (
                          <label
                            key={vehicle.value}
                            className="flex items-center justify-between p-4 border-2 border-gray-200 rounded-lg hover:border-blue-600 cursor-pointer transition-all"
                          >
                            <div className="flex items-center gap-3">
                              <input
                                {...register('vehicleType', { required: 'Please select vehicle type' })}
                                type="radio"
                                value={vehicle.value}
                                className="w-5 h-5 text-blue-600"
                              />
                              <span className="font-medium text-gray-900">{vehicle.label}</span>
                            </div>
                            <span className="text-blue-600 font-bold">${vehicle.price}</span>
                          </label>
                        ))}
                      </div>
                      {errors.vehicleType && (
                        <p className="text-red-500 text-sm mt-2">{errors.vehicleType.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Additional Notes (Optional)
                      </label>
                      <textarea
                        {...register('notes')}
                        rows={4}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                        placeholder="Any special notes you'd like to add..."
                      />
                    </div>

                    {estimatedPrice && (
                      <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6">
                        <div className="flex items-center justify-between">
                          <span className="text-lg font-semibold text-gray-900">
                            Estimated Price:
                          </span>
                          <span className="text-3xl font-bold text-blue-600">
                            ${estimatedPrice}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mt-2">
                          * Final price may vary depending on distance
                        </p>
                      </div>
                    )}

                    <div className="flex gap-4">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="flex-1 bg-gray-200 text-gray-700 py-4 rounded-full font-semibold hover:bg-gray-300 transition-all"
                      >
                        Back
                      </button>
                      <button
                        type="button"
                        onClick={calculatePrice}
                        className="flex-1 bg-gray-700 text-white py-4 rounded-full font-semibold hover:bg-gray-800 transition-all"
                      >
                        Calculate Price
                      </button>
                      <button
                        type="submit"
                        className="flex-1 bg-blue-600 text-white py-4 rounded-full font-semibold hover:bg-blue-700 transition-all"
                      >
                        <CreditCard className="w-5 h-5 inline mr-2" />
                        Complete Reservation
                      </button>
                    </div>
                  </div>
                )}
              </form>
            </div>

            {/* Quick Contact */}
            <div className="mt-8 bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">Urgent Reservation?</h3>
              <p className="text-blue-100 mb-6">
                Call now, let's make an instant reservation!
              </p>
              <a
                href="tel:+13072030770"
                className="inline-block bg-white text-blue-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all"
              >
                <Phone className="w-5 h-5 inline mr-2" />
                (307) 203-0770
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
