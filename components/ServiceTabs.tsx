'use client';

import { useState } from 'react';
import { Plane, Building2, Users, MapPin, Mountain, Briefcase } from 'lucide-react';
import Image from 'next/image';

const services = [
  {
    id: 'airport',
    title: 'Airport Transfer',
    icon: Plane,
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=2000&auto=format&fit=crop',
    description: 'Professional airport pickup and drop-off services',
    features: [
      'Flight tracking for on-time pickup',
      'Meet & greet service at airport',
      'Luggage assistance',
      'Direct transportation to your destination',
      'Available 24/7 for all flights'
    ]
  },
  {
    id: 'mountain',
    title: 'Mountain Resort Transfer',
    icon: Mountain,
    image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=2000&auto=format&fit=crop',
    description: 'Comfortable rides to ski resorts and mountain lodges',
    features: [
      'Service to all Jackson Hole ski resorts',
      'Spacious vehicles for ski equipment',
      'Experienced drivers familiar with mountain roads',
      'Winter-ready vehicles with safety equipment',
      'Group transportation available'
    ]
  },
  {
    id: 'city',
    title: 'City Transportation',
    icon: Building2,
    image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=2000&auto=format&fit=crop',
    description: 'Reliable rides throughout Jackson Hole and surrounding areas',
    features: [
      'Local transportation within Jackson Hole',
      'Shopping and dining transfers',
      'Hourly rental options',
      'Multiple stops available',
      'Perfect for exploring the area'
    ]
  },
  {
    id: 'group',
    title: 'Group Events',
    icon: Users,
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=2000&auto=format&fit=crop',
    description: 'Perfect for weddings, parties, and corporate events',
    features: [
      'Large capacity vehicles',
      'Coordination for multiple pickups',
      'Professional event transportation',
      'Flexible scheduling',
      'Special event packages available'
    ]
  },
  {
    id: 'tours',
    title: 'Scenic Tours',
    icon: MapPin,
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=2000&auto=format&fit=crop',
    description: 'Guided tours of Grand Teton and Yellowstone',
    features: [
      'Grand Teton National Park tours',
      'Yellowstone day trips',
      'Wildlife viewing excursions',
      'Custom tour itineraries',
      'Knowledgeable local guides'
    ]
  },
  {
    id: 'corporate',
    title: 'Corporate Services',
    icon: Briefcase,
    image: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=2000&auto=format&fit=crop',
    description: 'Professional transportation for business travelers',
    features: [
      'Executive vehicle options',
      'Corporate accounts available',
      'Reliable on-time service',
      'Professional chauffeurs',
      'Invoicing and reporting'
    ]
  }
];

export default function ServiceTabs() {
  const [activeTab, setActiveTab] = useState('airport');
  const activeService = services.find(s => s.id === activeTab) || services[0];
  const Icon = activeService.icon;

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 via-blue-50 to-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
            Our Services
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3 mb-4">
            Complete Transportation Solutions
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            From airport transfers to scenic tours, we've got you covered
          </p>
        </div>

        {/* Tabs Navigation */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {services.map((service) => {
            const TabIcon = service.icon;
            return (
              <button
                key={service.id}
                onClick={() => setActiveTab(service.id)}
                className={`
                  flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all duration-300
                  ${activeTab === service.id
                    ? 'bg-blue-600 text-white shadow-lg scale-105'
                    : 'bg-white text-gray-700 hover:bg-blue-50 hover:text-blue-600 shadow'
                  }
                `}
              >
                <TabIcon className="w-5 h-5" />
                <span className="hidden sm:inline">{service.title}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* Image */}
              <div className="relative h-80 lg:h-auto">
                <Image
                  src={activeService.image}
                  alt={activeService.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex items-center gap-3 text-white">
                    <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center">
                      <Icon className="w-8 h-8" />
                    </div>
                    <div>
                      <h3 className="text-3xl font-bold">{activeService.title}</h3>
                      <p className="text-blue-200">{activeService.description}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-8 md:p-12">
                <h4 className="text-2xl font-bold text-gray-900 mb-6">
                  What's Included:
                </h4>
                <ul className="space-y-4">
                  {activeService.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-gray-700 leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 pt-8 border-t border-gray-200">
                  <a
                    href="tel:+13072030770"
                    className="inline-flex items-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-blue-700 transition-all hover:shadow-xl"
                  >
                    <Plane className="w-5 h-5" />
                    Book {activeService.title}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">
            Need a custom transportation solution?
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700 transition-colors"
          >
            Contact us for special requests
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
