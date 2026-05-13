'use client';

import Link from 'next/link';
import { Users, Luggage, Wifi, Droplets, Star, Shield } from 'lucide-react';

const vehicles = [
  {
    name: 'Premium Sedan',
    category: 'Economic',
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=2070',
    passengers: 3,
    luggage: 2,
    features: ['Wi-Fi', 'A/C', 'Leather Seats'],
    price: '$50',
    popular: false,
  },
  {
    name: 'Luxury SUV',
    category: 'Comfortable',
    image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?q=80&w=2071',
    passengers: 5,
    luggage: 4,
    features: ['Wi-Fi', 'Premium Sound', 'Panoramic Roof'],
    price: '$90',
    popular: true,
  },
  {
    name: 'VIP Mercedes S-Class',
    category: 'VIP',
    image: 'https://images.unsplash.com/photo-1563720360172-67b8f3dce741?q=80&w=2070',
    passengers: 3,
    luggage: 3,
    features: ['Massage Seats', 'Minibar', 'Executive Pack'],
    price: '$160',
    popular: false,
  },
  {
    name: 'VIP Van (12 Passengers)',
    category: 'Group',
    image: 'https://images.unsplash.com/photo-1464219789935-c2d9d9aba644?q=80&w=2070',
    passengers: 12,
    luggage: 10,
    features: ['Spacious', 'USB Charging', 'A/C'],
    price: '$130',
    popular: false,
  },
];

export default function Fleet() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
            Our Fleet
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3 mb-4">
            Comfort and Luxury Combined
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Safe journey with our well-maintained and clean vehicles suitable for your needs
          </p>
        </div>

        {/* Fleet Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {vehicles.map((vehicle, idx) => (
            <div
              key={idx}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              {/* Popular Badge */}
              {vehicle.popular && (
                <div className="absolute top-4 right-4 z-10 bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                  <Star className="w-3 h-3 fill-white" />
                  Popular
                </div>
              )}

              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <div
                  className="w-full h-full bg-cover bg-center group-hover:scale-110 transition-transform duration-500"
                  style={{ backgroundImage: `url('${vehicle.image}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                
                {/* Category Badge */}
                <div className="absolute bottom-4 left-4">
                  <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-gray-900">
                    {vehicle.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {vehicle.name}
                </h3>

                {/* Specs */}
                <div className="flex items-center gap-4 mb-4 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>{vehicle.passengers}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Luggage className="w-4 h-4" />
                    <span>{vehicle.luggage}</span>
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {vehicle.features.map((feature, featureIdx) => (
                    <li key={featureIdx} className="flex items-center gap-2 text-sm text-gray-700">
                      <div className="w-1.5 h-1.5 bg-blue-600 rounded-full" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Price & CTA */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div>
                    <div className="text-2xl font-bold text-gray-900">
                      {vehicle.price}
                    </div>
                    <div className="text-xs text-gray-500">Starting price</div>
                  </div>
                  <Link
                    href="/booking"
                    className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-blue-700 transition-colors"
                  >
                    Book Now
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Info */}
        <div className="mt-12 bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
            <div>
              <Wifi className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <div className="font-semibold text-gray-900">Free Wi-Fi</div>
              <div className="text-sm text-gray-600">In all vehicles</div>
            </div>
            <div>
              <Droplets className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <div className="font-semibold text-gray-900">Water & Refreshments</div>
              <div className="text-sm text-gray-600">Complimentary</div>
            </div>
            <div>
              <Shield className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <div className="font-semibold text-gray-900">Insured</div>
              <div className="text-sm text-gray-600">Full coverage</div>
            </div>
            <div>
              <Star className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <div className="font-semibold text-gray-900">Clean & Maintained</div>
              <div className="text-sm text-gray-600">After every ride</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
